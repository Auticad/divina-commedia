import { describe, expect, it } from 'vitest'
import { assegnaVoci, frasi, RITMI, versiDaDire, vociItaliane } from './voce'

const v = (name: string, lang = 'it-IT') => ({ name, lang })
const EDGE = [v('Microsoft Cosimo - Italian (Italy)'), v('Microsoft Elsa - Italian (Italy)'), v('Microsoft Diego Online (Natural) - Italian (Italy)'),
  v('Microsoft Isabella Online (Natural) - Italian (Italy)'), v('Microsoft Elsa Online (Natural) - Italian (Italy)'), v('Microsoft Aria Online (Natural) - English (United States)', 'en-US')]
const una = { nome: '', distinte: false }, tante = { nome: '', distinte: true }

describe('la scelta della voce', () => {
  it('senza voci italiane non ne usa una straniera', () => expect(assegnaVoci([v('Samantha', 'en-US'), v('Itzel', 'es-MX')], una)).toBeNull())
  it('in Edge legge tutto Elsa online, non la Elsa del sistema', () => {
    expect(new Set(Object.values(assegnaVoci(EDGE, una)!).map((x) => x.name))).toEqual(new Set(['Microsoft Elsa Online (Natural) - Italian (Italy)']))
  })
  it('rispetta la voce scelta e, se manca, torna alla migliore', () => {
    expect(assegnaVoci(EDGE, { nome: EDGE[3].name, distinte: false })!.Dante.name).toMatch(/Isabella/)
    expect(assegnaVoci(EDGE, { nome: 'Sparita', distinte: false })!.Dante.name).toMatch(/Elsa Online/)
  })
  it('voci distinte: solo tra quelle naturali', () => {
    const a = assegnaVoci(EDGE, tante)!
    expect(a.Dante.name).toMatch(/Diego Online/)
    expect(a.Beatrice.name).toMatch(/Elsa Online/)
    expect(a.Virgilio.name).toMatch(/Isabella Online/)
  })
  it('su iPhone lascia per ultime le voci sintetiche', () => {
    expect(vociItaliane([v('Eddy (Italiano (Italia))'), v('Grandpa (Italiano (Italia))'), v('Alice'), v('Federica (migliorata)')]).map((x) => x.name.split(' ')[0])).toEqual(['Federica', 'Alice', 'Eddy', 'Grandpa'])
  })
})

describe('il ritmo', () => {
  it('i versi vanno più piano delle battute, le battute della prosa', () => {
    for (const r of [RITMI.lento, RITMI.calmo]) { expect(r.versi).toBeLessThan(r.battuta); expect(r.battuta).toBeLessThan(r.prosa); expect(r.prosa).toBeLessThan(1) }
  })
  it('un respiro alla fine del verso, solo dove manca la punteggiatura', () => {
    expect(versiDaDire(['Nel mezzo del cammin di nostra vita', 'mi ritrovai per una selva oscura,', 'ché la diritta via era smarrita.']))
      .toBe('Nel mezzo del cammin di nostra vita, mi ritrovai per una selva oscura, ché la diritta via era smarrita.')
  })
  it('unisce le frasi brevi e toglie le virgolette', () => {
    expect(frasi('Lo so. E tu? «Galeotto fu ’l libro»… sì')).toEqual(['Lo so. E tu? Galeotto fu ’l libro… sì'])
    expect(frasi(`${'a'.repeat(120)}. ${'b'.repeat(90)}.`)).toHaveLength(2)
    expect(frasi('')).toEqual([])
  })
})
