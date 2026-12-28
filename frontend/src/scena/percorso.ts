import { CatmullRomCurve3, Vector3 } from 'three'
import { TAPPE } from '../contenuti/indice'

/**
 * Geometria del mondo di Dante, in unità arbitrarie: è uno schema leggibile, non una scala reale.
 * Asse y: Gerusalemme in alto (+R), centro della Terra in 0, Purgatorio agli antipodi (-R).
 * La sezione è il piano z = 0; l'Inferno occupa la metà dietro (z < 0).
 */
export const R = 12
export const VOLTA = 11.35

/** Gradini dell'Inferno: raggio esterno, raggio interno, quota. */
export const GIRI = [
  { id: 'antinferno', est: 8.6, int: 7.9, y: 7.2 },
  { id: 'acheronte', est: 7.9, int: 7.4, y: 7.0 },
  { id: 'limbo', est: 7.4, int: 6.7, y: 6.45 },
  { id: 'lussuriosi', est: 6.7, int: 6.05, y: 5.85 },
  { id: 'golosi', est: 6.05, int: 5.45, y: 5.25 },
  { id: 'avari', est: 5.45, int: 4.9, y: 4.65 },
  { id: 'stige', est: 4.9, int: 4.35, y: 4.15 },
  { id: 'eretici', est: 4.35, int: 3.85, y: 3.75 },
  { id: 'flegetonte', est: 3.85, int: 3.5, y: 3.2 },
  { id: 'suicidi', est: 3.5, int: 3.15, y: 3.13 },
  { id: 'sabbione', est: 3.15, int: 2.8, y: 3.06 },
] as const

export const BOLGE = { est: 2.8, int: 1.35, yEst: 2.2, yInt: 1.8, fondo: 0.15 }
export const passoBolgia = (BOLGE.est - BOLGE.int) / 10
export const yBolgia = (r: number) => BOLGE.yInt + ((r - BOLGE.int) / (BOLGE.est - BOLGE.int)) * (BOLGE.yEst - BOLGE.yInt)
export const POZZO = { r: 1.25, yGhiaccio: 0.62 }

/** Galleria dal centro alla spiaggia del Purgatorio, nel piano della sezione. */
export const BURELLA: [number, number][] = [
  [0, -1.15], [0.5, -2.4], [-0.45, -4], [0.5, -5.8], [-0.35, -7.6], [0.6, -9.3], [2.1, -10.7], [3.3, -11.5],
]

/** Profilo del monte: raggio e altezza sopra la superficie. */
export const CORNICE = { r0: 1.95, passo: 0.17, larga: 0.13, h0: 2.1, alta: 0.42 }
export const cornice = (i: number) => ({ r: CORNICE.r0 - CORNICE.passo * i, h: CORNICE.h0 + CORNICE.alta * i })
export const EDEN = { r: 0.76, h: 5.1 }

/** I cieli: raggio dell'orbita e scostamento in gradi dall'asse, per una salita a zig zag. */
export const CIELI = [
  { id: 'luna', nome: 'Luna', raggio: 20, scarto: -7, corpo: 0.62 },
  { id: 'mercurio', nome: 'Mercurio', raggio: 22.4, scarto: 6, corpo: 0.42 },
  { id: 'venere', nome: 'Venere', raggio: 24.8, scarto: -5.5, corpo: 0.55 },
  { id: 'sole', nome: 'Sole', raggio: 27.4, scarto: 5, corpo: 0.95 },
  { id: 'marte', nome: 'Marte', raggio: 30, scarto: -4.5, corpo: 0.55 },
  { id: 'giove', nome: 'Giove', raggio: 32.6, scarto: 4.2, corpo: 0.8 },
  { id: 'saturno', nome: 'Saturno', raggio: 35.2, scarto: -3.8, corpo: 0.72 },
  { id: 'stelle-fisse', nome: 'Stelle fisse', raggio: 38.2, scarto: 2.5, corpo: 0 },
  { id: 'primo-mobile', nome: 'Primo Mobile', raggio: 41.6, scarto: 0, corpo: 0 },
] as const
export const FUOCO = 18.3
export const ROSA = 47
export const VISIONE = 53

export const polare = (r: number, y: number, gradi: number) => {
  const a = (gradi * Math.PI) / 180
  return new Vector3(r * Math.cos(a), y, -r * Math.sin(a))
}
export const celeste = (raggio: number, gradi: number, z = 0) => {
  const a = (gradi * Math.PI) / 180
  return new Vector3(raggio * Math.sin(a), -raggio * Math.cos(a), z)
}

