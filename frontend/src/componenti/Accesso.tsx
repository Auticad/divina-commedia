import { useState, type FormEvent } from 'react'
import { accedi } from '../api'

export default function Accesso({ fatto, perche }: { fatto: () => void; perche: string }) {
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
    <form className="card card-body accesso" onSubmit={invia}>
      <p>{perche}</p>
      {errore && <p className="alert alert-danger" role="alert">{errore}</p>}
      <label className="form-label" htmlFor="utente">Utente</label>
      <input id="utente" className="form-control mb-3" autoComplete="username" autoCapitalize="none" value={utente} onChange={(e) => setUtente(e.target.value)} required />
      <label className="form-label" htmlFor="password">Password</label>
      <input id="password" type="password" className="form-control" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <p className="nota">È nel file <code>secrets\admin_password</code> del progetto. Su questo dispositivo resta valida 30 giorni.</p>
      <button className="btn btn-primary" disabled={attesa}>{attesa ? 'Accesso in corso' : 'Accedi'}</button>
    </form>
  )
}
