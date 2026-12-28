import { IconArrowLeft } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Versi from '../componenti/Versi'
import { CANTICHE, nomeCantica, romano } from '../contenuti/indice'
import type { Tappa } from '../contenuti/tipi'
import { leggiEsiti, salvaEsiti, sessione, type Quale } from '../ripasso'
import { useTesto } from '../testo'

/** Le prime due terzine del brano, senza dire da dove vengono. */
function Indizio({ t }: { t: Tappa }) {
  const { testo, errore } = useTesto(t.cantica)
  if (errore) return <p role="alert">{errore}</p>
  const { canto, da, a } = t.brano
  return testo ? <Versi versi={testo[canto - 1].slice(da - 1, Math.min(a, da + 5))} da={da} ancore={false} numeri={false} /> : <p role="status">Apro il libro…</p>
}

const NUMERI = ['Zero', 'Una', 'Due', 'Tre', 'Quattro', 'Cinque', 'Sei', 'Sette', 'Otto', 'Nove', 'Dieci']

function Sessione({ quale }: { quale: Quale }) {
  const [domande, setDomande] = useState(() => sessione(quale, leggiEsiti()))
  const [n, setN] = useState(0)
  const [scelta, setScelta] = useState<string | null>(null)
  const [risposte, setRisposte] = useState<boolean[]>([])
  const avanti = useRef<HTMLButtonElement>(null)
  const titolo = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (scelta !== null) { avanti.current?.focus(); avanti.current?.scrollIntoView({ block: 'nearest' }) } }, [scelta])
  useEffect(() => { if (n > 0) { titolo.current?.focus(); window.scrollTo(0, 0) } }, [n])

  const nome = quale === 'tutto' ? 'Tutto il viaggio' : nomeCantica(quale)
  if (n >= domande.length) {
    const giuste = risposte.filter(Boolean).length
    const errori = domande.filter((_, k) => !risposte[k])
    return (
      <>
        <h1 ref={titolo} tabIndex={-1}>{NUMERI[giuste]} su {NUMERI[domande.length].toLowerCase()}</h1>
        {errori.length > 0 ? (
          <>
            <p>Queste tappe meritano un’altra visita. Le domande sbagliate torneranno nei prossimi ripassi.</p>
            <ul className="rimandi">{errori.map((q) => <li key={q.id}><Link to={`/tappa/${q.tappa.id}`}>{q.tappa.luogo}</Link>: {q.tappa.titolo}</li>)}</ul>
          </>
        ) : <p>Tutte giuste. Il prossimo ripasso parte da quelle che non hai ancora visto.</p>}
        <div className="azioni">
          <button type="button" className="btn btn-primary" onClick={() => { setDomande(sessione(quale, leggiEsiti())); setN(0); setScelta(null); setRisposte([]) }}>Altre dieci</button>
          <Link to="/studio" className="btn">Torna allo Studio</Link>
        </div>
      </>
    )
  }

  const q = domande[n], giusto = scelta === q.giusta, { canto, da, a } = q.tappa.brano
  function rispondi(o: string) {
    if (scelta !== null) return
    setScelta(o)
    setRisposte((r) => [...r, o === q.giusta])
    salvaEsiti({ ...leggiEsiti(), [q.id]: o === q.giusta ? 1 : 0 })
  }
  return (
    <>
      <p className="avanzamento"><span>{nome}</span><span>Domanda {n + 1} di {domande.length}</span></p>
      <div className="progress misura" aria-hidden="true"><span className="progress-bar" style={{ width: `${(100 * n) / domande.length}%` }} /></div>
      <h1 className="quesito" ref={titolo} tabIndex={-1}>{q.tipo === 'p' ? 'Dove si sconta questa pena?' : q.testo}</h1>
      {q.tipo === 'p' && <p className="quesito">{q.testo}</p>}
      {q.tipo === 'v' && <div className="quesito"><Indizio t={q.tappa} /></div>}
      <div className="opzioni" role="group" aria-label="Risposte">
        {q.opzioni.map((o) => (
          <button key={o} type="button" disabled={scelta !== null} onClick={() => rispondi(o)} className={scelta === null ? '' : o === q.giusta ? 'giusta' : o === scelta ? 'sbagliata' : ''}>{o}</button>
        ))}
      </div>
      {scelta !== null && (
        <div className={`esito${giusto ? '' : ' no'}`} role="status">
          <h2>{giusto ? 'Giusto' : `No: ${q.giusta}`}</h2>
          <p>{q.perche}</p>
          {q.tipo === 'v' && <p><Link to={`/canti/${q.tappa.cantica}/${canto}?v=${da}-${a}`}>{nomeCantica(q.tappa.cantica)} {romano(canto)}, {da}-{a}</Link></p>}
          <div className="azioni"><button type="button" className="btn btn-primary" ref={avanti} onClick={() => { setN(n + 1); setScelta(null) }}>{n === domande.length - 1 ? 'Vedi il risultato' : 'Avanti'}</button></div>
        </div>
      )}
    </>
  )
}

export default function RipassoPage() {
  const { quale } = useParams()
  const valido = quale === 'tutto' || CANTICHE.some((c) => c.id === quale)
  useEffect(() => { document.title = 'Ripasso, Divina Commedia'; window.scrollTo(0, 0) }, [quale])
  if (!valido) return <Navigate to="/studio" replace />
  return (
    <main className={`pagina testo ${quale}`}>
      <Link to="/studio" className="btn btn-ghost-secondary btn-sm indietro"><IconArrowLeft size={16} />Studio</Link>
      <div className="card card-body"><Sessione key={quale} quale={quale as Quale} /></div>
    </main>
  )
}
