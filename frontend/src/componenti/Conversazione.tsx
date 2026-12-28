import { IconMicrophone, IconPlayerStop, IconTrash, IconVolume } from '@tabler/icons-react'
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ErroreApi, prendi, scrivi } from '../api'
import { nomeCantica, romano } from '../contenuti/indice'
import { tappaDi } from '../ricerca'
import type { Battuta, Cantica, Voce } from '../contenuti/tipi'
import { useDettatura } from '../dettatura'
import { leggi, useTesto } from '../testo'
import { useLettura, versiDaDire, type Pezzo } from '../voce'
import Accesso from './Accesso'
import Versi from './Versi'

interface Passo { cantica: Cantica; canto: number; da: number; a: number }
interface Risposta { voce: Voce; testo: string; versi: Passo[] }
interface Dialogo {
  id: number | null; tipo: 'DOMANDA' | 'TEMA'; con: Voce | null; testo: string
  esito: 'OK' | 'FUORI_TEMA' | 'AIUTO'; messaggio: string | null; battute: Risposta[]; creato: string | null
}
interface Conto { usate: number; tetto: number; fornitore: 'anthropic' | 'openai'; chiavePresente: boolean }
const MAX = 500
const NOME = { anthropic: 'Anthropic', openai: 'OpenAI' }

function Citazione({ p, dove }: { p: Passo; dove: string }) {
  const tappa = tappaDi(p.cantica, p.canto, p.da, p.a)
  const { testo } = useTesto(p.cantica)
  return (
    <blockquote>
      {testo && <Versi versi={testo[p.canto - 1].slice(p.da - 1, p.a)} da={p.da} ancore={false} />}
      <Link to={`/canti/${p.cantica}/${p.canto}?v=${p.da}-${p.a}`}>{nomeCantica(p.cantica)} {romano(p.canto)}, {p.da === p.a ? p.da : `${p.da}-${p.a}`}</Link>{tappa && tappa.id !== dove && <>, <Link to={`/tappa/${tappa.id}`}>sulla mappa: {tappa.luogo}</Link></>}
    </blockquote>
  )
}

/** Battute e versi citati, nell'ordine in cui si leggono. "k" riporta ogni pezzo alla sua battuta. */
async function daLeggere(d: Dialogo): Promise<(Pezzo & { k: number })[]> {
  const pezzi: (Pezzo & { k: number })[] = []
  for (const [k, b] of d.battute.entries()) {
    pezzi.push({ k, voce: b.voce, testo: b.testo })
    for (const p of b.versi) {
      const versi = (await leggi(p.cantica).catch(() => null))?.[p.canto - 1].slice(p.da - 1, p.a) ?? []
      for (let i = 0; i < versi.length; i += 3) pezzi.push({ k, voce: 'Narratore', genere: 'versi', testo: versiDaDire(versi.slice(i, i + 3)) })
    }
  }
  return pezzi
}

function Scambio({ d, dove, nuovo, detta, ascolta, ferma, elimina }: { d: Dialogo; dove: string; nuovo: boolean; detta: number | null; ascolta: () => void; ferma: () => void; elimina: () => void }) {
  const [sicuro, setSicuro] = useState(false)
  const casa = useRef<HTMLElement>(null)
  const lista = useRef<HTMLUListElement>(null)
  useEffect(() => { if (nuovo) casa.current?.scrollIntoView({ block: 'start' }) }, [nuovo])
  useEffect(() => { if (detta !== null) lista.current?.children[detta]?.scrollIntoView({ block: 'nearest' }) }, [detta])
  return (
    <article className="scambio" ref={casa}>
      <h3>{d.testo}</h3>
      {d.messaggio && <p role="status" className={d.esito === 'AIUTO' ? 'aiuto' : ''}>{d.messaggio}</p>}
      <ul className="dialogo" ref={lista}>
        {d.battute.map((b, k) => (
          <li key={k} className={`${b.voce.toLowerCase()}${k === detta ? ' detta' : ''}`}>
            <span className="avatar avatar-sm" aria-hidden="true">{b.voce[0]}</span><strong>{b.voce}</strong><p>{b.testo}</p>
            {b.versi.map((p) => <Citazione key={`${p.cantica}${p.canto}-${p.da}`} p={p} dove={dove} />)}
          </li>
        ))}
      </ul>
      {d.id !== null && (
        <div className="azioni">
          <button type="button" className="btn" onClick={detta === null ? ascolta : ferma}>{detta === null ? <IconVolume size={18} /> : <IconPlayerStop size={18} />}<span>{detta === null ? 'Ascolta' : 'Ferma'}</span></button>
          {sicuro
            ? <><button type="button" className="btn btn-primary" onClick={elimina}>Elimina</button><button type="button" className="btn" onClick={() => setSicuro(false)}>Annulla</button></>
            : <button type="button" className="tasto" aria-label={`Elimina: ${d.testo}`} title="Elimina" onClick={() => setSicuro(true)}><IconTrash size={19} /></button>}
        </div>
      )}
    </article>
  )
}

