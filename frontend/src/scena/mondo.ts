import {
  BufferGeometry, CatmullRomCurve3, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, Float32BufferAttribute, Group, InstancedMesh, LatheGeometry, Line,
  LineBasicMaterial, LineLoop, LineSegments, type Material, Matrix4, Mesh, MeshBasicMaterial, OctahedronGeometry, Path, Points, PointsMaterial, Quaternion, RingGeometry, Shape,
  ShapeGeometry, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3,
} from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { incisione, INCHIOSTRO } from './incisione'
import { BOLGE, BURELLA, celeste, CIELI, CORNICE, cornice, EDEN, FUOCO, GIRI, passoBolgia, polare, PORTA_DITE, POZZO, R, ROSA, VISIONE, VOLTA, yBolgia } from './percorso'

export interface Mondo {
  radice: Group
  /** Gruppi da mostrare solo quando servono. */
  cieli: Group
  anima: (t: number) => void
}

const META = Math.PI / 2          // mezzo giro dietro la sezione: x = r sen φ, z = r cos φ, φ in [90°, 270°]
const SEG = 72
const SCALA = new Vector3(1, 1, 1)

/** Sequenza riproducibile: la mappa è uguale a ogni apertura. */
function caso(seme: number) {
  let s = seme
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
}

const inch = (opacita = 0.75) => new LineBasicMaterial({ color: INCHIOSTRO, transparent: true, opacity: opacita })

function arco(r: number, y: number, intero = false, mat: LineBasicMaterial = inch()): Line {
  const n = intero ? 128 : 72, p: number[] = []
  for (let i = 0; i <= n; i++) { const a = (i / n) * (intero ? 2 : 1) * Math.PI; p.push(r * Math.cos(a), y, -r * Math.sin(a)) }
  return new Line(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(p, 3)), mat)
}

/** Superficie di rotazione tra due punti del profilo (raggio, quota): mezza per l'Inferno, intera per il monte. */
function fascia(a: [number, number], b: [number, number], mat: Material, intero = false): Mesh {
  const g = new LatheGeometry([new Vector2(...a), new Vector2(...b)], intero ? SEG * 2 : SEG, intero ? 0 : META, intero ? Math.PI * 2 : Math.PI)
  return new Mesh(g, mat)
}

function spezzata(p: Vector3[], mat = inch()): Line {
  return new Line(new BufferGeometry().setFromPoints(p), mat)
}

function istanze(g: BufferGeometry, mat: Material, posti: { p: Vector3; s?: number; q?: Quaternion; sv?: Vector3 }[]): InstancedMesh {
  const m = new InstancedMesh(g, mat, posti.length), k = new Matrix4(), q0 = new Quaternion()
  posti.forEach((x, i) => m.setMatrixAt(i, k.compose(x.p, x.q ?? q0, x.sv ?? SCALA.clone().multiplyScalar(x.s ?? 1))))
  m.frustumCulled = false
  return m
}

// ---------------------------------------------------------------- Inferno

function profiloCavita(): [number, number][] {
  const p: [number, number][] = []
  const inizio = Math.acos(GIRI[0].est / VOLTA)
  for (let i = 0; i <= 20; i++) { const a = Math.PI / 2 - (i / 20) * (Math.PI / 2 - inizio); p.push([VOLTA * Math.cos(a), VOLTA * Math.sin(a)]) }
  GIRI.forEach((g) => p.push([g.est, g.y], [g.int, g.y]))
  p.push([BOLGE.est, BOLGE.yEst])
  for (let i = 0; i < 10; i++) {
    const r = BOLGE.est - passoBolgia * i, f = passoBolgia * 0.62
    p.push([r, yBolgia(r)], [r - passoBolgia * 0.06, yBolgia(r) - BOLGE.fondo], [r - f, yBolgia(r - f) - BOLGE.fondo], [r - f - passoBolgia * 0.06, yBolgia(r - f)])
  }
  p.push([BOLGE.int, BOLGE.yInt], [POZZO.r, BOLGE.yInt], [POZZO.r, POZZO.yGhiaccio], [0, POZZO.yGhiaccio])
  return p
}

function faccia(): Group {
  const g = new Group()
  const forma = new Shape()
  forma.absarc(0, 0, R, 0, Math.PI * 2, false)
  const lato = profiloCavita()
  const buco = new Path()
  const tutti = [...lato.map(([x, y]) => new Vector2(x, y)), ...lato.slice(0, -1).reverse().map(([x, y]) => new Vector2(-x, y))]
  buco.setFromPoints(tutti)
  // la grotta sotto il centro e la galleria sono un solo vuoto
  const [sx, dx]: [Vector2[], Vector2[]] = [[], []]
  BURELLA.forEach(([x, y], i) => {
    const [x0, y0] = BURELLA[Math.max(0, i - 1)], [x1, y1] = BURELLA[Math.min(BURELLA.length - 1, i + 1)]
    const t = new Vector2(x1 - x0, y1 - y0).normalize(), w = 0.2
    if (i === BURELLA.length - 1) return
    sx.push(new Vector2(x - t.y * w, y + t.x * w)); dx.push(new Vector2(x + t.y * w, y - t.x * w))
  })
  const grotta = new Path()
  grotta.setFromPoints([new Vector2(-0.42, -0.3), new Vector2(0.42, -0.3), new Vector2(0.6, -0.75), new Vector2(0.42, -1.12), ...sx.slice(1), ...dx.slice(1).reverse(), new Vector2(-0.42, -1.12), new Vector2(-0.6, -0.75)])
  forma.holes.push(buco, grotta)
  g.add(new Mesh(new ShapeGeometry(forma, 160), incisione('#c9b083', { trama: 'obliqua', forza: 0.34, luce: 0.25 })))
  const bordo = (p: Vector2[], o = 0.95) => {
    const l = new LineLoop(new BufferGeometry().setFromPoints(p.map((v) => new Vector3(v.x, v.y, 0.012))), inch(o))
    g.add(l)
  }
  bordo(tutti); bordo(grotta.getPoints()); bordo(new Path().absarc(0, 0, R, 0, Math.PI * 2, false).getPoints(200))
  const buio = new Mesh(new CircleGeometry(R - 0.1, 48, Math.PI, Math.PI), new MeshBasicMaterial({ color: '#4a3a2a', side: DoubleSide }))
  buio.position.set(0, -0.05, -0.25)
  g.add(buio)
  // strati della terra, a filo sottile
  for (const r of [11.62, 9.6, 7.4, 5.2, 3.2]) {
    const p: Vector3[] = []
    for (let i = 0; i <= 90; i++) { const a = Math.PI * (1.03 + (0.94 * i) / 90); p.push(new Vector3(r * Math.cos(a), r * Math.sin(a), 0.01)) }
    g.add(spezzata(p, inch(0.28)))
  }
  return g
}

