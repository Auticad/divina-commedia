import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { Voce } from './contenuti/tipi'
import { ricorda, rileggi } from './memoria'

export type Lettore = Voce | 'Narratore'
/** I versi si leggono più lentamente delle battute, le battute più lentamente delle spiegazioni. */
export type Genere = 'versi' | 'battuta' | 'prosa'
export interface Pezzo { voce: Lettore; testo: string; genere?: Genere }
interface VoceBrowser { name: string; lang: string }

// --- preferenze, ricordate su questo dispositivo

export const RITMI = {
  lento: { nome: 'Molto lento', versi: 0.68, battuta: 0.78, prosa: 0.84 },
  calmo: { nome: 'Lento', versi: 0.78, battuta: 0.87, prosa: 0.92 },
  normale: { nome: 'Normale', versi: 0.92, battuta: 1, prosa: 1 },
} as const
export type Ritmo = keyof typeof RITMI
/** nome vuoto = sceglie l'app. */
export interface Preferenze { nome: string; ritmo: Ritmo; distinte: boolean }

let preferenze: Preferenze = leggiPreferenze()
const ascoltatori = new Set<() => void>()
function leggiPreferenze(): Preferenze {
  const base: Preferenze = { nome: '', ritmo: 'calmo', distinte: false }
  try {
    const p = JSON.parse(rileggi('voce') ?? '{}') as Partial<Preferenze>
    return { nome: typeof p.nome === 'string' ? p.nome : '', ritmo: p.ritmo && p.ritmo in RITMI ? p.ritmo : 'calmo', distinte: p.distinte === true }
  } catch { return base }
}
export function preferisci(p: Partial<Preferenze>) {
  preferenze = { ...preferenze, ...p }
  ricorda('voce', JSON.stringify(preferenze))
  ascoltatori.forEach((f) => f())
}
const iscrivi = (f: () => void) => { ascoltatori.add(f); return () => { ascoltatori.delete(f) } }
export const usePreferenze = () => useSyncExternalStore(iscrivi, () => preferenze)

// --- scelta della voce

const italiana = (v: VoceBrowser) => /^it([-_]|$)/i.test(v.lang)
const UOMINI = /diego|cosimo|luca|giuseppe|benigno|calimero|cataldo|gianni|lisandro|rinaldo|marcello|alessio/i
/** Voci sintetiche o buffe dei dispositivi Apple: sono le più metalliche. */
const POVERE = /eddy|flo\b|grandma|grandpa|nonn[ao]|reed|rocko|sandy|shelley|espeak|compact/i

/** Elsa online per prima: è la voce che Pietro usa per i corsi. Poi le altre naturali, infine quelle del sistema. */
export function pregio(v: VoceBrowser): number {
  if (POVERE.test(v.name)) return 0
  const online = /natural|online|neural/i.test(v.name)
  if (/elsa/i.test(v.name) && online) return 5
  if (online) return 4
  if (/premium|enhanced|migliorat|ottimizzat|siri/i.test(v.name)) return 3
  if (/google/i.test(v.name)) return 2
  if (/elsa/i.test(v.name)) return 1.5
  return 1
}

export function vociItaliane<T extends VoceBrowser>(tutte: T[]): T[] {
  return tutte.filter(italiana).sort((a, b) => pregio(b) - pregio(a) || a.name.localeCompare(b.name))
}

/**
 * Una voce per ciascuno, senza alterarne il tono: il tono artificiale è ciò che le rende metalliche.
 * Di norma è la stessa per tutti. Con "distinte" i personaggi hanno voci diverse, solo tra quelle di buona qualità.
 */
export function assegnaVoci<T extends VoceBrowser>(tutte: T[], p: Pick<Preferenze, 'nome' | 'distinte'>): Record<Lettore, T> | null {
  const it = vociItaliane(tutte)
  if (!it.length) return null
  const base = it.find((v) => v.name === p.nome) ?? it[0]
  const tutti = { Dante: base, Virgilio: base, Beatrice: base, Bernardo: base, Narratore: base }
  if (!p.distinte) return tutti
  const buone = it.filter((v) => pregio(v) >= Math.min(pregio(base), 2))
  const m = buone.filter((v) => UOMINI.test(v.name)), f = buone.filter((v) => !UOMINI.test(v.name))
  return {
    ...tutti,
    Dante: m[0] ?? base,
    Virgilio: m[1] ?? f.find((v) => v !== base) ?? base,
    Bernardo: m[2] ?? m[1] ?? base,
    Beatrice: UOMINI.test(base.name) ? f[0] ?? base : base,
  }
}

const elenco = (): SpeechSynthesisVoice[] => ('speechSynthesis' in window ? speechSynthesis.getVoices() : [])
const pausa = (ms: number) => new Promise<void>((ok) => setTimeout(ok, ms))

/**
 * Edge e Chrome consegnano prima le voci del sistema e dopo un momento quelle online: prendere il primo elenco
 * significava leggere con la voce metallica. Qui si aspetta quella giusta, fino a tre secondi e una volta sola.
 */
let atteso = false
async function voci(): Promise<SpeechSynthesisVoice[]> {
  if (!('speechSynthesis' in window)) return []
  const pronte = () => {
    const it = vociItaliane(elenco())
    return preferenze.nome ? it.some((v) => v.name === preferenze.nome) : it.length > 0 && pregio(it[0]) >= 4
  }
  for (let k = 0; k < 30 && !atteso && !pronte(); k++) await pausa(100)
  atteso = true
  return elenco()
}

