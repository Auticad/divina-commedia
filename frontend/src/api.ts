/** Versione per GitHub Pages: nessun server, quindi niente accesso né chat dal vivo. */
export const STATICA = import.meta.env.VITE_STATICA === '1'

export class ErroreApi extends Error {
  constructor(public stato: number, messaggio: string) { super(messaggio) }
}

function xsrf(): string {
  const m = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]+)/)
  return m ? decodeURIComponent(m[1]) : ''
}

async function errore(r: Response): Promise<ErroreApi> {
  const corpo = (await r.json().catch(() => null)) as { message?: string } | null
  return new ErroreApi(r.status, corpo?.message ?? (r.status >= 502 ? 'Il server non risponde. Controlla che l’app sia avviata.' : `Errore ${r.status}`))
}

export async function prendi<T>(via: string): Promise<T> {
  const r = await fetch(`./api/${via}`, { credentials: 'same-origin' })
  if (!r.ok) throw await errore(r)
  return (await r.json()) as T
}

export async function scrivi<T>(metodo: 'POST' | 'DELETE', via: string, corpo?: unknown): Promise<T> {
  const r = await fetch(`./api/${via}`, {
    method: metodo, credentials: 'same-origin',
    headers: { 'X-XSRF-TOKEN': xsrf(), ...(corpo === undefined ? {} : { 'Content-Type': 'application/json' }) },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  })
  if (!r.ok) throw await errore(r)
  return (r.status === 204 ? undefined : await r.json()) as T
}

export async function accedi(username: string, password: string): Promise<void> {
  // la prima lettura fa emettere al server il cookie XSRF-TOKEN, necessario per scrivere
  await fetch('./api/auth/me', { credentials: 'same-origin' }).catch(() => undefined)
  const r = await fetch('./api/auth/login', {
    method: 'POST', credentials: 'same-origin',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-XSRF-TOKEN': xsrf() },
    body: new URLSearchParams({ username, password }),
  })
  if (!r.ok) throw await errore(r)
}

export async function esci(): Promise<void> {
  await fetch('./api/auth/logout', { method: 'POST', credentials: 'same-origin', headers: { 'X-XSRF-TOKEN': xsrf() } })
}
