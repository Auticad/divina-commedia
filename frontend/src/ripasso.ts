import { DOMANDE } from './contenuti/domande'
import { TAPPE } from './contenuti/indice'
import type { Cantica, Tappa } from './contenuti/tipi'
import { ricorda, rileggi } from './memoria'

export type Quale = Cantica | 'tutto'
/** id = tappa e tipo: d domanda scritta, v versi, p pena. */
export interface Quesito { id: string; tappa: Tappa; tipo: 'd' | 'v' | 'p'; testo: string; giusta: string; altre: string[]; perche: string }
export type Esiti = Record<string, 0 | 1>

const della = (q: Quale) => (t: Tappa) => q === 'tutto' || t.cantica === q

/** Tutte le domande possibili: quelle scritte, i versi da riconoscere, le pene da attribuire. */
export function quesiti(q: Quale): Quesito[] {
  return TAPPE.filter(della(q)).flatMap((t) => {
    const luoghi = (f: (x: Tappa) => boolean) => TAPPE.filter((x) => x.cantica === t.cantica && x.id !== t.id && f(x)).map((x) => x.luogo)
    const s = DOMANDE[t.id]
    const l: Quesito[] = [
      { id: `${t.id}.d`, tappa: t, tipo: 'd', testo: s.d, giusta: s.r[0], altre: s.r.slice(1), perche: s.p },
      { id: `${t.id}.v`, tappa: t, tipo: 'v', testo: 'Dove si leggono questi versi?', giusta: t.luogo, altre: luoghi((x) => x.brano.canto !== t.brano.canto), perche: t.essenziale },
    ]
    if (t.pena) l.push({ id: `${t.id}.p`, tappa: t, tipo: 'p', testo: t.pena, giusta: t.luogo, altre: luoghi((x) => !!x.pena && x.pena !== t.pena), perche: t.contrappasso ?? t.essenziale })
    return l
  })
}

export function mescola<T>(l: T[], caso: () => number = Math.random): T[] {
  const r = [...l]
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(caso() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] }
  return r
}

/** Prima gli errori dell'ultima volta, poi il nuovo, poi il resto; mai due domande sulla stessa tappa, almeno metà scritte. */
export function sessione(q: Quale, esiti: Esiti, quante = 10, caso: () => number = Math.random): (Quesito & { opzioni: string[] })[] {
  const voto = (x: Quesito) => (esiti[x.id] === 0 ? 0 : esiti[x.id] === undefined ? 1 : 2)
  const tutte = mescola(quesiti(q), caso).sort((a, b) => voto(a) - voto(b))
  const scelte: Quesito[] = []
  const prendi = (vale: (x: Quesito) => boolean, fino: number) => {
    for (const x of tutte) if (scelte.length < fino && vale(x) && !scelte.some((y) => y.tappa.id === x.tappa.id)) scelte.push(x)
  }
  prendi((x) => esiti[x.id] === 0, Math.ceil(quante * 0.6))
  prendi((x) => x.tipo === 'd', Math.max(scelte.length, Math.ceil(quante * 0.6)))
  prendi((x) => x.tipo !== 'd', quante)
  prendi(() => true, quante)
  return mescola(scelte, caso).map((x) => ({ ...x, opzioni: mescola([x.giusta, ...mescola(x.altre, caso).slice(0, 3)], caso) }))
}

export function leggiEsiti(): Esiti {
  try {
    const e = JSON.parse(rileggi('ripasso') ?? '{}') as Record<string, unknown>
    return Object.fromEntries(Object.entries(e).filter(([, v]) => v === 0 || v === 1)) as Esiti
  } catch { return {} }
}
export const salvaEsiti = (e: Esiti) => ricorda('ripasso', JSON.stringify(e))

export function conto(q: Quale, e: Esiti) {
  const tutte = quesiti(q)
  return { totale: tutte.length, sapute: tutte.filter((x) => e[x.id] === 1).length, darivedere: tutte.filter((x) => e[x.id] === 0).length }
}
