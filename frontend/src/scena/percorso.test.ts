import { describe, expect, it } from 'vitest'
import { TAPPE } from '../contenuti/indice'
import { CENTRO, indiceSosta, SOSTE, TRACCIA } from './percorso'

const angolo = (p: { x: number; z: number }) => (Math.atan2(-p.z, p.x) * 180) / Math.PI

describe('il percorso', () => {
  it('ha una sosta per ogni tappa, e la traccia ci passa', () => {
    expect(SOSTE.length).toBe(TAPPE.length)
    SOSTE.forEach((s, i) => expect(TRACCIA[indiceSosta[i]].distanceTo(s.p)).toBeLessThan(1e-6))
  })
  it('nell’Inferno scende sempre e gira sempre dalla stessa parte, senza chiudere il cerchio (Inf. XIV, 124-127)', () => {
    const inf = SOSTE.slice(1, SOSTE.findIndex((s) => s.id === 'giudecca') + 1)
    for (let i = 1; i < inf.length; i++) {
      expect(inf[i].p.y).toBeLessThanOrEqual(inf[i - 1].p.y + 0.001)
      expect(angolo(inf[i].p)).toBeLessThan(angolo(inf[i - 1].p))
    }
    expect(angolo(inf[0].p) - angolo(inf.at(-1)!.p)).toBeLessThan(180)
  })
  it('passa per il centro della Terra tra Lucifero e la burella', () => {
    expect(CENTRO).toBeGreaterThan(indiceSosta[SOSTE.findIndex((s) => s.id === 'giudecca')])
    expect(CENTRO).toBeLessThan(indiceSosta[SOSTE.findIndex((s) => s.id === 'burella')])
    expect(TRACCIA[CENTRO].length()).toBeLessThan(0.5)
  })
  it('dal Purgatorio in poi si allontana sempre dalla Terra', () => {
    const su = SOSTE.slice(SOSTE.findIndex((s) => s.id === 'manfredi'))
    for (let i = 1; i < su.length; i++) expect(su[i].p.y).toBeLessThan(su[i - 1].p.y + 0.02)
  })
})
