import { useEffect, useState } from 'react'

/** Rende l'app disponibile senza rete e avvisa quando ne è stata pubblicata una versione nuova. */
export default function Aggiorna() {
  const [nuova, setNuova] = useState<ServiceWorker | null>(null)
  useEffect(() => {
    if (!('serviceWorker' in navigator) || import.meta.env.DEV) return
    const pronta = (w: ServiceWorker | null) => { if (w && navigator.serviceWorker.controller) setNuova(w) }
    let reg: ServiceWorkerRegistration | undefined
    navigator.serviceWorker.register('sw.js').then((r) => {
      reg = r
      pronta(r.waiting)
      r.addEventListener('updatefound', () => {
        const w = r.installing
        w?.addEventListener('statechange', () => { if (w.state === 'installed') pronta(w) })
      })
    }).catch(() => undefined)
    // sul telefono l'app resta aperta per giorni: al ritorno in primo piano si controlla di nuovo
    const controlla = () => { if (document.visibilityState === 'visible') reg?.update().catch(() => undefined) }
    document.addEventListener('visibilitychange', controlla)
    return () => document.removeEventListener('visibilitychange', controlla)
  }, [])
  if (!nuova) return null
  return (
    <div className="alert alert-info avviso" role="status">
      <span>È disponibile una versione aggiornata.</span>
      <button type="button" className="btn btn-sm btn-primary" onClick={() => {
        navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload(), { once: true })
        nuova.postMessage('aggiorna')
      }}>Aggiorna</button>
    </div>
  )
}
