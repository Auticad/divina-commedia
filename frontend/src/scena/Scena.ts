import { type Group, MathUtils, MOUSE, PerspectiveCamera, Scene, SRGBColorSpace, TOUCH, Vector3, WebGLRenderer } from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { Line2 } from 'three/examples/jsm/lines/Line2.js'
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'
import { TAPPE } from '../contenuti/indice'
import type { Battuta, Voce } from '../contenuti/tipi'
import { creaFigure } from './figure'
import { creaMondo, type Mondo } from './mondo'
import { CENTRO, indiceSosta, R, SOSTE, suTraccia, TRACCIA } from './percorso'

/** Etichette della veduta d'insieme: poche, leggibili, ciascuna porta a una tappa. */
const INSIEME: Record<string, { testo: string; lato: -1 | 1 }> = {
  selva: { testo: 'Selva oscura', lato: -1 }, limbo: { testo: 'Limbo', lato: -1 }, dite: { testo: 'Città di Dite', lato: 1 }, 'bolgia-1': { testo: 'Malebolge', lato: -1 },
  giudecca: { testo: 'Lucifero', lato: 1 }, burella: { testo: 'Natural burella', lato: 1 }, spiaggia: { testo: 'Purgatorio', lato: -1 }, eden: { testo: 'Paradiso terrestre', lato: 1 },
  luna: { testo: 'I nove cieli', lato: -1 },
}

interface Etichetta { i: number; el: HTMLSpanElement; insieme: { testo: string; lato: -1 | 1 } | null; filo: SVGLineElement | null }
interface Vista { bersaglio: Vector3; d: number; polare: number; azimut: number; giro: number }
interface Viaggio { da: Vista; a: Vista; s0: number; s1: number; segue: boolean; t: number; durata: number; colmo: number; /** ritocco della vista: i nomi restano visibili */ breve?: boolean }
export type Gesto = 'sposta' | 'ruota'

const morbido = (t: number) => t * t * (3 - 2 * t)
const Z = new Vector3(0, 0, 1)
const RIPOSO: Omit<Vista, 'giro'> = { bersaglio: new Vector3(0, -2.9, 0), d: 54, polare: MathUtils.degToRad(75), azimut: 0 }

export class Scena {
  private renderer: WebGLRenderer
  private camera = new PerspectiveCamera(35, 1, 0.05, 400)
  private scene = new Scene()
  private mondo: Mondo = creaMondo()
  private comandi: OrbitControls
  private figure: Record<Voce, Group> = creaFigure()
  private fatta: Line2
  private tutta: Line2
  private etichette: Etichetta[]
  private corrente: number | null = null
  private tema: Set<number> | null = null
  private s = 0
  private giro = 0
  private viaggio: Viaggio | null = null
  private ultimo = 0
  private tempo = 0
  private rAF = 0
  private sporca = true
  private fattore = 1
  private osserva: ResizeObserver
  private quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  private tmp = new Vector3()
  private fumetto: HTMLDivElement
  private battuta: Battuta | null = null
  /** Zone cliccabili dell'ultimo fotogramma: la mappa riceve tutti i gesti, i nomi sono solo disegnati. */
  private zone: { i: number; r: [number, number, number, number] }[] = []

