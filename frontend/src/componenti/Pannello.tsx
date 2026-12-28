import { IconChevronRight, IconX } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { STATICA } from '../api'
import { nomeCantica, romano, TAPPE } from '../contenuti/indice'
import { DIALOGHI } from '../contenuti/dialoghi'
import { FONTI } from '../contenuti/fonti'
import { PASSI } from '../contenuti/passi'
import type { Percorso } from '../contenuti/percorsi'
import type { Battuta, Tappa } from '../contenuti/tipi'
import { useTesto } from '../testo'
import { useLettura, versiDaDire, type Pezzo } from '../voce'
import Ascolta from './Ascolta'
import Conversazione from './Conversazione'
import Versi from './Versi'

const SCHEDE = ['racconto', 'dialogo', 'chat', 'versi', 'approfondisci'] as const
/** La chat ha bisogno del server: nel sito pubblico la scheda non c'è. */
const VISIBILI = SCHEDE.filter((s) => s !== 'chat' || !STATICA)
type Scheda = (typeof SCHEDE)[number]
const NOMI: Record<Scheda, string> = { racconto: 'Racconto', versi: 'Versi', approfondisci: 'Approfondisci', dialogo: 'Dialogo', chat: 'Chat' }

/** I versi si leggono e si evidenziano a terzine. */
export const terzine = (versi: string[]): Pezzo[] => Array.from({ length: Math.ceil(versi.length / 3) }, (_, k) => ({ voce: 'Narratore', genere: 'versi', testo: versiDaDire(versi.slice(k * 3, k * 3 + 3)) }))

function Brano({ t }: { t: Tappa }) {
  const { testo, errore } = useTesto(t.cantica)
  const { qui, muta, avvia, ferma } = useLettura()
  const { canto, da, a } = t.brano
  if (errore) return <p role="alert">{errore}</p>
  if (!testo) return <p role="status">Apro il libro…</p>
  const versi = testo[canto - 1].slice(da - 1, a)
  return (
    <>
      <Ascolta attiva={qui !== null} muta={muta} avvia={() => void avvia(terzine(versi))} ferma={ferma} nome="Ascolta i versi" />
      <h3>{nomeCantica(t.cantica)} {romano(canto)}, {da}-{a}</h3>
      <Versi versi={versi} da={da} evidenzia={qui === null ? undefined : [da + qui * 3, da + qui * 3 + 2]} />
      <h3>In italiano di oggi</h3>
      <p>{t.parafrasi}</p>
      <Link to={`/canti/${t.cantica}/${canto}?v=${da}-${a}`}>Leggi il canto intero</Link>
    </>
  )
}

function Racconto({ t, nodo }: { t: Tappa; nodo?: string }) {
  const { qui, muta, avvia, ferma } = useLettura()
  const pezzi: Pezzo[] = [nodo, t.essenziale, t.pena, t.contrappasso].filter((x) => x !== undefined).map((testo) => ({ voce: 'Narratore', testo }))
  return (
    <>
      {nodo && <p className="nodo-testo">{nodo}</p>}
      <p className="essenziale">{t.essenziale}</p>
      <Ascolta attiva={qui !== null} muta={muta} avvia={() => void avvia(pezzi)} ferma={ferma} />
      {t.pena && <><h3>{t.cantica === 'inferno' ? 'La pena' : 'L’espiazione'}</h3><p>{t.pena}</p></>}
      {t.contrappasso && <><h3>Il contrappasso</h3><p>{t.contrappasso}</p></>}
      <h3>Chi si incontra</h3>
      <dl className="personaggi">{t.personaggi.map((p) => <div key={p.nome}><span className="avatar avatar-sm" aria-hidden="true">{p.nome[0]}</span><dt>{p.nome}</dt><dd>{p.chi}</dd></div>)}</dl>
    </>
  )
}