function alberi(posti: Vector3[], tinta: string, h: number, seme: number, giu = false): InstancedMesh {
  const r = caso(seme)
  const q = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), giu ? Math.PI : 0)
  const g = new ConeGeometry(0.34, 1, 6); g.translate(0, 0.5, 0)
  return istanze(g, incisione(tinta), posti.map((p) => { const k = h * (0.7 + r() * 0.7); return { p, q, sv: new Vector3(k, k * 1.25, k) } }))
}

function sparsi(n: number, seme: number, rMin: number, rMax: number, y: number, aMin = 6, aMax = 174): Vector3[] {
  const c = caso(seme)
  return Array.from({ length: n }, () => polare(rMin + c() * (rMax - rMin), y, aMin + c() * (aMax - aMin)))
}

function lucifero(): Group {
  const g = new Group()
  const pelo = incisione('#6d5a4a'), ali = incisione('#4d4038', { forza: 0.8 })
  const pezzo = (geo: BufferGeometry, m: Material, x: number, y: number, z: number, rz = 0) => { const k = new Mesh(geo, m); k.position.set(x, y, z); k.rotation.z = rz; g.add(k) }
  pezzo(new CylinderGeometry(0.27, 0.2, 0.72, 14), pelo, 0, 0.72, 0)
  pezzo(new CylinderGeometry(0.2, 0.24, 0.42, 14), pelo, 0, 0.16, 0)
  pezzo(new CylinderGeometry(0.1, 0.06, 0.95, 10), pelo, -0.12, -0.5, 0, -0.06)
  pezzo(new CylinderGeometry(0.1, 0.06, 0.95, 10), pelo, 0.12, -0.5, 0, 0.06)
  pezzo(new CylinderGeometry(0.07, 0.06, 0.62, 8), pelo, -0.4, 0.86, 0.05, -0.7)
  pezzo(new CylinderGeometry(0.07, 0.06, 0.62, 8), pelo, 0.4, 0.86, 0.05, 0.7)
  // tre facce: vermiglia davanti, giallastra a destra, nera a sinistra (Inf. XXXIV, 38-45)
  const f = new SphereGeometry(0.15, 20, 16).scale(1, 1.3, 1), scuro = new MeshBasicMaterial({ color: '#1d1512' }), brace = new MeshBasicMaterial({ color: '#d98a3a' })
  for (const [col, x, z, gira] of [['#b0463a', 0, 0.09, 0], ['#d8c48c', -0.12, -0.02, -1.05], ['#4a3f38', 0.12, -0.02, 1.05]] as const) {
    const faccia = new Group(); faccia.position.set(x, 1.24, z); faccia.rotation.y = gira
    faccia.add(new Mesh(f, incisione(col, { trama: 'nessuna' })))
    for (const s of [-1, 1]) {
      const occhio = new Mesh(new SphereGeometry(0.03, 12, 8).scale(1.25, 0.55, 0.4), scuro); occhio.position.set(s * 0.058, 0.045, 0.136); occhio.rotation.z = s * 0.42; faccia.add(occhio)
      const luce = new Mesh(new SphereGeometry(0.007, 8, 6), brace); luce.position.set(s * 0.056, 0.043, 0.15); faccia.add(luce)
    }
    // in ogni bocca un peccatore
    const bocca = new Mesh(new SphereGeometry(0.05, 14, 10).scale(1.15, 0.7, 0.5), scuro); bocca.position.set(0, -0.075, 0.125); faccia.add(bocca)
    // «’l capo ha dentro e fuor le gambe mena»
    for (const s of [-1, 1]) { const gamba = new Mesh(new CylinderGeometry(0.011, 0.007, 0.13, 6), incisione('#ead9b4', { trama: 'nessuna' })); gamba.position.set(s * 0.022, -0.13, 0.155); gamba.rotation.z = s * 0.3; faccia.add(gamba) }
    g.add(faccia)
  }
  // sei ali di pipistrello, due sotto ogni faccia
  for (const lato of [-1, 1]) [0, 1, 2].forEach((i) => {
    const s = new Shape()
    s.moveTo(0, 0); s.quadraticCurveTo(0.5, 0.55, 1.15, 0.5); s.quadraticCurveTo(0.95, 0.3, 0.98, 0.08)
    s.quadraticCurveTo(0.72, 0.12, 0.66, -0.12); s.quadraticCurveTo(0.42, 0, 0.3, -0.22); s.quadraticCurveTo(0.16, -0.1, 0, -0.16)
    const m = new Mesh(new ShapeGeometry(s, 10), ali)
    m.position.set(lato * 0.16, 0.98 - i * 0.05, -0.12 - i * 0.07)
    m.scale.set(lato * (0.68 - i * 0.1), 0.68 - i * 0.1, 1)
    m.rotation.z = lato * (0.35 - i * 0.45)
    m.name = `ala${lato * (i + 1)}`
    g.add(m)
  })
  return g
}