const muto = () => { /* fuori dalla mappa non ci sono fumetti */ }

/** dove: l'identificativo di una tappa, oppure "canti" per le domande su tutto il poema. L'ultimo dei presenti risponde per primo. */
export default function Conversazione({ dove, presenti, spunti: suggerisci, parla = muto, inizio = '' }: {
  dove: string; presenti: Voce[]; spunti: (con: Voce | 'tema') => string[]; parla?: (b: Battuta | null) => void; inizio?: string
}) {
  const [con, setCon] = useState<Voce | 'tema'>(presenti.at(-1)!)
  const [testo, setTesto] = useState(inizio)
  const [dialoghi, setDialoghi] = useState<Dialogo[]>([])
  const [conto, setConto] = useState<Conto | null>(null)
  const [fuori, setFuori] = useState(false)
  const [attesa, setAttesa] = useState(false)
  const [errore, setErrore] = useState<string | null>(null)
  const [nuovo, setNuovo] = useState<Dialogo | null>(null)
  const [letto, setLetto] = useState<{ id: number; k: number[] } | null>(null)
  const { qui, frase, avvia, ferma } = useLettura()
  const dettata = useRef(false)
  const vivo = useRef(true)
  const id = useId()
  const aggiungi = useCallback((s: string) => { dettata.current = true; setTesto((p) => (p ? `${p} ${s}` : s).slice(0, MAX)) }, [])
  const mic = useDettatura(aggiungi)

  const guasto = useCallback((e: unknown) => {
    if (e instanceof ErroreApi && e.stato === 401) setFuori(true)
    else setErrore(e instanceof ErroreApi ? e.message : 'Il server non risponde. Controlla che l’app sia avviata sul PC.')
  }, [])
  const carica = useCallback(() => {
    setErrore(null)
    prendi<{ salvati: Dialogo[]; conto: Conto }>(`dialoghi?tappa=${dove}`).then((p) => {
      if (vivo.current) { setDialoghi(p.salvati); setConto(p.conto); setFuori(false) }
    }, (e) => { if (vivo.current) guasto(e) })
  }, [dove, guasto])
  useEffect(() => { vivo.current = true; carica(); return () => { vivo.current = false } }, [carica])

  const ascolta = useCallback(async (d: Dialogo) => {
    const pezzi = await daLeggere(d)
    if (!vivo.current) return
    setLetto({ id: d.id!, k: pezzi.map((p) => p.k) })
    void avvia(pezzi)
  }, [avvia])
  const detta = letto && qui !== null ? letto.k[qui] : null
  const chi = letto && detta !== null ? dialoghi.find((d) => d.id === letto.id)?.battute[detta]?.voce : undefined
  useEffect(() => { parla(chi && frase ? { voce: chi, testo: frase } : null) }, [chi, frase, parla])
  useEffect(() => () => parla(null), [parla])

  async function invia(e: FormEvent) {
    e.preventDefault()
    const voce = dettata.current
    mic.ferma(); ferma(); setAttesa(true); setErrore(null)
    try {
      const r = await scrivi<{ dialogo: Dialogo; conto: Conto }>('POST', 'dialoghi', { tappa: dove, tipo: con === 'tema' ? 'TEMA' : 'DOMANDA', con: con === 'tema' ? null : con, testo })
      if (!vivo.current) return
      setConto(r.conto)
      setDialoghi((p) => [r.dialogo, ...p.filter((d) => d.id !== null)])
      setNuovo(r.dialogo); setTesto(''); dettata.current = false
      // chi ha chiesto a voce riceve la risposta a voce
      if (voce && r.dialogo.id !== null) void ascolta(r.dialogo)
    } catch (x) { if (vivo.current) guasto(x) } finally { if (vivo.current) setAttesa(false) }
  }
  async function elimina(d: Dialogo) {
    if (letto?.id === d.id) ferma()
    try { await scrivi('DELETE', `dialoghi/${d.id}`); if (vivo.current) setDialoghi((p) => p.filter((x) => x.id !== d.id)) } catch (x) { if (vivo.current) guasto(x) }
  }

  if (fuori) return <Accesso fatto={carica} perche="Per parlare con i personaggi serve l’accesso: ogni risposta usa la tua chiave." />
  const restano = conto ? Math.max(0, conto.tetto - conto.usate) : null
  const spunti = suggerisci(con)
  return (
    <>
      <form className="domanda" onSubmit={invia}>
        {presenti.length > 1 && <div className="chi" role="radiogroup" aria-label="Con chi parlare">
          {presenti.map((p) => <span key={p}><input type="radio" className="btn-check" id={`${id}${p}`} name={`${id}c`} checked={con === p} onChange={() => setCon(p)} /><label className="btn" htmlFor={`${id}${p}`}>{p}</label></span>)}
          <span><input type="radio" className="btn-check" id={`${id}tema`} name={`${id}c`} checked={con === 'tema'} onChange={() => setCon('tema')} /><label className="btn" htmlFor={`${id}tema`}>Falli discutere</label></span>
        </div>}
        <label className="form-label" htmlFor={`${id}t`}>{con === 'tema' ? 'Su quale tema?' : `La tua domanda a ${con}`}</label>
        <textarea id={`${id}t`} className="form-control" rows={3} maxLength={MAX} value={mic.parziale ? `${testo} ${mic.parziale}`.trim() : testo} readOnly={mic.attiva} required
          onChange={(e) => { dettata.current = false; setTesto(e.target.value) }} />
        <div className="azioni">
          <button className="btn btn-primary" disabled={attesa || !testo.trim() || restano === 0 || conto?.chiavePresente === false}>{attesa ? (con === 'tema' ? 'Stanno parlando…' : `${con} ci pensa…`) : con === 'tema' ? 'Falli discutere' : 'Chiedi'}</button>
          {mic.possibile && <button type="button" className="btn" aria-pressed={mic.attiva} onClick={mic.attiva ? mic.ferma : mic.avvia}>{mic.attiva ? <IconPlayerStop size={18} /> : <IconMicrophone size={18} />}<span>{mic.attiva ? 'Ho finito' : 'Detta'}</span></button>}
        </div>
        {!testo && !mic.attiva && !attesa && !dialoghi.length && <p className="spunti">Per esempio: {spunti.map((s) => <button key={s} type="button" onClick={() => setTesto(s)}>{s}</button>)}</p>}
        {mic.attiva && <p className="nota">Ti ascolto. In Edge e Chrome l’audio passa dal servizio di riconoscimento del browser.</p>}
        {(errore ?? mic.errore) && <p role="alert" className="alert alert-danger">{errore ?? mic.errore}</p>}
        {conto && (
          <p className="nota" role="status">
            {!conto.chiavePresente ? `Manca la chiave ${NOME[conto.fornitore]}: aggiungila nella cartella secrets e riavvia.`
              : restano === 0 ? `Hai usato le ${conto.tetto} chiamate di oggi. Si riparte a mezzanotte; le risposte già salvate restano qui.`
                : `Oggi ${restano === 1 ? 'resta 1 chiamata' : `restano ${restano} chiamate`} su ${conto.tetto}. Risponde ${NOME[conto.fornitore]}.`}
          </p>
        )}
      </form>
      {dialoghi.length > 0 && <p className="nota">Risposte scritte dall’AI: possono contenere errori. Solo i versi con il riferimento vengono dal poema.</p>}
      {dialoghi.map((d) => <Scambio key={d.id ?? `senza-${d.testo}`} d={d} dove={dove} nuovo={d === nuovo} detta={letto?.id === d.id ? detta : null} ascolta={() => void ascolta(d)} ferma={ferma} elimina={() => void elimina(d)} />)}
    </>
  )
}
