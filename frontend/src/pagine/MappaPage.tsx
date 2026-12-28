import { IconArrowsMove, IconFocusCentered, IconMinus, IconPlus, IconRotate360, IconX, IconZoomOut } from '@tabler/icons-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useMatch, useNavigate, useSearchParams } from 'react-router-dom'
import Pannello from '../componenti/Pannello'
import Scala from '../componenti/Scala'
import { CANTICHE, indiceTappa, TAPPE } from '../contenuti/indice'
import { STATICA } from '../api'
import { percorso } from '../contenuti/percorsi'
import type { Battuta } from '../contenuti/tipi'
import { ricorda, rileggi } from '../memoria'
import { Scena, type Gesto } from '../scena/Scena'

function Apertura({ vai }: { vai: (i: number) => void }) {
  const ultima = rileggi('tappa')
  const k = ultima ? indiceTappa(ultima) : 0
  return (
    <div className="pannello">
      <div className="capo"><h1>Il mondo di Dante</h1></div>
      <div className="foglio">
        <p className="essenziale">Una Terra tagliata a metà. In alto Gerusalemme, sotto cui si apre l’imbuto dell’Inferno; al centro Lucifero; agli antipodi, circondato dal mare, il monte del Purgatorio. Intorno girano i cieli del Paradiso.</p>
        <p>Il viaggio dura poco più di una settimana, nella primavera del 1300. Qui è diviso in {TAPPE.length} tappe: per ognuna trovi il racconto, i versi con la parafrasi e un approfondimento.{!STATICA && ' Nella scheda Chat puoi fare domande ai personaggi.'}</p>
        <div className="partenza">
          {k > 0 && <button type="button" className="btn btn-primary" onClick={() => vai(k)}>Riprendi da: {TAPPE[k].luogo}</button>}
          <button type="button" className={k > 0 ? 'btn' : 'btn btn-primary'} onClick={() => vai(0)}>{k > 0 ? 'Ricomincia dalla selva' : 'Entra nella selva'}</button>
        </div>
        <p>Preferisci seguire un tema, come l’amore o l’esilio, o metterti alla prova? Vai allo <Link to="/studio">Studio</Link>.</p>
        <h3>Oppure comincia da</h3>
        <ul className="cantiche">
          {CANTICHE.map((c) => <li key={c.id} className={c.id}><Link className="btn" to={`/tappa/${TAPPE.find((t) => t.cantica === c.id)!.id}`}>{c.nome}</Link></li>)}
        </ul>
        <p className="nota">La mappa è uno schema: le proporzioni sono scelte per la lettura. Trascina per spostarti, usa la rotella o due dita per avvicinarti. Con il tasto destro, o con il pulsante a destra, la ruoti.</p>
      </div>
    </div>
  )
}

function Elenco({ i, vai, chiudi }: { i: number | null; vai: (i: number) => void; chiudi: () => void }) {
  const d = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    d.current?.showModal()
    d.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' })
  }, [])
  return (
    <dialog ref={d} className="elenco" onClose={chiudi} onClick={(e) => { if (e.target === d.current) d.current?.close() }} aria-label="Elenco delle tappe">
      <div className="elenco-testa"><h2>Le tappe</h2><button type="button" className="tasto" aria-label="Chiudi" onClick={() => d.current?.close()}><IconX size={22} /></button></div>
      <div className="elenco-corpo">
        {CANTICHE.map((c) => (
          <section key={c.id} className={c.id}>
            <h3>{c.nome}</h3>
            <ol>{TAPPE.map((t, k) => t.cantica === c.id && (
              <li key={t.id}><button type="button" aria-current={k === i ? 'step' : undefined} onClick={() => { d.current?.close(); vai(k) }}>{t.luogo}</button></li>
            ))}</ol>
          </section>
        ))}
      </div>
    </dialog>
  )
}

