import { CANTI } from './contenuti/canti'
import { CANTICHE, TAPPE } from './contenuti/indice'
import { PASSI } from './contenuti/passi'
import type { Cantica, Tappa } from './contenuti/tipi'
import { piana } from './testo'

export interface Voce { cantica: Cantica; canto: number; da: number; a: number; nome: string; chi: string }
export interface CantoTrovato { cantica: Cantica; canto: number; argomento: string }

const VUOTE = new Set(('a ad ai al alla alle allo agli anche c che chi ci col come con cosa cui d da dai dal dalla dalle dei del della delle dello degli di dice dire dove e ed era '
  + 'fa gli ha hanno i il in io l la le lei li lo loro lui ma mi ne nei nel nella nelle negli no non o parla parlano per perche piu quale quali quando quanto quel quella quelli questo questa '
  + 'se si sono su sua sue sui sul sulla suo suoi tra fra trova trovano tu tuo un una uno viene canto canti verso versi divina commedia').split(' '))
const parole = (s: string) => piana(s).split(/[^a-z]+/).filter(Boolean)
/** amore, amori, amor: si perde solo la vocale finale. */
const radice = (p: string) => (p.length > 4 ? p.replace(/[aeiou]$/, '') : p)
const vale = (p: string, w: string) => p === w || (p.length > 3 && w.startsWith(radice(p)))

const INDICE = CANTICHE.flatMap((c) => CANTI[c.id].map((k, n) => ({
  cantica: c.id, canto: n + 1, argomento: k.argomento, testo: parole(`${k.argomento} ${k.temi.join(' ')}`),
  voci: k.voci.map((v) => ({ cantica: c.id, canto: n + 1, da: v.da, a: v.a, nome: v.nome, chi: v.chi, n: parole(v.nome), altri: parole((v.altri ?? []).join(' ')), note: parole(v.chi) })),
})))
const VOCI = INDICE.flatMap((k) => k.voci)
const NOTE = new Set([...VOCI.flatMap((v) => [...v.n, ...v.altri]), ...INDICE.flatMap((k) => k.testo)].filter((p) => p.length > 4))

/** Il nome vale più dei sinonimi, i sinonimi più della descrizione; chi apre il nome viene prima. */
function voto(p: string, v: (typeof VOCI)[number]): number {
  const i = v.n.findIndex((w) => vale(p, w))
  if (i >= 0) return (v.n[i] === p ? 10 : 7) + (i === 0 ? 4 : 0)
  if (v.altri.some((w) => w === p)) return 6
  if (v.altri.some((w) => vale(p, w))) return 5
  return v.note.some((w) => vale(p, w)) ? 3 : 0
}

/** Vero se basta una lettera sbagliata, mancante o in più. */
export function quasi(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  let j = 0
  while (j < Math.min(a.length, b.length) - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++
  return Math.max(a.length, b.length) - i - j <= 1
}

export interface Contesto { voci: Voce[]; canti: CantoTrovato[]; /** la ricerca con gli errori di battitura corretti */ corretta: string | null; /** nessuno contiene tutte le parole cercate */ parziale: boolean }

/**
 * Persone, luoghi e temi del poema, anche quando il testo non li nomina. Tutto sul dispositivo: nessuna chiamata.
 * Prima chi contiene tutte le parole; se non c'è nessuno, chi ne contiene almeno metà.
 */
export function contesto(domanda: string): Contesto {
  const q = [...new Set(parole(domanda).filter((p) => !VUOTE.has(p)))]
  const r = trova(q)
  if (r.voci.length || r.canti.length || !q.length) return { ...r, corretta: null }
  const note = [...NOTE]
  const giuste = q.map((p) => (p.length < 5 || NOTE.has(p) ? p : note.find((n) => quasi(p, n)) ?? p))
  if (giuste.every((p, k) => p === q[k])) return { ...r, corretta: null }
  const c = trova(giuste)
  return { ...c, corretta: c.voci.length || c.canti.length ? giuste.join(' ') : null }
}

function trova(q: string[]): Omit<Contesto, 'corretta'> {
  if (!q.length) return { voci: [], canti: [], parziale: false }
  for (const minimo of new Set([q.length, Math.ceil(q.length / 2)])) {
    const voci = VOCI.map((v) => { const p = q.map((x) => voto(x, v)); return { v, presi: p.filter(Boolean).length, p: p.reduce((a, b) => a + b, 0) } })
      .filter((x) => x.presi >= minimo).sort((a, b) => b.p - a.p)
    const canti = INDICE.map((k) => ({ k, presi: q.filter((p) => k.testo.some((w) => vale(p, w))).length }))
      .filter((x) => x.presi >= minimo).sort((a, b) => b.presi - a.presi)
    if (voci.length || canti.length) return {
      voci: voci.slice(0, 20).map(({ v: { cantica, canto, da, a, nome, chi } }) => ({ cantica, canto, da, a, nome, chi })),
      canti: canti.slice(0, 12).map(({ k: { cantica, canto, argomento } }) => ({ cantica, canto, argomento })),
      parziale: minimo < q.length,
    }
  }
  return { voci: [], canti: [], parziale: false }
}

/** La tappa della mappa più vicina a un gruppo di versi. */
export function tappaDi(cantica: Cantica, canto: number, da: number, a: number): Tappa | undefined {
  const qui = TAPPE.filter((t) => t.cantica === cantica && t.canti.includes(canto))
  const distanza = (x: { canto: number; da: number; a: number }) => (x.canto !== canto ? Infinity : Math.max(0, x.da - a, da - x.a))
  const migliore = (t: Tappa) => Math.min(distanza(t.brano), ...PASSI[t.id].filter((p) => p.cantica === cantica).map(distanza))
  return qui.reduce<Tappa | undefined>((m, t) => (m && migliore(m) <= migliore(t) ? m : t), undefined)
}