/** Un'anima: una veste e una testa, alta 0,14. Con -1 è capovolta, per il Purgatorio visto dallo spazio. */
function animella(verso: 1 | -1): BufferGeometry {
  const g = mergeGeometries([new ConeGeometry(0.03, 0.11, 7).translate(0, 0.055, 0), new SphereGeometry(0.02, 8, 6).translate(0, 0.118, 0)])
  return verso === 1 ? g : g.rotateX(Math.PI)
}

/** Gerione: volto d'uomo giusto, corpo di serpente dipinto, coda biforcuta (Inf. XVII, 1-27). */
function gerione(): Group {
  const g = new Group()
  const curva = new CatmullRomCurve3([[-0.42, 0.1, 0.12], [-0.25, -0.02, 0.1], [0, -0.05, 0.02], [0.28, -0.02, -0.12], [0.55, 0.02, -0.02], [0.62, 0.12, 0.2], [0.42, 0.16, 0.34], [0.3, 0.28, 0.36]].map((v) => new Vector3(...(v as [number, number, number]))))
  const corpo = new TubeGeometry(curva, 60, 0.075, 12), pos = corpo.getAttribute('position')
  // si assottiglia verso la coda
  for (let i = 0; i <= 60; i++) { const c = curva.getPointAt(i / 60), k = 1 - 0.75 * (i / 60) ** 2; for (let j = 0; j <= 12; j++) { const n = i * 13 + j; pos.setXYZ(n, c.x + (pos.getX(n) - c.x) * k, c.y + (pos.getY(n) - c.y) * k, c.z + (pos.getZ(n) - c.z) * k) } }
  corpo.computeVertexNormals()
  g.add(new Mesh(corpo, incisione('#8f8a3f', { forza: 0.5 })))
  const nodi = Array.from({ length: 13 }, (_, i) => { const t = 0.08 + i * 0.06; return { p: curva.getPointAt(t).add(new Vector3(0, 0.055 * (1 - 0.75 * t * t), 0.03)), s: 0.028 * (1 - 0.6 * t) } })
  g.add(istanze(new SphereGeometry(1, 10, 8), incisione('#b0463a', { trama: 'nessuna' }), nodi))
  const volto = new Mesh(new SphereGeometry(0.095, 18, 14).scale(0.9, 1.15, 0.95), incisione('#e2bd93', { trama: 'nessuna' })); volto.position.set(-0.47, 0.17, 0.14); g.add(volto)
  const capelli = new Mesh(new SphereGeometry(0.1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), incisione('#6d5a4a', { trama: 'nessuna' })); capelli.position.set(-0.47, 0.19, 0.12); g.add(capelli)
  const barba = new Mesh(new SphereGeometry(0.07, 16, 12).scale(0.95, 0.8, 0.7), incisione('#6d5a4a', { trama: 'nessuna' })); barba.position.set(-0.47, 0.1, 0.18); g.add(barba)
  for (const s of [-1, 1]) { const o = new Mesh(new SphereGeometry(0.012, 8, 6), new MeshBasicMaterial({ color: '#1d1512' })); o.position.set(-0.47 + s * 0.032, 0.185, 0.226); g.add(o) }
  for (const s of [-1, 1]) {
    const punta = new Mesh(new ConeGeometry(0.022, 0.12, 8), incisione('#5d2a22', { trama: 'nessuna' })); punta.position.set(0.3 + s * 0.035, 0.33, 0.36); punta.rotation.z = -s * 0.5; g.add(punta)
    const zampa = new Mesh(new CylinderGeometry(0.022, 0.014, 0.2, 8), incisione('#6d5a4a')); zampa.position.set(-0.3, -0.1, 0.1 + s * 0.08); zampa.rotation.z = 0.4; g.add(zampa)
  }
  return g
}