/** Angolo della porta nelle mura di Dite. */
export const PORTA_DITE = 104

interface Sosta { p: Vector3; /** distanza e altezza (gradi) della camera */ d: number; e: number; /** azimut della camera, in gradi */ z?: number; cil?: [number, number, number] }

const soste: Record<string, Sosta> = {}
/** Le soste stanno appena sopra il suolo, così la linea del percorso non vi affonda. */
const cil = (id: string, r: number, suolo: number, a: number, d: number, e: number) => {
  const y = suolo + (suolo < 0 ? -1 : 1) * Math.min(0.035, d * 0.004)
  soste[id] = { p: polare(r, y, a), d, e, cil: [r, y, a] }
}

// Inferno: si gira sempre a sinistra e, fino al fondo, senza completare il cerchio (Inf. XIV, 124-127).
const giro = (id: string) => { const g = GIRI.find((x) => x.id === id)!; return [(g.est + g.int) / 2, g.y] as const }
cil('selva', 6.4, 10.2, 163, 14, 16)
cil('porta', 8.2, 7.2, 170, 9, 14)
cil('acheronte', giro('acheronte')[0], 7.05, 160, 9, 24)
cil('limbo', ...giro('limbo'), 150, 9, 28)
cil('lussuriosi', ...giro('lussuriosi'), 140, 8.5, 30)
cil('golosi', ...giro('golosi'), 130, 8.5, 31)
cil('avari', ...giro('avari'), 121, 8, 32)
cil('stige', giro('stige')[0], 4.2, 112, 7.5, 32)
cil('dite', 4.42, 4.15, PORTA_DITE, 6.6, 30)
cil('eretici', ...giro('eretici'), 97, 6.5, 34)
cil('flegetonte', giro('flegetonte')[0], 3.22, 90, 6, 36)
cil('suicidi', ...giro('suicidi'), 84, 5.6, 37)
cil('sabbione', ...giro('sabbione'), 78, 5.4, 38)
cil('gerione', 2.35, 2.74, 72, 5, 26)
for (let i = 0; i < 10; i++) {
  // sul ponticello di roccia tra un fosso e l'altro
  const r = BOLGE.est - passoBolgia * (i + 0.98)
  cil(`bolgia-${i + 1}`, r, yBolgia(r) + 0.02, 69 - i * 3.5, 3.6 - i * 0.12, 46)
}
cil('giganti', 1.2, 1.5, 33, 3.4, 26)
cil('caina', 1.0, POZZO.yGhiaccio + 0.01, 30, 2.7, 34)
cil('antenora', 0.78, POZZO.yGhiaccio + 0.01, 26, 2.6, 34)
cil('tolomea', 0.6, POZZO.yGhiaccio + 0.01, 20, 2.5, 33)
// di lato, altrimenti Lucifero copre il lago
for (const id of ['caina', 'antenora', 'tolomea']) soste[id].z = 24
soste.giudecca = { p: polare(0.68, POZZO.yGhiaccio + 0.01, 9), d: 4.2, e: 12 }
soste.burella = { p: new Vector3(0.45, -5.5, 0.06), d: 17, e: 6 }

// Purgatorio: si sale girando a destra; visto dallo spazio è lo stesso verso di rotazione dell'Inferno.
const monte = (id: string, r: number, h: number, a: number, d: number, e: number) => cil(id, r, -R - h, a, d, e)
monte('spiaggia', 3.32, -0.2, 346, 12, 14)
monte('manfredi', 3.0, 0.14, 330, 11, 16)
monte('belacqua', 2.42, 1.03, 318, 10, 16)
monte('pia', 2.4, 1.03, 305, 9.5, 16)
monte('sordello', 2.4, 1.03, 292, 9, 16)
monte('valletta', 2.09, 1.73, 285, 8.5, 18)
monte('porta-purgatorio', 2.08, 1.73, 277, 8, 14)
;['superbi', 'invidiosi', 'iracondi', 'accidiosi', 'avari-purgatorio', 'golosi-purgatorio', 'lussuriosi-purgatorio'].forEach((id, i) => {
  const c = cornice(i)
  monte(id, c.r - CORNICE.larga / 2, c.h, 260 - i * 9, 6.6, 18)
})
monte('congedo', 0.7, EDEN.h + 0.02, 204, 5.6, 20)
monte('eden', 0.5, EDEN.h + 0.02, 232, 5, 22)
monte('beatrice', 0.3, EDEN.h + 0.02, 285, 5, 20)

