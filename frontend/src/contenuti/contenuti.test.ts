import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { cerca, piana, type Testo } from '../testo'
import { DIALOGHI } from './dialoghi'
import { DOMANDE } from './domande'
import { FONTI } from './fonti'
import { indiceCanti, pacchetto } from './pacchetto'
import { PASSI } from './passi'
import { PERCORSI } from './percorsi'
import { CANTICHE, romano, TAPPE } from './indice'
import type { Cantica } from './tipi'

const testo = Object.fromEntries(CANTICHE.map((c) => [c.id, JSON.parse(readFileSync(`public/testo/${c.id}.json`, 'utf8')) as Testo])) as Record<Cantica, Testo>
const lettere = (s: string) => piana(s).replace(/[^a-z]+/g, ' ').trim()
const tutto = CANTICHE.map((c) => testo[c.id].map((k) => k.join(' ')).join(' ')).join(' ')
const poema = ` ${lettere(tutto)} `

describe('il testo del poema', () => {
  it('ha 100 canti e 14.233 versi', () => {
    expect(CANTICHE.map((c) => testo[c.id].length)).toEqual([34, 33, 33])
    expect(CANTICHE.map((c) => testo[c.id].flat().length)).toEqual([4720, 4755, 4758])
  })
  it('ogni canto finisce con un verso isolato e ogni cantica con le stelle', () => {
    for (const c of CANTICHE) {
      for (const k of testo[c.id]) expect(k.length % 3).toBe(1)
      expect(testo[c.id].at(-1)!.at(-1)).toMatch(/stelle/)
    }
  })
  it('la terza rima regge: il secondo verso di ogni terzina rima con il primo e il terzo della successiva', () => {
    // ultime due lettere dopo l'ultima vocale accentabile: controllo grossolano, ma scopre versi scambiati
    const coda = (v: string) => lettere(v).replace(/ /g, '').slice(-2)
    let rotte = 0, prove = 0
    for (const c of CANTICHE) for (const k of testo[c.id]) for (let i = 1; i + 2 < k.length; i += 3) { prove++; if (coda(k[i]) !== coda(k[i + 2])) rotte++ }
    expect(rotte / prove).toBeLessThan(0.01)
  })
})

describe('le tappe', () => {
  it('sono 60, con identificativi unici e canti in ordine', () => {
    expect(TAPPE.length).toBe(60)
    expect(new Set(TAPPE.map((t) => t.id)).size).toBe(60)
    for (const c of CANTICHE) {
      const primi = TAPPE.filter((t) => t.cantica === c.id).map((t) => t.canti[0])
      expect(primi).toEqual([...primi].sort((a, b) => a - b))
    }
  })
  it('coprono tutti i cento canti', () => {
    for (const c of CANTICHE) {
      const visti = new Set(TAPPE.filter((t) => t.cantica === c.id).flatMap((t) => t.canti))
      expect(Array.from({ length: c.canti }, (_, i) => i + 1).filter((n) => !visti.has(n))).toEqual([])
    }
  })
  it.each(TAPPE.map((t) => [t.id, t] as const))('%s: il brano esiste, comincia con una terzina e finisce con la frase', (_, t) => {
    const { canto, da, a } = t.brano
    expect(t.canti).toContain(canto)
    expect(da % 3).toBe(1)
    const versi = testo[t.cantica][canto - 1].slice(da - 1, a)
    expect(versi.length).toBe(a - da + 1)
    expect(versi.at(-1)).toMatch(/[.,;:!?»”]$/)
  })
  it.each(TAPPE.map((t) => [t.id, t] as const))('%s: ogni «citazione» è nel poema', (_, t) => {
    const prosa = [t.essenziale, t.approfondimento, t.pena, t.contrappasso, t.parafrasi, ...t.personaggi.map((p) => p.chi)].join(' ')
    for (const [, q] of prosa.matchAll(/«([^»]+)»/g)) expect(poema, q).toContain(` ${lettere(q)} `)
  })
})