/** Le voci italiane disponibili, aggiornate quando il browser ne aggiunge. */
export function useVoci(): SpeechSynthesisVoice[] {
  const [v, setV] = useState(() => vociItaliane(elenco()))
  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    const aggiorna = () => setV(vociItaliane(elenco()))
    aggiorna()
    speechSynthesis.addEventListener?.('voiceschanged', aggiorna)
    return () => speechSynthesis.removeEventListener?.('voiceschanged', aggiorna)
  }, [])
  return v
}

// --- divisione del testo

/** Gruppi di frasi intere: abbastanza lunghi per un'intonazione naturale, abbastanza corti perché Chrome non si interrompa. */
export function frasi(testo: string, max = 170): string[] {
  const una = testo.replace(/[«»“”]/g, '').match(/[^.!?…]+[.!?…]*\s*/g)?.map((s) => s.trim()).filter((s) => /\p{L}/u.test(s)) ?? []
  const pezzi = una.flatMap((s) => (s.length <= max * 1.4 ? [s] : s.split(/(?<=[;:])\s+/)))
  const gruppi: string[] = []
  for (const s of pezzi) {
    const u = gruppi.length - 1
    if (u >= 0 && gruppi[u].length + s.length < max) gruppi[u] += ` ${s}`
    else gruppi.push(s)
  }
  return gruppi
}

/** Una terzina da leggere d'un fiato, con un respiro alla fine di ogni verso. */
export function versiDaDire(versi: string[]): string {
  return versi.map((v) => v.trim().replace(/[«»“”]/g, '')).map((v, i) => (i < versi.length - 1 && !/[.,;:!?…]$/.test(v) ? `${v},` : v)).join(' ')
}
const daDire = (p: Pezzo) => (p.genere === 'versi' ? [p.testo] : frasi(p.testo))
const genere = (p: Pezzo): Genere => p.genere ?? (p.voce === 'Narratore' ? 'prosa' : 'battuta')

// --- lettura

const durata = (testo: string) => 900 + testo.length * 70

function pronuncia(testo: string, voce: SpeechSynthesisVoice, passo: number): Promise<boolean> {
  return new Promise((ok) => {
    const u = new SpeechSynthesisUtterance(testo)
    Object.assign(u, { voice: voce, lang: voce.lang || 'it-IT', pitch: 1, rate: passo })
    let partita = false
    const fine = (riuscita: boolean) => { clearTimeout(attesa); ok(riuscita) }
    const attesa = setTimeout(() => { speechSynthesis.cancel(); fine(partita) }, 7000 + (testo.length * 130) / passo)
    u.onstart = () => { partita = true }
    u.onend = () => fine(true)
    u.onerror = () => fine(partita)
    speechSynthesis.speak(u)
  })
}

/** Safari accetta la prima lettura solo dentro il tocco: una frase vuota, subito, apre la strada alle altre. */
let sbloccata = false
function sblocca() {
  if (sbloccata || !('speechSynthesis' in window)) return
  sbloccata = true
  const u = new SpeechSynthesisUtterance(' ')
  u.volume = 0
  speechSynthesis.speak(u)
}

/** Una sola lettura per volta in tutta la pagina. */
let inCorso: (() => void) | null = null

/**
 * Lettura ad alta voce, un pezzo alla volta. "qui" è l'indice del pezzo in corso, da evidenziare; "frase" le parole in corso.
 * Se la voce online non risponde si prova quella del sistema; senza voci italiane i pezzi scorrono in silenzio.
 */
export function useLettura() {
  const [qui, setQui] = useState<number | null>(null)
  const [frase, setFrase] = useState('')
  const [muta, setMuta] = useState(false)
  const giro = useRef(0)

  const ferma = useCallback(() => {
    if (inCorso === ferma) inCorso = null
    giro.current++
    setQui(null); setFrase('')
    if ('speechSynthesis' in window) speechSynthesis.cancel()
  }, [])

  const avvia = useCallback(async (pezzi: Pezzo[]) => {
    inCorso?.()
    ferma()
    inCorso = ferma
    const mio = giro.current
    const vivo = () => giro.current === mio
    sblocca()
    setQui(0)
    let tutte = await voci()
    await pausa(80)      // dopo cancel() Chrome ignora una lettura chiesta nello stesso istante
    for (let k = 0; k < pezzi.length && vivo(); k++) {
      const g = genere(pezzi[k])
      setQui(k)
      for (const f of daDire(pezzi[k])) {
        if (!vivo()) return
        setFrase(f)
        let detta = false
        while (!detta && vivo()) {
          const v = assegnaVoci(tutte, preferenze)?.[pezzi[k].voce]
          setMuta(!v)
          if (!v) { await pausa(durata(f)); break }
          detta = await pronuncia(f, v, RITMI[preferenze.ritmo][g])
          // non è partita, per esempio perché manca la rete: si esclude e si prova la successiva
          if (!detta && vivo()) tutte = tutte.filter((x) => (v.localService ? x.name !== v.name : x.localService))
        }
      }
      if (vivo()) await pausa(g === 'versi' ? 380 : 260)
    }
    if (vivo()) ferma()
  }, [ferma])

  useEffect(() => ferma, [ferma])
  return { qui, frase, muta, avvia, ferma }
}