  constructor(private casa: HTMLElement, private scelta: (i: number) => void) {
    this.renderer = new WebGLRenderer({ antialias: true, alpha: true })
    this.renderer.outputColorSpace = SRGBColorSpace
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
    const c = this.renderer.domElement
    c.setAttribute('role', 'img')
    c.setAttribute('aria-label', 'Spaccato del mondo di Dante: Inferno sotto Gerusalemme, monte del Purgatorio agli antipodi, cieli intorno')
    casa.append(c)
    this.scene.add(this.mondo.radice)
    const linea = (color: string, linewidth: number, dashed: boolean) => {
      const g = new LineGeometry().setPositions(TRACCIA.flatMap((p) => [p.x, p.y, p.z]))
      const l = new Line2(g, new LineMaterial({ color, linewidth, dashed, dashSize: 0.12, gapSize: 0.1, transparent: true, opacity: dashed ? 0.75 : 1 }))
      l.computeLineDistances(); l.frustumCulled = false; l.position.z = 0.004
      this.mondo.radice.add(l)
      return l
    }
    this.tutta = linea('#5a4632', 1.4, true)
    this.fatta = linea('#a3282a', 3, false)
    this.scene.add(...Object.values(this.figure))

    const livello = document.createElement('div')
    livello.className = 'etichette'; livello.setAttribute('aria-hidden', 'true')
    casa.append(livello)
    const NS = 'http://www.w3.org/2000/svg'
    const fili = document.createElementNS(NS, 'svg')
    livello.append(fili)
    this.etichette = SOSTE.map((x, i) => {
      const filo = INSIEME[x.id] ? fili.appendChild(document.createElementNS(NS, 'line')) : null
      const el = document.createElement('span')
      el.className = 'etichetta'; el.textContent = TAPPE[i].luogo
      livello.append(el)
      return { i, el, insieme: INSIEME[x.id] ?? null, filo }
    })

    this.fumetto = document.createElement('div')
    this.fumetto.className = 'fumetto'
    livello.append(this.fumetto)

    this.comandi = new OrbitControls(this.camera, c)
    Object.assign(this.comandi, { zoomToCursor: true, screenSpacePanning: true, enableDamping: !this.quieto, minAzimuthAngle: -1.15, maxAzimuthAngle: 1.15, minPolarAngle: 0.35, maxPolarAngle: 1.85, rotateSpeed: 0.6, zoomSpeed: 0.8 })
    this.gesto('sposta')
    this.ascoltaTocchi(c)
    this.comandi.addEventListener('change', () => { this.sporca = true })
    this.osserva = new ResizeObserver(() => this.misura())
    this.osserva.observe(casa)
    this.misura()
    this.metti(this.vista(null))
    this.ultimo = performance.now()
    this.ciclo(this.ultimo)
  }

  /** null = veduta d'insieme. */
  vai(i: number | null, subito = false) {
    if (i === this.corrente && !subito) return
    const prima = this.corrente
    this.corrente = i
    const a = this.vista(i)
    const s1 = i === null ? this.s : indiceSosta[i]
    const vicino = i !== null && prima !== null && Math.abs(i - prima) === 1
    if (subito || this.quieto) {
      this.s = s1; this.viaggio = null; this.metti(a)
    } else {
      const da = this.adesso()
      const lungo = da.bersaglio.distanceTo(a.bersaglio)
      let strada = 0
      if (vicino) for (let k = Math.min(this.s | 0, s1); k < Math.max(this.s, s1); k++) strada += TRACCIA[k].distanceTo(TRACCIA[Math.min(k + 1, TRACCIA.length - 1)])
      this.viaggio = { da, a, s0: this.s, s1, segue: vicino, t: 0, durata: vicino ? MathUtils.clamp(1.1 + strada * 0.32, 1.4, 5.5) : MathUtils.clamp(1.2 + lungo * 0.05, 1.4, 3.2), colmo: vicino ? 0 : lungo * 0.35 }
      this.comandi.enabled = false
    }
    this.sporca = true
  }

  /** Un percorso tematico: le sue tappe hanno sempre il nome, le altre restano punti. */
  percorso(tappe: number[] | null) {
    this.tema = tappe ? new Set(tappe) : null
    this.sporca = true
  }

  private adesso(): Vista {
    const o = this.camera.position.clone().sub(this.comandi.target)
    return { bersaglio: this.comandi.target.clone().applyAxisAngle(Z, -this.giro), d: o.length(), polare: Math.acos(MathUtils.clamp(o.y / o.length(), -1, 1)), azimut: Math.atan2(o.x, o.z), giro: this.giro }
  }

