import { BackSide, type BufferGeometry, CapsuleGeometry, CylinderGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial, SphereGeometry, TorusGeometry, Vector2 } from 'three'
import type { Voce } from '../contenuti/tipi'
import { incisione, INCHIOSTRO } from './incisione'

const contorno = new MeshBasicMaterial({ color: INCHIOSTRO, side: BackSide })
const PELLE = '#e2bd93'

/** Sagoma alta 1, con i piedi in 0. Il contorno a inchiostro la stacca dal fondo a ogni scala. */
function sagoma(veste: string, sopra: (g: (geo: BufferGeometry, tinta: string, x: number, y: number, z: number, spess?: number) => Mesh) => void): Group {
  const gruppo = new Group()
  const pezzo = (geo: BufferGeometry, tinta: string, x: number, y: number, z: number, spess = 0.022) => {
    const m = new Mesh(geo, incisione(tinta, { trama: 'nessuna', luce: 0.25 })); m.position.set(x, y, z)
    geo.computeBoundingSphere()
    const b = new Mesh(geo, contorno), k = 1 + spess / geo.boundingSphere!.radius
    b.position.set(x, y, z); b.scale.setScalar(k)
    gruppo.add(b, m)
    return m
  }
  const profilo = [[0.001, 0], [0.2, 0], [0.17, 0.25], [0.12, 0.52], [0.13, 0.66], [0.07, 0.75], [0.001, 0.76]].map(([x, y]) => new Vector2(x, y - 0.38))
  pezzo(new LatheGeometry(profilo, 20), veste, 0, 0.38, 0)
  pezzo(new CapsuleGeometry(0.035, 0.24, 4, 8).rotateZ(0.35), veste, 0.13, 0.52, 0.04)
  pezzo(new CapsuleGeometry(0.035, 0.24, 4, 8).rotateZ(-0.35), veste, -0.13, 0.52, 0.04)
  pezzo(new SphereGeometry(0.095, 18, 14), PELLE, 0, 0.85, 0)
  sopra(pezzo)
  return gruppo
}

export function creaFigure(): Record<Voce, Group> {
  return {
    Dante: sagoma('#a3282a', (p) => {
      p(new SphereGeometry(0.108, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), '#a3282a', 0, 0.86, -0.012)
      p(new CylinderGeometry(0.03, 0.055, 0.16, 8).rotateX(0.9), '#a3282a', 0, 0.93, -0.11)
    }),
    Virgilio: sagoma('#3f5f80', (p) => {
      p(new CylinderGeometry(0.05, 0.14, 0.5, 10, 1).rotateZ(0.22), '#dfe3dc', 0.045, 0.46, 0.06)
      p(new TorusGeometry(0.094, 0.024, 8, 18).rotateX(Math.PI / 2 + 0.15), '#4f7d3c', 0, 0.9, 0)
    }),
    // velo bianco, manto verde, veste color fiamma (Purg. XXX, 31-33)
    Beatrice: sagoma('#c23f2c', (p) => {
      p(new CylinderGeometry(0.1, 0.215, 0.62, 16, 1, true, Math.PI * 0.68, Math.PI * 1.64).rotateY(Math.PI / 2 + 0.25), '#3f7a52', 0, 0.4, -0.015)
      p(new SphereGeometry(0.118, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), '#fbf7ea', 0, 0.86, -0.02)
      p(new CylinderGeometry(0.1, 0.13, 0.26, 14).translate(0, -0.13, 0), '#fbf7ea', 0, 0.88, -0.06)
      p(new TorusGeometry(0.1, 0.016, 8, 18).rotateX(Math.PI / 2), '#6d8a3e', 0, 0.92, -0.01)
    }),
    Bernardo: sagoma('#f0ead8', (p) => {
      p(new SphereGeometry(0.075, 12, 10), '#f7f4ea', 0, 0.78, 0.07)
      p(new SphereGeometry(0.112, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), '#e4dcc4', 0, 0.86, -0.03)
    }),
  }
}