describe('i dialoghi', () => {
  it('sono uno per tappa, e nessuno di troppo', () => expect(Object.keys(DIALOGHI)).toEqual(TAPPE.map((t) => t.id)))
  it.each(TAPPE.map((t) => [t.id, t] as const))('%s: parlano Dante e la guida, in battute brevi e senza citazioni', (id, t) => {
    const s = DIALOGHI[id]
    expect(s.length).toBeGreaterThanOrEqual(4)
    expect(s.length).toBeLessThanOrEqual(7)
    // nell'Eden Virgilio non parla più: risponde solo con lo sguardo (Purg. XXVIII-XXIX)
    // nella rosa Beatrice lascia il posto a Bernardo; nella visione Dante è solo
    const attesi = t.guida === null || id === 'eden' ? ['Dante'] : ['Dante', id === 'rosa' ? 'Bernardo' : t.guida].sort()
    expect([...new Set(s.map((b) => b.voce))].sort()).toEqual(attesi)
    for (const b of s) { expect(b.testo.length, b.testo).toBeLessThanOrEqual(190); expect(b.testo).not.toMatch(/[«»"]/); expect(b.testo).toMatch(/[.?!]$/) }
  })
})

describe('rimandi, fonti e percorsi', () => {
  const ids = TAPPE.map((t) => t.id)
  it('ogni tappa rimanda ad almeno due passi, che esistono', () => {
    expect(Object.keys(PASSI)).toEqual(ids)
    for (const [id, l] of Object.entries(PASSI)) {
      expect(l.length, id).toBeGreaterThanOrEqual(2)
      for (const p of l) { expect(p.da % 3, id).toBe(1); expect(p.a, id).toBeGreaterThanOrEqual(p.da); expect(p.a, id).toBeLessThanOrEqual(testo[p.cantica][p.canto - 1].length) }
    }
  })
  it('le fonti sono di tappe esistenti e hanno un indirizzo sicuro', () => {
    for (const [id, l] of Object.entries(FONTI)) { expect(ids).toContain(id); for (const f of l) expect(f.url).toMatch(/^https:\/\/[^\s]+$/) }
  })
  it('i percorsi seguono l’ordine del viaggio, senza ripetizioni', () => {
    expect(new Set(PERCORSI.map((p) => p.id)).size).toBe(PERCORSI.length)
    for (const p of PERCORSI) {
      const n = p.nodi.map((x) => ids.indexOf(x.tappa))
      expect(n).not.toContain(-1)
      expect(n, p.id).toEqual([...new Set(n)].sort((a, b) => a - b))
      for (const x of p.nodi) expect(x.testo.length, x.testo).toBeLessThanOrEqual(220)
    }
  })
  it('anche qui ogni «citazione» è nel poema', () => {
    const prosa = [...PERCORSI.flatMap((p) => p.nodi.map((x) => x.testo)), ...Object.values(DOMANDE).flatMap((q) => [q.d, q.p])].join(' ')
    for (const [, q] of prosa.matchAll(/«([^»]+)»/g)) expect(poema, q).toContain(` ${lettere(q)} `)
  })
})

describe('la copia nel backend', () => {
  const copia = (f: string) => readFileSync(`../backend/src/main/resources/contenuti/${f}.json`, 'utf8')
  it('è aggiornata (altrimenti: npm run esporta)', () => {
    expect(copia('tappe') === pacchetto()).toBe(true)
    expect(copia('indice') === indiceCanti()).toBe(true)
    for (const c of CANTICHE) expect(copia(c.id) === readFileSync(`public/testo/${c.id}.json`, 'utf8')).toBe(true)
  })
})

describe('strumenti', () => {
  it('numeri romani', () => expect([1, 4, 9, 14, 29, 34].map(romano)).toEqual(['I', 'IV', 'IX', 'XIV', 'XXIX', 'XXXIV']))
  it('la ricerca ignora accenti, dieresi e tipo di apostrofo', () => {
    const t = CANTICHE.map((c) => [c.id, testo[c.id]] as [Cantica, Testo])
    expect(cerca(t, 'riveder le stelle').trovati).toMatchObject([{ cantica: 'inferno', canto: 34, verso: 139 }])
    expect(cerca(t, "l'amor che move").trovati).toMatchObject([{ cantica: 'paradiso', canto: 33, verso: 145 }])
    expect(cerca(t, 'oriental zaffiro').totale).toBe(1)
    expect(cerca(t, 'ab').totale).toBe(0)
  })
})