  private ritocca(a: Vista, durata: number) {
    if (this.viaggio && !this.viaggio.breve) return
    if (this.quieto) this.metti(a)
    else {
      this.viaggio = { da: this.adesso(), a, s0: this.s, s1: this.s, segue: false, t: 0, durata, colmo: 0, breve: true }
      this.comandi.enabled = false
    }
    this.sporca = true
  }

  /** Che cosa fa il trascinamento con il tasto sinistro o con un dito. L'altro gesto resta sul tasto destro e su due dita. */
  gesto(g: Gesto) {
    const sposta = g === 'sposta'
    this.comandi.mouseButtons = { LEFT: sposta ? MOUSE.PAN : MOUSE.ROTATE, MIDDLE: MOUSE.DOLLY, RIGHT: sposta ? MOUSE.ROTATE : MOUSE.PAN }
    this.comandi.touches = { ONE: sposta ? TOUCH.PAN : TOUCH.ROTATE, TWO: sposta ? TOUCH.DOLLY_ROTATE : TOUCH.DOLLY_PAN }
  }

  /** Maggiore di 1 avvicina, minore allontana. */
  ingrandisci(k: number) {
    const a = this.adesso()
    a.d = MathUtils.clamp(a.d / k, this.comandi.minDistance, this.comandi.maxDistance)
    this.ritocca(a, 0.35)
  }

  /** Riporta la vista sulla tappa corrente, o sull'insieme. */
  centra() { this.ritocca(this.vista(this.corrente), 0.7) }

  /** Mostra una battuta sopra chi la dice; null la toglie. */
  parla(b: Battuta | null) {
    this.battuta = b
    this.fumetto.replaceChildren()
    if (b) {
      const nome = document.createElement('strong'), testo = document.createElement('span')
      nome.textContent = b.voce; testo.textContent = b.testo
      this.fumetto.append(nome, testo)
      this.fumetto.dataset.voce = b.voce
    }
    this.sporca = true
  }

