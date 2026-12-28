import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CANTI } from './contenuti/canti'
import { CANTICHE, TAPPE } from './contenuti/indice'
import { contesto, quasi, tappaDi } from './ricerca'
import { piana, type Testo } from './testo'

const testo = Object.fromEntries(CANTICHE.map((c) => [c.id, JSON.parse(readFileSync(`public/testo/${c.id}.json`, 'utf8')) as Testo]))
const lettere = (s: string) => piana(s).replace(/[^a-z]+/g, ' ').trim()
const poema = ` ${lettere(CANTICHE.map((c) => testo[c.id].flat().join(' ')).join(' '))} `
const primo = (q: string) => { const v = contesto(q).voci[0]; return v && `${v.cantica} ${v.canto}` }

describe('l’indice dei canti', () => {
  it('copre i cento canti, con passi che esistono', () => {
    for (const c of CANTICHE) {
      expect(CANTI[c.id]).toHaveLength(c.canti)
      CANTI[c.id].forEach((k, n) => {
        expect(k.voci.length, `${c.id} ${n + 1}`).toBeGreaterThanOrEqual(2)
        expect(k.argomento).toMatch(/[.?]$/)
        expect(new Set(k.voci.map((v) => v.nome)).size).toBe(k.voci.length)
        for (const v of k.voci) { expect(v.da % 3, v.nome).toBe(1); expect(v.a).toBeGreaterThanOrEqual(v.da); expect(v.a).toBeLessThanOrEqual(testo[c.id][n].length) }
      })
    }
  })
  it('ogni «citazione» è nel poema', () => {
    const prosa = Object.values(CANTI).flat().flatMap((k) => [k.argomento, ...k.voci.map((v) => v.chi)]).join(' ')
    for (const [, q] of prosa.matchAll(/«([^»]+)»/g)) expect(poema, q).toContain(` ${lettere(q)} `)
  })
})

describe('la ricerca per contesto', () => {
  it.each([
    ['Paolo', 'inferno 5'], ['paolo e francesca', 'inferno 5'], ['Celestino V', 'inferno 3'], ['Pier della Vigna', 'inferno 13'], ['Guido da Montefeltro', 'inferno 27'],
    ['Pia', 'purgatorio 5'], ['Catone', 'purgatorio 1'], ['Cangrande', 'paradiso 17'], ['Salomone', 'paradiso 10'], ['Boezio', 'paradiso 10'], ['Caifa', 'inferno 23'],
    ['usura', 'inferno 11'], ['stilnovo', 'purgatorio 24'], ['schiaffo di Anagni', 'purgatorio 20'], ['Gemelli', 'paradiso 22'], ['chi è Ulisse?', 'inferno 26'],
  ])('%s: per primo %s', (q, dove) => expect(primo(q)).toBe(dove))
  it('trova anche san Paolo e i temi senza un nome', () => {
    expect(contesto('Paolo').voci.map((v) => `${v.cantica} ${v.canto}`)).toEqual(expect.arrayContaining(['inferno 2', 'paradiso 18']))
    expect(contesto('invidia').canti.map((k) => `${k.cantica} ${k.canto}`)).toEqual(expect.arrayContaining(['inferno 13', 'purgatorio 13']))
    expect(contesto('esilio').canti.length).toBeGreaterThan(2)
  })
  it('perdona una lettera sbagliata e lo dice', () => {
    expect(contesto('Farinatta')).toMatchObject({ corretta: 'farinata' })
    expect(contesto('Paolo').corretta).toBeNull()
    expect([quasi('paolo', 'paulo'), quasi('ulise', 'ulisse'), quasi('dante', 'conte')]).toEqual([true, true, false])
  })
  it('segnala quando trova solo una parte delle parole', () => {
    expect(contesto('chi tradisce gli amici').parziale).toBe(true)
    expect(contesto('Paolo e Francesca').parziale).toBe(false)
  })
  it('non inventa risultati', () => {
    for (const q of ['', 'che cosa', 'xyzxyz', 'bicicletta']) expect(contesto(q)).toEqual({ voci: [], canti: [], corretta: null, parziale: false })
  })
})

describe('dai versi alla mappa', () => {
  it('ogni voce porta a una tappa della sua cantica', () => {
    for (const c of CANTICHE) CANTI[c.id].forEach((k, n) => k.voci.forEach((v) => expect(tappaDi(c.id, n + 1, v.da, v.a)?.canti, v.nome).toContain(n + 1)))
  })
  it('sceglie la tappa del passo, non la prima del canto', () => {
    expect(tappaDi('inferno', 5, 97, 142)?.id).toBe('lussuriosi')
    const doppi = TAPPE.filter((t) => TAPPE.some((u) => u !== t && u.cantica === t.cantica && u.canti.includes(t.brano.canto)))
    for (const t of doppi) expect(tappaDi(t.cantica, t.brano.canto, t.brano.da, t.brano.a)?.id).toBe(t.id)
  })
})
