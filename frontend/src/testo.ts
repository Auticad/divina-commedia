import { useEffect, useState } from 'react'
import type { Cantica } from './contenuti/tipi'

/** Una cantica: canti[n - 1][v - 1] è il verso v del canto n. */
export type Testo = string[][]
const presi = new Map<Cantica, Promise<Testo>>()

export function leggi(c: Cantica): Promise<Testo> {
  let p = presi.get(c)
  if (!p) {
    p = fetch(`./testo/${c}.json`).then((r) => {
      if (!r.ok) throw new Error('Testo non disponibile. Controlla la connessione e ricarica la pagina.')
      return r.json() as Promise<Testo>
    })
    p.catch(() => presi.delete(c))
    presi.set(c, p)
  }
  return p
}

export function useTesto(c: Cantica): { testo: Testo | null; errore: string | null } {
  const [stato, setStato] = useState<{ c: Cantica; testo: Testo | null; errore: string | null }>({ c, testo: null, errore: null })
  useEffect(() => {
    let vivo = true
    leggi(c).then((testo) => vivo && setStato({ c, testo, errore: null }), (e: Error) => vivo && setStato({ c, testo: null, errore: e.message }))
    return () => { vivo = false }
  }, [c])
  return stato.c === c ? stato : { testo: null, errore: null }
}

/** Per la ricerca: minuscole, senza accenti né dieresi, un solo tipo di apostrofo. */
export const piana = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’‘']/g, "'").replace(/\s+/g, ' ')

export interface Trovato { cantica: Cantica; canto: number; verso: number; testo: string }
export function cerca(testi: [Cantica, Testo][], domanda: string, max = 200): { trovati: Trovato[]; totale: number } {
  const q = piana(domanda).replace(/' /g, "'").trim()
  if (q.length < 3) return { trovati: [], totale: 0 }
  const trovati: Trovato[] = []
  let totale = 0
  for (const [cantica, canti] of testi) canti.forEach((versi, c) => versi.forEach((testo, v) => {
    if (!piana(testo).replace(/' /g, "'").includes(q)) return
    totale++
    if (trovati.length < max) trovati.push({ cantica, canto: c + 1, verso: v + 1, testo })
  }))
  return { trovati, totale }
}