// Paradiso
soste.ascesa = { p: celeste(FUOCO, 1.5, 0.4), d: 13, e: 4 }
CIELI.forEach((c) => {
  const lato = c.scarto > 0 ? -1 : 1
  const p = celeste(c.raggio, c.scarto, 0.5)
  if (c.corpo) p.x += lato * (c.corpo + 0.75)
  soste[c.id] = { p, d: c.id === 'primo-mobile' ? 15 : c.id === 'stelle-fisse' ? 17 : 12, e: 3 }
})
soste['primo-mobile'].p.add(new Vector3(0, 2.6, 0.3))
soste.rosa = { p: celeste(ROSA, 0, 0.8).add(new Vector3(0, 3.6, 0)), d: 16, e: 3 }
soste.preghiera = { p: celeste(ROSA, 0, 1.4).add(new Vector3(0, 0.4, 0)), d: 12, e: 3 }
soste.visione = { p: celeste(VISIONE, 0, 0.6).add(new Vector3(0, 2.4, 0)), d: 12, e: 2 }

export const SOSTE = TAPPE.map((t) => {
  const s = soste[t.id]
  if (!s) throw new Error(`Manca la posizione della tappa ${t.id}`)
  return { id: t.id, cantica: t.cantica, ...s }
})

/** Punti intermedi tra due soste: lungo il giro, poi il salto di quota. */
function intermedi(i: number): Vector3[] {
  const a = SOSTE[i], b = SOSTE[i + 1]
  if (a.id === 'selva') return [polare(7.6, 9.45, 166), polare(8.75, 8.25, 169), polare(8.5, 7.5, 170)]
  if (a.id === 'giudecca') return [new Vector3(0.36, 0.4, 0.16), new Vector3(0.24, 0, 0.2), new Vector3(0.2, -0.7, 0.18), ...BURELLA.slice(0, 3).map(([x, y]) => new Vector3(x, y, 0.06))]
  if (a.id === 'burella') return BURELLA.slice(4).map(([x, y], k) => new Vector3(x, y, 0.06 + k * 0.14))
  if (a.cil && b.cil) {
    const [r1, y1, g1] = a.cil, [r2, y2, g2] = b.cil
    const g = (t: number) => g1 + (g2 - g1) * t
    const arco = (r: number, y: number, da: number, a: number) => {
      const n = Math.max(1, Math.ceil(Math.abs(g(a) - g(da)) / 4))
      return Array.from({ length: n + 1 }, (_, k) => polare(r, y, g(da + ((a - da) * k) / n)))
    }
    return [...arco(r1, y1, 0, 0.55).slice(1), ...arco(r2, y2, 0.7, 1).slice(0, -1)]
  }
  return []
}

const punti: Vector3[] = []
const nodi: number[] = []
SOSTE.forEach((s, i) => {
  nodi.push(punti.length)
  punti.push(s.p)
  if (i < SOSTE.length - 1) punti.push(...intermedi(i))
})
const curva = new CatmullRomCurve3(punti, false, 'centripetal')

const PER_TRATTO = 10
/** Il percorso come spezzata fitta; indiceSosta[i] è il punto della spezzata dove sta la sosta i. */
export const TRACCIA: Vector3[] = []
for (let k = 0; k < punti.length - 1; k++) for (let j = 0; j < PER_TRATTO; j++) TRACCIA.push(curva.getPoint((k + j / PER_TRATTO) / (punti.length - 1)))
TRACCIA.push(punti[punti.length - 1].clone())
export const indiceSosta = nodi.map((n) => n * PER_TRATTO)

export function suTraccia(x: number, out: Vector3): Vector3 {
  const i = Math.min(TRACCIA.length - 2, Math.max(0, Math.floor(x)))
  return out.lerpVectors(TRACCIA[i], TRACCIA[i + 1], Math.min(1, Math.max(0, x - i)))
}
/** Il punto in cui l'alto e il basso si scambiano: il centro della Terra. */
export const CENTRO = TRACCIA.findIndex((p, i) => i > indiceSosta[SOSTE.findIndex((s) => s.id === 'giudecca')] && p.y <= 0)
