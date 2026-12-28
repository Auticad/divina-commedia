import { useCallback, useEffect, useState } from 'react'
import { ErroreApi, esci, prendi } from '../api'
import Accesso from '../componenti/Accesso'

interface Stato {
  postgres: string; pgvector: string
  fornitore: 'anthropic' | 'openai'; modello: string; chiavePresente: boolean
  passaggioOpenai: string; chiaveOpenai: boolean
  chiamateOggi: number; tettoGiorno: number
}
const NOME = { anthropic: 'Anthropic', openai: 'OpenAI' }

export default function StatoPage() {
  const [stato, setStato] = useState<Stato | null>(null)
  const [fuori, setFuori] = useState(false)
  const [errore, setErrore] = useState<string | null>(null)
  const carica = useCallback(() => {
    prendi<Stato>('stato').then((s) => { setStato(s); setFuori(false); setErrore(null) }, (e: Error) => {
      if (e instanceof ErroreApi && e.stato === 401) setFuori(true)
      else setErrore(e instanceof ErroreApi ? e.message : 'Il server non risponde. Controlla che l’app sia avviata.')
    })
  }, [])
  useEffect(() => { document.title = 'Stato, Divina Commedia'; carica() }, [carica])
  const chiave = (c: boolean) => <span className={`badge ${c ? 'bg-green-lt' : 'bg-orange-lt'}`}>{c ? 'Chiave presente' : 'Chiave mancante'}</span>
  return (
    <main className="pagina testo">
      <h1>Stato</h1>
      {errore && <p role="alert">{errore}</p>}
      {fuori && <Accesso fatto={carica} perche="Mappa e canti sono aperti. L’accesso serve per parlare con i personaggi e per vedere lo stato dell’app." />}
      {stato && !fuori && (
        <>
          <dl className="card stato">
            <div><dt>Chiamate di oggi</dt><dd>{stato.chiamateOggi} su {stato.tettoGiorno}<div className="progress progress-sm" aria-hidden="true"><span className="progress-bar" style={{ width: `${Math.min(100, (100 * stato.chiamateOggi) / stato.tettoGiorno)}%` }} /></div></dd></div>
            <div><dt>Risponde oggi</dt><dd>{NOME[stato.fornitore]}, {stato.modello} {chiave(stato.chiavePresente)}</dd></div>
            <div><dt>Passaggio a OpenAI</dt><dd>dal {new Date(`${stato.passaggioOpenai}T12:00:00`).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })}, automatico {chiave(stato.chiaveOpenai)}</dd></div>
            <div><dt>Database</dt><dd>PostgreSQL {stato.postgres.split(' ')[0]}, pgvector {stato.pgvector}</dd></div>
          </dl>
          <p className="nota">Parte una chiamata solo quando fai una domanda o proponi un tema, nella scheda Chat di una tappa o nella pagina Canti. Il conteggio riparte a mezzanotte.</p>
          <button type="button" className="btn" onClick={() => void esci().then(() => { setStato(null); setFuori(true) })}>Esci</button>
        </>
      )}
    </main>
  )
}
