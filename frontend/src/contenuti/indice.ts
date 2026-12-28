import { INFERNO } from './inferno'
import { PARADISO } from './paradiso'
import { PURGATORIO } from './purgatorio'
import type { Cantica, Tappa } from './tipi'

export const TAPPE: Tappa[] = [...INFERNO, ...PURGATORIO, ...PARADISO]
export const CANTICHE: { id: Cantica; nome: string; canti: number }[] = [
  { id: 'inferno', nome: 'Inferno', canti: 34 },
  { id: 'purgatorio', nome: 'Purgatorio', canti: 33 },
  { id: 'paradiso', nome: 'Paradiso', canti: 33 },
]
export const nomeCantica = (c: Cantica) => CANTICHE.find((x) => x.id === c)!.nome
export const indiceTappa = (id: string | undefined) => Math.max(0, TAPPE.findIndex((t) => t.id === id))
/** La prima tappa che riguarda un canto, se c'è. */
export const tappaDelCanto = (c: Cantica, canto: number) => TAPPE.find((t) => t.cantica === c && t.canti.includes(canto))

const SIMBOLI: [number, string][] = [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]
export function romano(n: number): string {
  let r = ''
  for (const [v, s] of SIMBOLI) while (n >= v) { r += s; n -= v }
  return r
}