function inferno(): { g: Group; anima: (t: number) => void } {
  const g = new Group()
  g.add(faccia())
  // volta e gradini
  const volta: Vector2[] = []
  const a0 = Math.acos(GIRI[0].est / VOLTA)
  for (let i = 0; i <= 24; i++) { const a = Math.PI / 2 - (i / 24) * (Math.PI / 2 - a0); volta.push(new Vector2(Math.max(0.001, VOLTA * Math.cos(a)), VOLTA * Math.sin(a))) }
  g.add(new Mesh(new LatheGeometry(volta, SEG, META, Math.PI), incisione('#a8906a', { forza: 0.75 })))
  const TINTE: Record<string, string> = {
    antinferno: '#c4ad80', acheronte: '#7f9196', limbo: '#a9b184', lussuriosi: '#c0a58d', golosi: '#a99d86', avari: '#c7ab6c', stige: '#7d8461',
    eretici: '#bd8a63', flegetonte: '#a03a30', suicidi: '#8d8a62', sabbione: '#d9b06a',
  }
  const roccia = incisione('#a58a62', { forza: 0.72 })
  let prima: number = GIRI[0].est, quota = Math.sqrt(VOLTA ** 2 - prima ** 2)
  GIRI.forEach((x) => {
    if (Math.abs(quota - x.y) > 0.01) g.add(fascia([prima, quota], [x.est, x.y], roccia))
    g.add(fascia([x.est, x.y], [x.int, x.y], incisione(TINTE[x.id], { forza: 0.42 })), arco(x.int, x.y + 0.004), arco(x.est, x.y + 0.004, false, inch(0.4)))
    prima = x.int; quota = x.y
  })
  g.add(fascia([2.8, 3.06], [2.8, 2.2], roccia))
  for (let i = 0; i < 10; i++) {
    const r = BOLGE.est - passoBolgia * i, f = passoBolgia * 0.62, m = passoBolgia * 0.06, y = yBolgia(r), y1 = yBolgia(r - f)
    const fondo = ['#a99a7c', '#7c6b45', '#b98d5a', '#b3a98d', '#3f342b', '#c2a24d', '#8b8f63', '#d08a3f', '#a4584a', '#9c9277'][i]
    g.add(
      fascia([r, y], [r - m, y - BOLGE.fondo], roccia), fascia([r - m, y - BOLGE.fondo], [r - f, y1 - BOLGE.fondo], incisione(fondo, { forza: 0.35 })),
      fascia([r - f, y1 - BOLGE.fondo], [r - f - m, y1], roccia), fascia([r - f - m, y1], [r - passoBolgia, yBolgia(r - passoBolgia)], incisione('#cdb588', { forza: 0.3 })),
      arco(r, y + 0.003), arco(r - f - m, y1 + 0.003),
    )
  }
  // gli scogli: ponti di roccia a raggiera sulle dieci bolge
  for (const a of [32, 78, 118, 152]) {
    const p: Vector3[] = [], q: Vector3[] = []
    for (let k = 0; k <= 60; k++) {
      const r = BOLGE.est - (k / 60) * (BOLGE.est - BOLGE.int), y = yBolgia(r) + 0.05 * Math.abs(Math.sin((k / 60) * Math.PI * 10))
      p.push(polare(r, y + 0.01, a - 1.6)); q.push(polare(r, y + 0.01, a + 1.6))
    }
    const pos: number[] = []
    for (let k = 0; k < 60; k++) for (const v of [p[k], q[k], p[k + 1], q[k], q[k + 1], p[k + 1]]) pos.push(v.x, v.y, v.z)
    const ponte = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pos, 3)); ponte.computeVertexNormals()
    g.add(new Mesh(ponte, incisione('#dcc79b', { trama: 'nessuna' })), spezzata(p), spezzata(q))
  }
  g.add(fascia([BOLGE.int, BOLGE.yInt], [POZZO.r, BOLGE.yInt], incisione('#cdb588')), fascia([POZZO.r, BOLGE.yInt], [POZZO.r, POZZO.yGhiaccio], roccia))
  // Cocito: quattro zone di ghiaccio
  ;[[1.25, 0.9, '#b9ccd0'], [0.9, 0.68, '#a9c0c7'], [0.68, 0.48, '#9ab4be'], [0.48, 0, '#8aa8b4']].forEach(([e, i, c]) =>
    g.add(fascia([e as number, POZZO.yGhiaccio], [Math.max(0.001, i as number), POZZO.yGhiaccio], incisione(c as string, { forza: 0.25, luce: 0.3 })), arco(e as number, POZZO.yGhiaccio + 0.003)))
  const l = lucifero(); g.add(l)
  const mostro = gerione(); mostro.position.copy(polare(2.35, 2.66, 72)); mostro.scale.setScalar(0.8); g.add(mostro)

  // --- segni dei luoghi
  const albero = sparsi(70, 7, 4.6, 8, 0, 120, 178).map((p) => { p.y = Math.sqrt(R * R - p.x * p.x - p.z * p.z) - 0.03; return p })
  g.add(alberi(albero, '#5f6d49', 0.62, 11))
  const colle = new Mesh(new ConeGeometry(1.1, 1.5, 24), incisione('#cbb27a')); colle.position.set(-2.6, 12.1, -1.4); g.add(colle)
  // Gerusalemme, al colmo dell'emisfero
  const mura = new Mesh(new CylinderGeometry(0.62, 0.62, 0.42, 8), incisione('#d9c08c')); mura.position.set(0, 12.12, -0.75)
  const cupola = new Mesh(new SphereGeometry(0.34, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), incisione('#b08a3a')); cupola.position.set(0, 12.33, -0.75)
  g.add(mura, cupola)
  // porta dell'Inferno: due stipiti e un architrave
  const pietra = incisione('#8d7a5c'), porta = new Group()
  for (const x of [-0.17, 0.17]) { const s = new Mesh(new CylinderGeometry(0.05, 0.06, 0.62, 6), pietra); s.position.set(x, 0.31, 0); porta.add(s) }
  const ar = new Mesh(new CylinderGeometry(0.06, 0.06, 0.5, 6), pietra); ar.rotation.z = Math.PI / 2; ar.position.y = 0.65; porta.add(ar)
  porta.position.copy(polare(8.35, 7.2, 172)); g.add(porta)
  // nobile castello del Limbo, con sette cerchie
  for (let i = 0; i < 4; i++) g.add(spezzata(Array.from({ length: 33 }, (_, k) => { const a = (k / 32) * Math.PI * 2; const c = polare(7.05, 6.47, 118); return new Vector3(c.x + Math.cos(a) * (0.27 - i * 0.05), c.y + 0.02 * i, c.z + Math.sin(a) * (0.27 - i * 0.05)) })))
  const cast = polare(7.05, 6.47, 118)
  g.add(istanze(new CylinderGeometry(0.05, 0.06, 0.4, 6).translate(0, 0.2, 0), incisione('#d7c497'), [[0, 0], [-0.13, 0.08], [0.13, 0.08], [0, -0.14]].map(([x, z]) => ({ p: new Vector3(cast.x + x, cast.y, cast.z + z) }))))
  // mura e torri di Dite
  const varco = 5, muro = incisione('#8a4a38'), a1 = PORTA_DITE - varco, a2 = 180 - PORTA_DITE - varco
  for (const [da, largo] of [[0, a1], [PORTA_DITE + varco, a2]]) {
    const inizio = META + (da * Math.PI) / 180
    g.add(new Mesh(new LatheGeometry([new Vector2(4.37, 4.48), new Vector2(4.37, 3.75)], 48, inizio, (largo * Math.PI) / 180), muro))
    g.add(spezzata(Array.from({ length: 49 }, (_, k) => polare(4.37, 4.485, da + (largo * k) / 48))))
  }
  g.add(fascia([4.37, 4.15], [4.37, 3.75], muro))
  const torri = [PORTA_DITE - varco, PORTA_DITE + varco, ...Array.from({ length: 13 }, (_, i) => 6 + i * 14)].filter((a) => a <= a1 || a >= PORTA_DITE + varco)
  g.add(istanze(new CylinderGeometry(0.075, 0.09, 0.82, 10).translate(0, 0.41, 0), incisione('#7a3c2e'), torri.map((a) => ({ p: polare(4.37, 3.9, a) }))))
  g.add(istanze(new ConeGeometry(0.11, 0.2, 10).translate(0, 0.92, 0), incisione('#5d2a22'), torri.map((a) => ({ p: polare(4.37, 3.9, a) }))))
  // arche degli eretici
  const arche = sparsi(38, 23, 3.95, 4.27, 3.75)
  g.add(istanze(new CylinderGeometry(0.05, 0.05, 0.16, 4).rotateX(Math.PI / 2).translate(0, 0.03, 0), incisione('#b9a37b'), arche.map((p) => ({ p }))))
  // selva dei suicidi
  g.add(alberi(sparsi(80, 31, 3.18, 3.47, 3.13), '#5d5a3e', 0.17, 37))
  // giganti attorno al pozzo
  const giganti = [22, 48, 74, 100, 126, 152].map((a) => polare(POZZO.r + 0.02, 1.38, a))
  g.add(istanze(new CylinderGeometry(0.075, 0.1, 0.62, 8).translate(0, 0.31, 0), incisione('#8f7f68'), giganti.map((p) => ({ p }))))
  g.add(istanze(new SphereGeometry(0.075, 10, 8).translate(0, 0.7, 0), incisione('#a08c70'), giganti.map((p) => ({ p }))))
  // anime: piccole sagome, non personaggi
  const sagoma = animella(1)
  const carne = incisione('#ead9b4', { trama: 'nessuna' })
  const folla = [
    ...sparsi(60, 41, 8, 8.5, 7.2, 100, 165), ...sparsi(26, 43, 7.95, 8.1, 7.2, 146, 168), ...sparsi(46, 47, 6.8, 7.3, 6.45, 20, 170), ...sparsi(50, 53, 5.55, 5.95, 5.25),
    ...sparsi(60, 59, 5, 5.35, 4.65), ...sparsi(40, 61, 4.42, 4.82, 4.12), ...sparsi(36, 67, 3.54, 3.82, 3.14), ...sparsi(44, 71, 2.86, 3.1, 3.06),
  ]
  g.add(istanze(sagoma, carne, folla.map((p) => ({ p }))))
  const piccole: { p: Vector3; s: number }[] = []
  for (let i = 0; i < 10; i++) { const r = BOLGE.est - passoBolgia * (i + 0.32); sparsi(26 - i, 80 + i, r - 0.025, r + 0.025, yBolgia(r) - BOLGE.fondo + 0.02).forEach((p) => piccole.push({ p, s: 0.6 })) }
  sparsi(40, 97, 0.5, 1.18, POZZO.yGhiaccio - 0.03).forEach((p) => piccole.push({ p, s: 0.5 }))
  g.add(istanze(sagoma, carne, piccole))

  // --- movimento: bufera dei lussuriosi, falde di fuoco, fiamme, ali
  const c = caso(101)
  const vento = Array.from({ length: 90 }, () => ({ r: 6.12 + c() * 0.5, y: 5.95 + c() * 0.42, f: c() * 360, v: 9 + c() * 8 }))
  const bufera = istanze(new ConeGeometry(0.035, 0.18, 5), carne, vento.map(() => ({ p: new Vector3() })))
  g.add(bufera)
  const falde = Array.from({ length: 70 }, () => ({ r: 2.85 + c() * 0.27, a: c() * 180, y: c(), v: 0.14 + c() * 0.1 }))
  const fuoco = new Points(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(new Array(falde.length * 3).fill(0), 3)), new PointsMaterial({ color: '#c0431f', size: 0.05 }))
  fuoco.frustumCulled = false; g.add(fuoco)
  const fiamme = [...arche.slice(0, 26).map((p) => ({ p, s: 0.16 })), ...sparsi(34, 103, BOLGE.est - passoBolgia * 7.4, BOLGE.est - passoBolgia * 7.25, yBolgia(BOLGE.est - passoBolgia * 7.3) - BOLGE.fondo).map((p) => ({ p, s: 0.09 }))]
  const lingue = istanze(new ConeGeometry(0.3, 1, 5).translate(0, 0.5, 0), incisione('#cf5a26', { trama: 'nessuna', luce: 0.6 }), fiamme)
  g.add(lingue)

  const k = new Matrix4(), q = new Quaternion(), su = new Vector3(0, 1, 0), dir = new Vector3(), sv = new Vector3()
  const pos = fuoco.geometry.getAttribute('position') as Float32BufferAttribute
  const anima = (t: number) => {
    vento.forEach((x, i) => {
      const a = (x.f - t * x.v) % 180, g1 = a < 0 ? a + 180 : a
      const p = polare(x.r, x.y + Math.sin(t * 1.3 + i) * 0.05, g1)
      dir.set(Math.sin((g1 * Math.PI) / 180), 0.15, Math.cos((g1 * Math.PI) / 180)).normalize()
      bufera.setMatrixAt(i, k.compose(p, q.setFromUnitVectors(su, dir), sv.set(1, 1, 1)))
    })
    bufera.instanceMatrix.needsUpdate = true
    falde.forEach((x, i) => { const p = polare(x.r, 3.08 + (1 - ((x.y + t * x.v) % 1)) * 0.7, x.a); pos.setXYZ(i, p.x, p.y, p.z) })
    pos.needsUpdate = true
    fiamme.forEach((x, i) => { const h = x.s * (0.8 + 0.35 * Math.sin(t * 5 + i * 1.7)); lingue.setMatrixAt(i, k.compose(x.p, q.identity(), sv.set(x.s * 0.62, h, x.s * 0.62))) })
    lingue.instanceMatrix.needsUpdate = true
    mostro.position.y = 2.66 + Math.sin(t * 0.9) * 0.02
    l.children.forEach((m) => { if (m.name.startsWith('ala')) m.rotation.x = Math.sin(t * 1.6) * 0.16 })
  }
  return { g, anima }
}