function Approfondimento({ t }: { t: Tappa }) {
  const { qui, muta, avvia, ferma } = useLettura()
  return (
    <>
      <Ascolta attiva={qui !== null} muta={muta} avvia={() => void avvia([{ voce: 'Narratore', testo: t.approfondimento }])} ferma={ferma} />
      <p>{t.approfondimento}</p>
      <h3>Nel poema</h3>
      <ul className="rimandi">{PASSI[t.id].map((p) => (
        <li key={`${p.cantica}${p.canto}-${p.da}`}><Link to={`/canti/${p.cantica}/${p.canto}?v=${p.da}-${p.a}`}>{nomeCantica(p.cantica)} {romano(p.canto)}, {p.da === p.a ? p.da : `${p.da}-${p.a}`}</Link>: {p.che}</li>
      ))}</ul>
      {FONTI[t.id] && (
        <>
          <h3>Per saperne di più</h3>
          <ul className="rimandi">{FONTI[t.id].map((f) => <li key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer">{f.titolo}</a>, {f.opera}</li>)}</ul>
        </>
      )}
    </>
  )
}

function Scena({ t, parla }: { t: Tappa; parla: (b: Battuta | null) => void }) {
  const scena = DIALOGHI[t.id]
  const { qui, muta, avvia, ferma } = useLettura()
  const lista = useRef<HTMLUListElement>(null)
  useEffect(() => {
    parla(qui === null ? null : scena[qui])
    if (qui !== null) lista.current?.children[qui]?.scrollIntoView({ block: 'nearest' })
  }, [qui, scena, parla])
  useEffect(() => () => parla(null), [parla])
  return (
    <>
      <p className="nota">Scena scritta per quest’app: non sono versi di Dante.{STATICA && ' La chat con i personaggi è solo nell’app sul computer.'}</p>
      <Ascolta attiva={qui !== null} muta={muta} avvia={() => void avvia(scena)} ferma={ferma} nome="Avvia la scena" />
      <ul className="dialogo" ref={lista}>{scena.map((b, k) => <li key={k} className={`${b.voce.toLowerCase()}${k === qui ? ' detta' : ''}`}><span className="avatar avatar-sm" aria-hidden="true">{b.voce[0]}</span><strong>{b.voce}</strong><p>{b.testo}</p></li>)}</ul>
    </>
  )
}

/** Domande d'esempio per la chat di una tappa. */
function spunti(t: Tappa, con: string): string[] {
  if (con === 'tema') return [t.contrappasso ? 'Questa pena è giusta?' : 'Che cosa cambia da qui in poi?', 'La paura di sbagliare strada']
  const uno = t.personaggi.find((p) => !/,| e /.test(p.nome) && p.nome !== con)
  return [uno ? `Chi è ${uno.nome}?` : 'Chi c’è qui intorno?', t.pena ? 'Perché proprio questa pena?' : 'Che cosa provi adesso?']
}

export default function Pannello({ i, vai, parla, filo }: { i: number; vai: (i: number) => void; parla: (b: Battuta | null) => void; filo: Percorso | null }) {
  const t = TAPPE[i]
  const [attiva, setScheda] = useState<Scheda>('racconto')
  const cima = useRef<HTMLDivElement>(null)
  useEffect(() => { cima.current?.scrollTo(0, 0) }, [i, attiva])
  const n = filo ? filo.nodi.findIndex((x) => x.tappa === t.id) : -1
  const dopo = filo ? (filo.nodi[n + 1] ? TAPPE.findIndex((x) => x.id === filo.nodi[n + 1].tappa) : null) : i < TAPPE.length - 1 ? i + 1 : null
  const canti = t.canti.length === 1 ? `Canto ${romano(t.canti[0])}` : `Canti ${romano(t.canti[0])}-${romano(t.canti.at(-1)!)}`
  return (
    <div className={`pannello ${t.cantica}`}>
      <div className="capo">
        {filo && <div className="filo"><span><strong>{filo.nome}</strong>, {n + 1} di {filo.nodi.length}</span><Link to={`/tappa/${t.id}`} aria-label={`Lascia il percorso ${filo.nome}`} title="Lascia il percorso"><IconX size={18} /></Link></div>}
        <h1>{t.titolo}</h1>
        <p>{t.luogo}. {nomeCantica(t.cantica)}, {canti.toLowerCase().replace(/[ivxl]+/g, (m, k: number) => (k > 4 ? m.toUpperCase() : m))}</p>
        <div className="nav nav-tabs schede" role="tablist" aria-label="Contenuti della tappa">
          {VISIBILI.map((s) => <button key={s} type="button" role="tab" className={`nav-link${s === attiva ? ' active' : ''}`} id={`tab-${s}`} aria-selected={s === attiva} aria-controls="foglio" onClick={() => setScheda(s)}>{NOMI[s]}</button>)}
        </div>
      </div>
      <div className="foglio" id="foglio" role="tabpanel" aria-labelledby={`tab-${attiva}`} tabIndex={0} ref={cima}>
        {attiva === 'racconto' && <Racconto key={t.id} t={t} nodo={filo?.nodi[n].testo} />}
        {attiva === 'dialogo' && <Scena key={t.id} t={t} parla={parla} />}
        {attiva === 'chat' && <Conversazione key={t.id} dove={t.id} presenti={t.guida ? ['Dante', t.guida] : ['Dante']} spunti={(con) => spunti(t, con)} parla={parla} />}
        {attiva === 'versi' && <Brano key={t.id} t={t} />}
        {attiva === 'approfondisci' && <Approfondimento key={t.id} t={t} />}
        {dopo !== null && <button type="button" className="btn avanti" onClick={() => vai(dopo)}>{filo ? 'Segui il filo' : 'Prosegui'}: {TAPPE[dopo].luogo}<IconChevronRight size={18} /></button>}
        {filo && dopo === null && <Link to="/studio" className="btn avanti">Il percorso finisce qui. Scegline un altro</Link>}
      </div>
    </div>
  )
}
