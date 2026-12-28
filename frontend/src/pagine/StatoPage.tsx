import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { accedi, ErroreApi, esci, prendi } from '../api'

interface Stato {
  postgres: string; pgvector: string
  fornitore: 'anthropic' | 'openai'; modello: string; chiavePresente: boolean
  passaggioOpenai: string; chiaveOpenai: boolean
  chiamateOggi: number; tettoGiorno: number
}
const NOME = { anthropic: 'Anthropic', openai: 'OpenAI' }

function Accesso({ fatto }: { fatto: () => void }) {
  const [utente, setUtente] = useState('admin')
  const [password, setPassword] = useState('')
  const [errore, setErrore] = useState<string | null>(null)
  const [attesa, setAttesa] = useState(false)
  async function invia(e: FormEvent) {
    e.preventDefault()
    setAttesa(true); setErrore(null)
    try { await accedi(utente.trim(), password); fatto() } catch (x) { setErrore((x as Error).message) } finally { setAttesa(false) }
  }
  return (
    <form className="accesso" onSubmit={invia}>
      <p>Mappa e canti sono aperti. L’accesso serve per lo stato dell’app e, dalla fase 3, per la chat.</p>
      {errore && <p className="alert alert-danger" role="alert">{errore}</p>}
      <label className="form-label" htmlFor="utente">Utente</label>
      <input id="utente" className="form-control mb-3" autoComplete="username" value={utente} onChange={(e) => setUtente(e.target.value)} required />
      <label className="form-label" htmlFor="password">Password</label>
      <input id="password" type="password" className="form-control" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <p className="nota">La trovi nel file <code>secrets\admin_password</code> del progetto.</p>
      <button className="btn btn-primary" disabled={attesa}>{attesa ? 'Accesso in corso' : 'Accedi'}</button>
    </form>
  )
}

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
      {fuori && <Accesso fatto={carica} />}
      {stato && !fuori && (
        <>
          <dl className="stato">
            <div><dt>Chiamate di oggi</dt><dd>{stato.chiamateOggi} su {stato.tettoGiorno}</dd></div>
            <div><dt>Risponde oggi</dt><dd>{NOME[stato.fornitore]}, {stato.modello} {chiave(stato.chiavePresente)}</dd></div>
            <div><dt>Passaggio a OpenAI</dt><dd>dal {new Date(`${stato.passaggioOpenai}T12:00:00`).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })}, automatico {chiave(stato.chiaveOpenai)}</dd></div>
            <div><dt>Database</dt><dd>PostgreSQL {stato.postgres.split(' ')[0]}, pgvector {stato.pgvector}</dd></div>
          </dl>
          <p className="nota">La chat arriva con la fase 3: per ora nessuna chiamata parte.</p>
          <button type="button" className="btn" onClick={() => void esci().then(() => { setStato(null); setFuori(true) })}>Esci</button>
        </>
      )}
    </main>
  )
}