  /**
   * Un clic è una pressione senza trascinamento: così si può spostare la mappa partendo anche da un nome.
   * Vale il nome che sta sotto al momento della pressione, perché la mappa può scivolare ancora un istante.
   */
  private ascoltaTocchi(c: HTMLCanvasElement) {
    let giu: { id: number; x: number; y: number; i: number | null } | null = null
    const punto = (e: PointerEvent) => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] as const }
    const sotto = (e: PointerEvent, margine: number) => {
      const [x, y] = punto(e)
      let scelta: number | null = null, minima = Infinity
      for (const { i, r } of this.zone) {
        if (x < r[0] - margine || x > r[2] + margine || y < r[1] - margine || y > r[3] + margine) continue
        const d = Math.hypot(x - (r[0] + r[2]) / 2, y - (r[1] + r[3]) / 2)
        if (d < minima) { minima = d; scelta = i }
      }
      return scelta
    }
    c.addEventListener('pointerdown', (e) => { giu = !e.isPrimary || e.button !== 0 ? null : { id: e.pointerId, x: e.clientX, y: e.clientY, i: sotto(e, e.pointerType === 'mouse' ? 3 : 12) } })
    c.addEventListener('pointercancel', () => { giu = null })
    c.addEventListener('pointerup', (e) => {
      const g = giu
      giu = null
      if (!g || g.i === null || g.id !== e.pointerId || Math.hypot(e.clientX - g.x, e.clientY - g.y) > (e.pointerType === 'mouse' ? 5 : 10)) return
      this.scelta(g.i)
    })
    c.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || e.buttons) return
      const i = sotto(e, 3)
      c.style.cursor = i === null ? '' : 'pointer'
      this.etichette.forEach((x) => x.el.classList.toggle('sopra', x.i === i))
    })
    c.addEventListener('contextmenu', (e) => e.preventDefault())
  }

  /** La vista non può uscire dal mondo: si resta tra Gerusalemme e l'Empireo. */
  private trattieni() {
    const v = this.giro > Math.PI / 2 ? -1 : 1, t = this.comandi.target
    const dentro = this.tmp.set(MathUtils.clamp(t.x, -17, 17), v * MathUtils.clamp(t.y * v, -58, 13), MathUtils.clamp(t.z, -9, 5))
    const d = dentro.sub(t)
    if (d.lengthSq() < 1e-8) return
    t.add(d); this.camera.position.add(d)
  }

  private vista(i: number | null): Vista {
    if (i === null) return { ...RIPOSO, bersaglio: RIPOSO.bersaglio.clone(), d: RIPOSO.d * this.fattore, giro: 0 }
    const x = SOSTE[i]
    return { bersaglio: x.p.clone(), d: x.d * Math.sqrt(this.fattore), polare: MathUtils.degToRad(90 - x.e), azimut: MathUtils.degToRad(x.z ?? 0), giro: this.giroA(indiceSosta[i]) }
  }

  /** Passato il centro della Terra la mappa si capovolge: ciò che era sotto diventa sopra (Inf. XXXIV, 76-111). */
  private giroA(s: number) { return Math.PI * morbido(MathUtils.clamp((s - (CENTRO - 4)) / 30, 0, 1)) }

  private metti(v: Vista) {
    this.giro = v.giro
    this.mondo.radice.rotation.z = v.giro
    const b = this.comandi.target.copy(v.bersaglio).applyAxisAngle(Z, v.giro)
    this.camera.position.setFromSphericalCoords(v.d, v.polare, v.azimut).add(b)
    this.camera.lookAt(b)
    this.comandi.minDistance = 0.9
    this.comandi.maxDistance = Math.max(150, v.d)
  }

  private avanza(dt: number) {
    const v = this.viaggio!
    v.t = Math.min(1, v.t + dt / v.durata)
    const e = morbido(v.t), mix = (a: number, b: number) => a + (b - a) * e
    const w: Vista = { bersaglio: new Vector3(), d: mix(v.da.d, v.a.d) + v.colmo * Math.sin(Math.PI * e), polare: mix(v.da.polare, v.a.polare), azimut: mix(v.da.azimut, v.a.azimut), giro: 0 }
    if (v.segue) {
      this.s = mix(v.s0, v.s1)
      suTraccia(this.s, w.bersaglio)
      // si parte da dove guardava la camera, poi si seguono i viandanti
      const ritardo = Math.max(0, 1 - v.t * 3)
      w.bersaglio.lerp(v.da.bersaglio, morbido(ritardo))
      w.giro = this.giroA(this.s)
    } else {
      w.bersaglio.lerpVectors(v.da.bersaglio, v.a.bersaglio, e)
      w.giro = mix(v.da.giro, v.a.giro)
      if (e > 0.5 && !v.breve) this.s = v.s1
    }
    this.metti(w)
    if (v.t >= 1) { this.viaggio = null; this.comandi.enabled = true }
  }

  private viandanti() {
    const t = this.corrente === null ? null : TAPPE[this.corrente]
    const d = this.camera.position.distanceTo(this.comandi.target)
    const h = MathUtils.clamp(d * 0.062, 0.09, 1.1)
    const guida = t?.guida ?? null
    const passo = this.viaggio?.segue ? Math.abs(Math.sin(this.tempo * 9)) * 0.05 * h : 0
    const p = suTraccia(this.s, this.tmp).applyAxisAngle(Z, this.giro)
    for (const [nome, g] of Object.entries(this.figure)) {
      g.visible = t !== null && (nome === 'Dante' || nome === guida)
      if (!g.visible) continue
      const lato = guida ? (nome === 'Dante' ? -0.27 : 0.27) : 0
      g.position.set(p.x + lato * h, p.y + passo * (nome === 'Dante' ? 1 : 0.6), p.z + 0.02)
      if (this.battuta?.voce === nome) g.position.y += Math.abs(Math.sin(this.tempo * 5)) * 0.035 * h
      g.scale.setScalar(h * (nome === 'Dante' ? 0.95 : 1))
    }
  }

  private scrivi() {
    const { clientWidth: W, clientHeight: H } = this.casa
    const c = this.corrente
    type Riquadro = [number, number, number, number]
    const libero = (r: Riquadro) => !messe.some((m) => r[0] < m[2] && r[2] > m[0] && r[1] < m[3] && r[3] > m[1])
    const dentro = (r: Riquadro) => r[0] > 4 && r[2] < W - 4 && r[1] > 4 && r[3] < H - 4
    const messe: Riquadro[] = [[W - 60, 0, W, 214]]      // gli strumenti a destra
    if (c !== null) messe.push([0, 0, W > 640 ? 190 : 56, 56])      // il pulsante in alto a sinistra
    this.zone = []

    // la battuta sopra la testa di chi parla
    const chi = this.battuta ? this.figure[this.battuta.voce] : null
    let detta = false
    if (chi?.visible || (this.battuta && this.figure.Dante.visible)) {
      const g = chi?.visible ? chi : this.figure.Dante
      const p = this.tmp.copy(g.position); p.y += g.scale.y * 1.06
      p.project(this.camera)
      const px = (p.x * 0.5 + 0.5) * W, py = (-p.y * 0.5 + 0.5) * H
      if (p.z < 1 && px > 0 && px < W && py > 0 && py < H + 20) {
        const w = this.fumetto.offsetWidth, h = this.fumetto.offsetHeight
        const x = MathUtils.clamp(px, w / 2 + 6, Math.max(w / 2 + 6, W - w / 2 - 6)), y = Math.max(h + 6, py - 12)
        this.fumetto.style.transform = `translate(-50%, -100%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
        this.fumetto.style.setProperty('--becco', `${MathUtils.clamp(px - x + w / 2, 14, w - 14).toFixed(1)}px`)
        messe.push([x - w / 2, y - h, x + w / 2, y + 10])
        detta = true
      }
    }
    this.fumetto.classList.toggle('visibile', detta)

    // da lontano, senza una tappa scelta, i nomi principali stanno ai lati; da vicino ogni tappa ha il suo nome o un punto
    const insieme = c === null && this.camera.position.distanceTo(this.comandi.target) > RIPOSO.d * this.fattore * 0.6
    const ordine = c === null ? this.etichette : [...this.etichette].sort((a, b) => (this.tema && a.i !== c && b.i !== c ? Number(this.tema.has(b.i)) - Number(this.tema.has(a.i)) : 0) || Math.abs(a.i - c) - Math.abs(b.i - c))
    const inViaggio = this.viaggio !== null && !this.viaggio.breve
    let n = 0
    let margini: [number, number] | null = null
    if (insieme && W > 640 && !inViaggio) {
      const bordo = (x: number) => (new Vector3(x, 0, 0).applyAxisAngle(Z, this.giro).project(this.camera).x * 0.5 + 0.5) * W
      margini = [bordo(-R), bordo(R)]
    }
    for (const x of ordine) {
      const { el, i } = x
      const vuole = insieme ? x.insieme !== null : !(inViaggio && i !== c)
      let modo: '' | 'nome' | 'punto' = ''
      if (vuole) {
        const p = this.tmp.copy(SOSTE[i].p).applyAxisAngle(Z, this.giro).project(this.camera)
        const ax = (p.x * 0.5 + 0.5) * W; let px = ax; const py = (-p.y * 0.5 + 0.5) * H
        const testo = insieme ? x.insieme!.testo : TAPPE[i].luogo
        if (el.textContent !== testo) el.textContent = testo
        const w = testo.length * 7.4 + 22, alto = 26, su = i === c ? 22 : 0
        // veduta d'insieme: i nomi stanno ai lati, con un filo che indica il luogo, come su una tavola anatomica
        if (margini) px = MathUtils.clamp(margini[x.insieme!.lato === 1 ? 1 : 0] + x.insieme!.lato * (w / 2 + 6), w / 2 + 8, W - w / 2 - 8)
        if (x.filo && margini) {
          x.filo.setAttribute('x1', ax.toFixed(1)); x.filo.setAttribute('x2', (px - x.insieme!.lato * w * 0.4).toFixed(1))
          x.filo.setAttribute('y1', py.toFixed(1)); x.filo.setAttribute('y2', py.toFixed(1))
        }
        const r: Riquadro = [px - w / 2, py + su - alto / 2, px + w / 2, py + su + alto / 2]
        const q: Riquadro = [px - 7, py - 7, px + 7, py + 7]
        const nome = insieme || !this.tema || this.tema.has(i) || i === c
        if (nome && p.z < 1 && n < 14 && dentro(r) && libero(r)) { modo = 'nome'; n++; messe.push(r); this.zone.push({ i, r }) }
        else if (p.z < 1 && !insieme && i !== c && dentro(q) && libero(q)) { modo = 'punto'; messe.push(q); this.zone.push({ i, r: q }) }
        if (modo && i === c) messe.push([px - 34, py - 70, px + 34, py + 8])      // spazio per le due figure
        if (modo) el.style.transform = `translate(-50%, -50%) translate(${px.toFixed(1)}px, ${(py + (modo === 'nome' ? su : 0)).toFixed(1)}px)`
      }
      if (x.filo) x.filo.style.display = modo && margini ? '' : 'none'
      el.classList.toggle('visibile', modo !== '')
      el.classList.toggle('punto', modo === 'punto')
      el.classList.toggle('attiva', i === c)
      el.classList.toggle('tema', !!this.tema?.has(i) && i !== c)
    }
  }

  private misura() {
    const w = Math.max(1, this.casa.clientWidth), h = Math.max(1, this.casa.clientHeight)
    this.renderer.setSize(w, h)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    const nuovo = Math.max(1, 0.86 / this.camera.aspect)
    const cambia = Math.abs(nuovo - this.fattore) > 0.02
    this.fattore = nuovo
    if (cambia && !this.viaggio && this.comandi) this.metti(this.vista(this.corrente))
    this.sporca = true
  }

  private ciclo = (ora: number) => {
    this.rAF = requestAnimationFrame(this.ciclo)
    const dt = (ora - this.ultimo) / 1000
    if (!this.viaggio && !this.sporca && (this.quieto || dt < 1 / 30)) return
    this.ultimo = ora
    this.passo(Math.min(dt, 0.1))
  }

  /** Un fotogramma. */
  passo(dt: number) {
    if (!this.quieto) this.tempo += dt
    if (this.viaggio) this.avanza(dt)
    this.sporca = false
    if (!this.viaggio) {
      this.comandi.dampingFactor = 1 - Math.exp(-9 * dt)      // lo scivolamento dura uguale a ogni frequenza
      this.comandi.update(); this.trattieni()
    }
    this.mondo.anima(this.tempo)
    this.fatta.geometry.instanceCount = this.corrente === null ? 0 : Math.max(0, Math.round(this.s))
    this.tutta.visible = true
    this.viandanti()
    this.renderer.render(this.scene, this.camera)
    this.scrivi()
  }

  /** Solo per le prove: porta a termine l'eventuale transizione e disegna un fotogramma. */
  finisci() { while (this.viaggio) this.avanza(0.1); this.passo(0.03) }

  chiudi() {
    cancelAnimationFrame(this.rAF)
    this.osserva.disconnect()
    this.comandi.dispose()
    this.scene.traverse((o) => {
      const m = o as unknown as { geometry?: { dispose(): void }; material?: { dispose(): void } }
      m.geometry?.dispose(); m.material?.dispose()
    })
    this.renderer.dispose()
    this.casa.replaceChildren()
  }
}