export default function MappaPage() {
  const id = useMatch('/tappa/:id')?.params.id
  const i = id === undefined ? null : indiceTappa(id)
  const naviga = useNavigate()
  // il percorso resta attivo finché si va da un suo nodo all'altro; scegliere un'altra tappa lo lascia
  const [cerca] = useSearchParams()
  const filo = i === null ? null : percorso(cerca.get('percorso'))
  const tema = useMemo(() => filo?.nodi.map((n) => indiceTappa(n.tappa)), [filo])
  const attivo = tema && i !== null && tema.includes(i) ? filo : null
  const idFilo = attivo?.id
  const nodi = attivo ? tema : undefined
  const vai = useCallback((k: number) => {
    if (TAPPE[k]) void naviga(`/tappa/${TAPPE[k].id}${idFilo && nodi?.includes(k) ? `?percorso=${idFilo}` : ''}`)
  }, [naviga, idFilo, nodi])
  const scelta = useRef(vai)
  useEffect(() => { scelta.current = vai })
  const casa = useRef<HTMLDivElement>(null)
  const scena = useRef<Scena | null>(null)
  const [guasto, setGuasto] = useState(false)
  const [elenco, setElenco] = useState(false)
  const [gesto, setGesto] = useState<Gesto>('sposta')
  const parla = useCallback((b: Battuta | null) => scena.current?.parla(b), [])
  const iniziale = useRef(i)

  useEffect(() => {
    if (!casa.current) return
    let s: Scena
    try {
      s = new Scena(casa.current, (k) => scelta.current(k))
    } catch {
      setGuasto(true)      // niente WebGL: resta tutto il testo
      return
    }
    scena.current = s
    if (iniziale.current !== null) s.vai(iniziale.current, true)
    if (import.meta.env.MODE !== 'pages') (window as unknown as { scena?: Scena }).scena = s
    return () => { s.chiudi(); scena.current = null }
  }, [])

  useEffect(() => {
    iniziale.current = i
    scena.current?.vai(i)
    if (i !== null) ricorda('tappa', TAPPE[i].id)
    document.title = i === null ? 'Divina Commedia' : `${TAPPE[i].luogo}, Divina Commedia`
  }, [i])

  useEffect(() => { scena.current?.gesto(gesto) }, [gesto])
  useEffect(() => {
    scena.current?.percorso(nodi ?? null)
    if (idFilo && i !== null) ricorda(`percorso-${idFilo}`, TAPPE[i].id)
  }, [nodi, idFilo, i])

  useEffect(() => {
    const tasto = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, select, dialog, [role=tablist]')) return
      const k = e.key === 'ArrowRight' ? (nodi && i !== null ? nodi.find((x) => x > i) : i === null ? 0 : i + 1) : e.key === 'ArrowLeft' && i ? (nodi ? nodi.findLast((x) => x < i) : i - 1) : undefined
      if (k !== undefined) vai(k)
    }
    window.addEventListener('keydown', tasto)
    return () => window.removeEventListener('keydown', tasto)
  }, [i, vai, nodi])

  return (
    <main className="mappa">
      <div className="tavola">
        {guasto ? <p className="attesa">Questo browser non riesce a disegnare la mappa in 3D. Il viaggio si può seguire lo stesso con i testi qui accanto e l’elenco delle tappe.</p> : <div className="casa" ref={casa} />}
        {i !== null && !guasto && <Link to="/" className="btn insieme" aria-label="Veduta d’insieme"><IconZoomOut size={20} /> <span>Veduta d’insieme</span></Link>}
        {!guasto && (
          <div className="strumenti" role="group" aria-label="Strumenti della mappa">
            <button type="button" className="tasto" aria-label="Avvicina" title="Avvicina" onClick={() => scena.current?.ingrandisci(1.6)}><IconPlus size={20} /></button>
            <button type="button" className="tasto" aria-label="Allontana" title="Allontana" onClick={() => scena.current?.ingrandisci(1 / 1.6)}><IconMinus size={20} /></button>
            <button type="button" className="tasto" aria-label="Il trascinamento ruota la mappa" aria-pressed={gesto === 'ruota'} title={gesto === 'ruota' ? 'Trascinando ruoti. Premi per tornare a spostare.' : 'Trascinando sposti. Premi per ruotare.'} onClick={() => setGesto((g) => (g === 'sposta' ? 'ruota' : 'sposta'))}>{gesto === 'ruota' ? <IconRotate360 size={20} /> : <IconArrowsMove size={20} />}</button>
            <button type="button" className="tasto" aria-label="Torna al centro" title="Torna al centro" onClick={() => scena.current?.centra()}><IconFocusCentered size={20} /></button>
          </div>
        )}
      </div>
      <aside>{i === null ? <Apertura vai={vai} /> : <Pannello i={i} vai={vai} parla={parla} filo={attivo} />}</aside>
      <Scala i={i} vai={vai} elenco={() => setElenco(true)} tema={nodi} />
      {elenco && <Elenco i={i} vai={vai} chiudi={() => setElenco(false)} />}
    </main>
  )
}
