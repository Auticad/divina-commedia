import { describe, expect, it } from 'vitest'
import { assegnaVoci, frasi } from './voce'

const v = (name: string, lang = 'it-IT') => ({ name, lang })

describe('le voci', () => {
  it('senza voci italiane non ne usa una straniera', () => expect(assegnaVoci([v('Samantha', 'en-US'), v('Itzel', 'es-MX')])).toBeNull())
  it('Edge: uomini e donne distinti, prima le voci naturali', () => {
    const a = assegnaVoci([v('Microsoft Elsa - Italian (Italy)'), v('Microsoft Cosimo - Italian (Italy)'), v('Microsoft Diego Online (Natural) - Italian (Italy)'), v('Microsoft Isabella Online (Natural) - Italian (Italy)')])!
    expect(a.Dante.voce.name).toMatch(/Diego/)
    expect(a.Virgilio.voce.name).toMatch(/Cosimo/)
    expect(a.Beatrice.voce.name).toMatch(/Isabella/)
  })
  it('iPhone con una sola voce: stessa voce, toni diversi per tutti', () => {
    const a = assegnaVoci([v('Alice')])!
    expect(new Set([a.Dante, a.Virgilio, a.Bernardo, a.Beatrice].map((x) => x.tono)).size).toBe(4)
    for (const x of Object.values(a)) { expect(x.tono).toBeGreaterThanOrEqual(0.4); expect(x.tono).toBeLessThanOrEqual(1.5) }
  })
  it('divide in frasi e toglie le virgolette', () => {
    expect(frasi('Lo so. E tu? «Galeotto fu ’l libro»… sì')).toEqual(['Lo so.', 'E tu?', 'Galeotto fu ’l libro… sì'])
    expect(frasi('Nel mezzo del cammin')).toEqual(['Nel mezzo del cammin'])
  })
})