// ---------------------------------------------------------------- Terra e Purgatorio

function terra(): Group {
  const g = new Group()
  const meta = (t0: number, t1: number, tinta: string) => g.add(new Mesh(new SphereGeometry(R, 96, 32, Math.PI, Math.PI, t0, t1), incisione(tinta, { forza: 0.4 })))
  meta(0, Math.PI / 2, '#b9ad78'); meta(Math.PI / 2, Math.PI / 2, '#8fa6a3')
  // mare attorno all'isola: calotta intera, anche davanti alla sezione
  const t = 0.42
  g.add(new Mesh(new SphereGeometry(R + 0.01, 72, 12, 0, Math.PI * 2, Math.PI - t, t), incisione('#8fa6a3', { forza: 0.5 })))
  const tappo = new Mesh(new CircleGeometry(R * Math.sin(t), 72), incisione('#7d9491', { forza: 0.3 }))
  tappo.rotation.x = -Math.PI / 2; tappo.position.y = -R * Math.cos(t)
  g.add(tappo, arco(R * Math.sin(t), -R * Math.cos(t), true))
  return g
}

function purgatorio(): { g: Group; anima: (t: number) => void } {
  const g = new Group()
  const y = (h: number) => -R - h
  const F = (r1: number, h1: number, r2: number, h2: number, tinta: string, forza = 0.5) => g.add(fascia([r1, y(h1)], [r2, y(h2)], incisione(tinta, { forza }), true))
  const O = (r: number, h: number) => g.add(arco(r, y(h) - 0.004, true))
  F(3.75, -0.62, 3.0, 0.12, '#d8c391', 0.35); O(3.75, -0.62)
  F(3.0, 0.12, 2.5, 1.02, '#a9a676', 0.75); F(2.5, 1.02, 2.28, 1.02, '#c9c08c', 0.3); O(2.5, 1.02)
  F(2.28, 1.02, 2.16, 1.72, '#a9a676', 0.75); F(2.16, 1.72, 1.98, 1.72, '#93b07c', 0.3); O(2.16, 1.72)
  F(1.98, 1.72, CORNICE.r0, CORNICE.h0, '#b7a578', 0.8)
  for (let i = 0; i < 7; i++) {
    const c = cornice(i), n = i < 6 ? cornice(i + 1) : { r: EDEN.r, h: EDEN.h }
    F(c.r, c.h, c.r - CORNICE.larga, c.h, '#dfcfa3', 0.25); O(c.r, c.h)
    F(c.r - CORNICE.larga, c.h, n.r, n.h, i === 6 ? '#c98d5c' : '#b3a67c', 0.72)
  }
  F(EDEN.r, EDEN.h, 0.001, EDEN.h, '#8fb077', 0.3); O(EDEN.r, EDEN.h)
  // porta con i tre gradini: marmo, pietra scura, porfido (Purg. IX, 94-102)
  ;['#efe9d8', '#4a4048', '#a03a30'].forEach((c, i) => { const m = new Mesh(new CylinderGeometry(0.2 - i * 0.035, 0.2 - i * 0.035, 0.05, 16), incisione(c)); m.position.set(0, y(1.745 + i * 0.05), 2.02 - i * 0.02); g.add(m) })
  const arcoPorta = new Mesh(new TorusGeometry(0.14, 0.03, 8, 20, Math.PI), incisione('#d9b75a')); arcoPorta.rotation.z = Math.PI; arcoPorta.position.set(0, y(1.95), 1.99); g.add(arcoPorta)
  // foresta dell'Eden e i due fiumi
  const c = caso(211), bosco: Vector3[] = []
  while (bosco.length < 34) { const r = 0.42 + c() * 0.3, a = c() * 360; if (a > 215 && a < 325) continue; bosco.push(polare(r, y(EDEN.h), a)) }
  g.add(alberi(bosco, '#4f7d56', 0.24, 213, true))
  for (const s of [-1, 1]) g.add(spezzata(Array.from({ length: 14 }, (_, k) => new Vector3(s * (0.05 + k * 0.035), y(EDEN.h) - 0.012, 0.05 + k * 0.045 + Math.sin(k) * 0.02)), new LineBasicMaterial({ color: s < 0 ? '#3f6d86' : '#5b8fa0' })))
  // anime sulla spiaggia e sulle cornici
  const sagoma = animella(-1), posti: Vector3[] = []
  for (let k = 0; k < 40; k++) { const r = 3.08 + c() * 0.4; posti.push(polare(r, y(0.12 - ((r - 3) / 0.75) * 0.74), c() * 360)) }
  for (let k = 0; k < 46; k++) posti.push(polare(2.33 + c() * 0.12, y(1.03), c() * 360))
  for (let i = 0; i < 7; i++) for (let k = 0; k < 22; k++) posti.push(polare(cornice(i).r - 0.03 - c() * 0.07, y(cornice(i).h), c() * 360))
  g.add(istanze(sagoma, incisione('#f3e8cb', { trama: 'nessuna' }), posti.map((p) => ({ p, s: 0.8 }))))
  // muro di fuoco dell'ultima cornice
  const s7 = cornice(6), fiamme = Array.from({ length: 64 }, (_, k) => polare(s7.r - 0.03, y(s7.h), (k / 64) * 360))
  const muro = istanze(new ConeGeometry(0.3, 1, 5).rotateX(Math.PI).translate(0, -0.5, 0), incisione('#d2622a', { trama: 'nessuna', luce: 0.6 }), fiamme.map((p) => ({ p })))
  g.add(muro)
  const k = new Matrix4(), q = new Quaternion(), sv = new Vector3()
  return { g, anima: (t) => { fiamme.forEach((p, i) => muro.setMatrixAt(i, k.compose(p, q, sv.set(0.12, 0.2 + 0.07 * Math.sin(t * 4 + i * 2.1), 0.12)))); muro.instanceMatrix.needsUpdate = true } }
}

