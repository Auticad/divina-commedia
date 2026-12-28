import { describe, expect, it } from 'vitest'
import { DOMANDE } from './contenuti/domande'
import { TAPPE } from './contenuti/indice'
import { quesiti, sessione, type Quale } from './ripasso'

const seme = (n: number) => () => { n = (n * 1103515245 + 12345) % 2147483648; return n / 2147483648 }

describe('le domande', () => {
  it('una per tappa, con quattro risposte diverse e una spiegazione', () => {
    expect(Object.keys(DOMANDE)).toEqual(TAPPE.map((t) => t.id))
    for (const [id, q] of Object.entries(DOMANDE)) {
      expect(new Set(q.r).size, id).toBe(4)
      expect(q.d, id).toMatch(/\?$/); expect(q.p, id).toMatch(/[.?!]$/)
      // la risposta giusta non deve distinguersi perché è la più lunga di molto
      expect(q.r[0].length, id).toBeLessThanOrEqual(Math.max(...q.r.slice(1).map((x) => x.length)) + 10)
    }
  })
  it('le risposte sbagliate generate sono almeno tre e mai uguali alla giusta', () => {
    for (const q of quesiti('tutto')) { expect(q.altre.length, q.id).toBeGreaterThanOrEqual(3); expect(q.altre).not.toContain(q.giusta); expect(new Set(q.altre).size).toBe(q.altre.length) }
  })
})

describe('la sessione', () => {
  it.each(['inferno', 'purgatorio', 'paradiso', 'tutto'] as Quale[])('%s: dieci domande, una per tappa, la giusta sempre presente', (q) => {
    for (let n = 1; n < 30; n++) {
      const s = sessione(q, {}, 10, seme(n))
      expect(s).toHaveLength(10)
      expect(new Set(s.map((x) => x.tappa.id)).size).toBe(10)
      expect(s.filter((x) => x.tipo === 'd').length).toBeGreaterThanOrEqual(6)
      for (const x of s) { expect(x.opzioni).toContain(x.giusta); expect(new Set(x.opzioni).size).toBe(4); if (q !== 'tutto') expect(x.tappa.cantica).toBe(q) }
    }
  })
  it('ripropone gli errori e lascia per ultime le risposte già sapute', () => {
    const s = sessione('paradiso', { 'luna.d': 0, 'rosa.v': 0, 'sole.d': 1, 'sole.v': 1 }, 10, seme(7))
    expect(s.map((x) => x.id)).toEqual(expect.arrayContaining(['luna.d', 'rosa.v']))
    expect(s.some((x) => x.tappa.id === 'sole')).toBe(false)
  })
  it('la giusta non sta sempre nella stessa posizione', () => {
    const p = Array.from({ length: 40 }, (_, n) => sessione('inferno', {}, 10, seme(n + 1)).map((x) => x.opzioni.indexOf(x.giusta))).flat()
    for (let k = 0; k < 4; k++) expect(p.filter((x) => x === k).length / p.length).toBeGreaterThan(0.15)
  })
})