// ---------------------------------------------------------------- Paradiso

function cerchio(r: number, mat: LineBasicMaterial): LineLoop {
  const p: Vector3[] = []
  for (let i = 0; i < 360; i++) p.push(celeste(r, i))
  return new LineLoop(new BufferGeometry().setFromPoints(p), mat)
}

function paradiso(): { g: Group; anima: (t: number) => void } {
  const g = new Group()
  g.add(cerchio(FUOCO, new LineBasicMaterial({ color: '#b5532a', transparent: true, opacity: 0.7 })))
  const TINTE: Record<string, string> = { luna: '#d9d6c6', mercurio: '#b9b3a4', venere: '#e3cf98', sole: '#dba637', marte: '#b8563c', giove: '#d9c8a0', saturno: '#c2a566' }
  CIELI.forEach((x) => {
    g.add(cerchio(x.raggio, inch(0.42)), cerchio(x.raggio + 0.14, inch(0.18)))
    if (!x.corpo) return
    const m = new Mesh(new SphereGeometry(x.corpo, 40, 28), incisione(TINTE[x.id], x.id === 'sole' ? { luce: 0.7, forza: 0.3 } : { forza: 0.7 }))
    m.position.copy(celeste(x.raggio, x.scarto)); g.add(m)
  })
  // raggi del Sole e le due corone dei sapienti
  const sole = celeste(27.4, 5), raggi: Vector3[] = []
  for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2, l = i % 2 ? 1.5 : 1.95; raggi.push(new Vector3(sole.x + Math.cos(a) * 1.12, sole.y + Math.sin(a) * 1.12, 0), new Vector3(sole.x + Math.cos(a) * l, sole.y + Math.sin(a) * l, 0)) }
  g.add(new LineSegments(new BufferGeometry().setFromPoints(raggi), new LineBasicMaterial({ color: '#a8761f' })))
  const oro = incisione('#e8c258', { trama: 'nessuna', luce: 0.7 }), luce = new OctahedronGeometry(0.09)
  const corone = new Group(); corone.position.copy(sole)
  for (const [n, r] of [[12, 2.3], [12, 2.75]]) corone.add(istanze(luce, oro, Array.from({ length: n }, (_, i) => ({ p: new Vector3(Math.cos((i / n) * Math.PI * 2) * r, Math.sin((i / n) * Math.PI * 2) * r, 0) }))))
  g.add(corone)
  // croce di Marte
  const marte = celeste(30, -4.5), croce: { p: Vector3 }[] = []
  for (let i = -6; i <= 6; i++) { croce.push({ p: new Vector3(marte.x, marte.y + i * 0.26, 0.7) }); if (i) croce.push({ p: new Vector3(marte.x + i * 0.26, marte.y, 0.7) }) }
  g.add(istanze(luce, incisione('#f1dfb0', { trama: 'nessuna', luce: 0.8 }), croce.map((x) => ({ ...x, s: 0.75 }))))
  // Giove: le luci dei giusti, disposte a emme (Par. XVIII, 94-98). Il gruppo è capovolto con la mappa, quindi anche la figura.
  const giove = celeste(32.6, 4.2), emme = [[-1.5, -1], [-1.5, 1], [0, -0.35], [1.5, 1], [1.5, -1]], punti: { p: Vector3; s: number }[] = []
  for (let i = 0; i < 4; i++) for (let k = 0; k < 7; k++) { const f = k / 7; punti.push({ p: new Vector3(giove.x - (emme[i][0] + (emme[i + 1][0] - emme[i][0]) * f), giove.y - 2.05 - (emme[i][1] + (emme[i + 1][1] - emme[i][1]) * f) * 0.7, 0.2), s: 0.65 }) }
  g.add(istanze(luce, oro, punti))
  // Saturno: anello e scala d'oro
  const sat = celeste(35.2, -3.8), anello = new Mesh(new RingGeometry(0.95, 1.3, 48), incisione('#a98a4c', { trama: 'nessuna' })); anello.position.copy(sat); anello.rotation.set(1.15, 0.25, 0); g.add(anello)
  const scala: Vector3[] = []
  for (const x of [-0.28, 0.28]) scala.push(new Vector3(sat.x + x, sat.y - 0.9, 0.3), new Vector3(sat.x + x * 0.6, sat.y - 3.1, 0.3))
  for (let i = 1; i < 12; i++) { const f = i / 12, w = 0.28 - 0.112 * f; scala.push(new Vector3(sat.x - w, sat.y - 0.9 - 2.2 * f, 0.3), new Vector3(sat.x + w, sat.y - 0.9 - 2.2 * f, 0.3)) }
  g.add(new LineSegments(new BufferGeometry().setFromPoints(scala), new LineBasicMaterial({ color: '#a8761f' })))
  // stelle fisse
  const c = caso(307)
  g.add(istanze(luce, incisione('#8a6a24', { trama: 'nessuna' }), Array.from({ length: 420 }, () => ({ p: celeste(38.2 + (c() - 0.5) * 2, c() * 360, (c() - 0.5) * 1.5), s: 0.35 + c() * 0.9 }))))
  // i Gemelli, costellazione di Dante
  const gem = celeste(38.2, 2.5), G = [[-0.9, 1.5], [-0.8, 0.6], [-0.95, -0.4], [-1.3, -1.3], [0.5, 1.6], [0.55, 0.6], [0.7, -0.4], [1, -1.2]].map(([x, y]) => new Vector3(gem.x - x, gem.y - y, 0.3))
  g.add(istanze(luce, incisione('#33271b', { trama: 'nessuna' }), G.map((p) => ({ p, s: 1.25 }))))
  g.add(new LineSegments(new BufferGeometry().setFromPoints([0, 1, 1, 2, 2, 3, 4, 5, 5, 6, 6, 7, 1, 5].map((i) => G[i])), inch(0.6)))
  // Primo Mobile: il punto e i nove cerchi angelici
  const pm = celeste(41.6, 0), cori = new Group(); cori.position.copy(pm)
  const punto = new Mesh(new SphereGeometry(0.09, 16, 12), new MeshBasicMaterial({ color: '#fffdf2' })); cori.add(punto)
  const anelli: Group[] = []
  for (let i = 0; i < 9; i++) {
    const r = 0.42 + i * 0.24, n = 10 + i * 4, a = new Group()
    a.add(new LineLoop(new BufferGeometry().setFromPoints(Array.from({ length: 96 }, (_, k) => new Vector3(Math.cos((k / 96) * 6.2832) * r, Math.sin((k / 96) * 6.2832) * r, 0))), new LineBasicMaterial({ color: '#a8761f', transparent: true, opacity: 0.9 - i * 0.07 })))
    a.add(istanze(luce, oro, Array.from({ length: n }, (_, k) => ({ p: new Vector3(Math.cos((k / n) * 6.2832) * r, Math.sin((k / n) * 6.2832) * r, 0.02), s: 0.5 }))))
    anelli.push(a); cori.add(a)
  }
  g.add(cori)
  // Empireo: la candida rosa
  const rosa = new Group(); rosa.position.copy(celeste(ROSA, 0)); rosa.rotation.x = 0.28
  const petalo = new Shape(); petalo.moveTo(0, 0); petalo.bezierCurveTo(-0.62, 0.35, -0.55, 1.05, 0, 1.12); petalo.bezierCurveTo(0.55, 1.05, 0.62, 0.35, 0, 0)
  const pg = new ShapeGeometry(petalo, 14), asseZ = new Vector3(0, 0, 1), asseX = new Vector3(1, 0, 0)
  for (let i = 6; i >= 0; i--) {
    const n = 7 + i * 3, r = 0.28 + i * 0.4, tinta = new Color('#fbf5e4').lerp(new Color('#e7c9b0'), 1 - i / 6)
    const posti = Array.from({ length: n }, (_, k) => {
      const a = (k / n) * Math.PI * 2 + i * 0.37
      return { p: new Vector3(-Math.sin(a) * r, Math.cos(a) * r, -i * 0.13), s: 0.72 + i * 0.09, q: new Quaternion().setFromAxisAngle(asseZ, a).multiply(new Quaternion().setFromAxisAngle(asseX, 0.75 - i * 0.07)) }
    })
    rosa.add(istanze(pg, incisione('#' + tinta.getHexString(), { trama: 'contorno', forza: 0.32 }), posti))
    const orlo = petalo.getPoints(14)
    const seg: Vector3[] = []
    posti.forEach((x) => orlo.slice(0, -1).forEach((v, j) => { for (const w of [v, orlo[j + 1]]) seg.push(new Vector3(w.x, w.y, 0.006).multiplyScalar(x.s).applyQuaternion(x.q).add(x.p)) }))
    rosa.add(new LineSegments(new BufferGeometry().setFromPoints(seg), inch(0.5)))
  }
  const cuore = new Mesh(new SphereGeometry(0.34, 24, 16), oro); cuore.position.z = 0.12; rosa.add(cuore)
  const api = Array.from({ length: 60 }, () => ({ a: c() * 6.28, r: 0.6 + c() * 2.8, z: 0.5 + c() * 1.4, v: 0.1 + c() * 0.2 }))
  const angeli = istanze(luce, oro, api.map(() => ({ p: new Vector3() }))); rosa.add(angeli)
  g.add(rosa)
  // la visione: tre giri di tre colori e d'una contenenza (Par. XXXIII, 115-117)
  const vis = new Group(); vis.position.copy(celeste(VISIONE, 0))
  const giri = ['#8e2a2a', '#4f7d56', '#b98a2b'].map((col, i) => { const m = new Mesh(new TorusGeometry(1.5, 0.05, 12, 120), incisione(col, { trama: 'nessuna', luce: 0.5 })); m.rotation.set(0.5 * Math.cos(i * 2.09), 0.5 * Math.sin(i * 2.09), 0); vis.add(m); return m })
  const fulgore: Vector3[] = []
  for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2, l = 2.5 + (i % 3) * 0.55; fulgore.push(new Vector3(Math.cos(a) * 1.95, Math.sin(a) * 1.95, -0.4), new Vector3(Math.cos(a) * l, Math.sin(a) * l, -0.4)) }
  vis.add(new LineSegments(new BufferGeometry().setFromPoints(fulgore), new LineBasicMaterial({ color: '#a8761f', transparent: true, opacity: 0.8 })))
  g.add(vis)
  const k = new Matrix4(), q = new Quaternion(), p = new Vector3(), sv = new Vector3(0.7, 0.7, 0.7)
  return {
    g,
    anima: (t) => {
      corone.rotation.z = t * 0.12
      anelli.forEach((a, i) => { a.rotation.z = t * (0.9 - i * 0.09) })
      api.forEach((x, i) => { const a = x.a + t * x.v; angeli.setMatrixAt(i, k.compose(p.set(Math.cos(a) * x.r, Math.sin(a) * x.r, x.z + Math.sin(t + i) * 0.2), q, sv)) })
      angeli.instanceMatrix.needsUpdate = true
      giri.forEach((m, i) => { m.rotation.z = t * 0.25 * (i % 2 ? -1 : 1); m.rotation.x = 0.5 * Math.cos(i * 2.09 + t * 0.2); m.rotation.y = 0.5 * Math.sin(i * 2.09 + t * 0.2) })
    },
  }
}

export function creaMondo(): Mondo {
  const radice = new Group(), inf = inferno(), pur = purgatorio(), par = paradiso()
  radice.add(terra(), inf.g, pur.g, par.g)
  return { radice, cieli: par.g, anima: (t) => { inf.anima(t); pur.anima(t); par.anima(t) } }
}
