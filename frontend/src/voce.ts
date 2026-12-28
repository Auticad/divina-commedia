import { useCallback, useEffect, useRef, useState } from 'react'
import type { Voce } from './contenuti/tipi'

export type Lettore = Voce | 'Narratore'
export interface Pezzo { voce: Lettore; testo: string }
interface VoceBrowser { name: string; lang: string }
interface Timbro<T> { voce: T; tono: number; passo: number }

const UOMINI = /diego|cosimo|luca|giuseppe|benigno|calimero|cataldo|gianni|lisandro|rinaldo|marcello|alessio/i
const NATURALI = /natural|online|neural|premium|enhanced|migliorat|google/i

/**
 * Assegna a ogni personaggio una voce italiana tra quelle del dispositivo, le più naturali per prime.
 * Se le voci non bastano, due personaggi condividono la stessa con un tono diverso. null = nessuna voce italiana.
 */
export function assegnaVoci<T extends VoceBrowser>(tutte: T[]): Record<Lettore, Timbro<T>> | null {
  const it = tutte.filter((v) => /^it([-_]|$)/i.test(v.lang)).sort((a, b) => Number(NATURALI.test(b.name)) - Number(NATURALI.test(a.name)))
  if (!it.length) return null
  const m = it.filter((v) => UOMINI.test(v.name)), f = it.filter((v) => !UOMINI.test(v.name))
  const uomo = m[0] ?? f[0], donna = f[0] ?? m[0]
  const base = m.length ? 1 : 0.8       // una voce femminile per Dante si abbassa un poco
  return {
    Dante: { voce: uomo, tono: base, passo: 1 },
    Virgilio: { voce: m[1] ?? uomo, tono: m[1] ? 0.95 : base - 0.2, passo: 0.93 },
    Bernardo: { voce: m[2] ?? m[1] ?? uomo, tono: base - 0.3, passo: 0.88 },
    Beatrice: { voce: donna, tono: f.length ? 1.05 : 1.4, passo: 0.98 },
    Narratore: { voce: f[1] ?? donna, tono: 1, passo: 1 },
  }
}

/** Frasi brevi: alcune voci di Chrome si interrompono dopo una quindicina di secondi. */
export function frasi(testo: string): string[] {
  return testo.replace(/[«»“”]/g, '').match(/[^.!?;:]+[.!?;:…]*\s*/g)?.map((s) => s.trim()).filter((s) => /\p{L}/u.test(s)) ?? []
}

const pausa = (ms: number) => new Promise<void>((ok) => setTimeout(ok, ms))
const durata = (testo: string) => 900 + testo.length * 62

async function voci(): Promise<SpeechSynthesisVoice[]> {
  if (!('speechSynthesis' in window)) return []
  // al primo uso alcuni browser consegnano l'elenco con ritardo
  for (let k = 0; k < 10 && !speechSynthesis.getVoices().length; k++) await pausa(100)
  return speechSynthesis.getVoices()
}

function pronuncia(testo: string, t: Timbro<SpeechSynthesisVoice>): Promise<boolean> {
  return new Promise((ok) => {
    const u = new SpeechSynthesisUtterance(testo)
    Object.assign(u, { voice: t.voce, lang: 'it-IT', pitch: t.tono, rate: t.passo })
    let partita = false
    const fine = (riuscita: boolean) => { clearTimeout(attesa); ok(riuscita) }
    const attesa = setTimeout(() => { speechSynthesis.cancel(); fine(partita) }, 6000 + testo.length * 130)
    u.onstart = () => { partita = true }
    u.onend = () => fine(true)
    u.onerror = () => fine(partita)
    speechSynthesis.speak(u)
  })
}

/**
 * Lettura ad alta voce, un pezzo alla volta. "qui" è l'indice del pezzo in corso, da evidenziare.
 * Senza una voce italiana i pezzi scorrono da soli, con il tempo che serve a leggerli.
 */
export function useLettura() {
  const [qui, setQui] = useState<number | null>(null)
  const [muta, setMuta] = useState(false)
  const giro = useRef(0)

  const ferma = useCallback(() => {
    giro.current++
    setQui(null)
    if ('speechSynthesis' in window) speechSynthesis.cancel()
  }, [])

  const avvia = useCallback(async (pezzi: Pezzo[]) => {
    ferma()
    const mio = giro.current
    const vivo = () => giro.current === mio
    setQui(0)
    let timbri = assegnaVoci(await voci())
    await pausa(60)      // dopo cancel() Chrome ignora una lettura chiesta nello stesso istante
    for (let k = 0; k < pezzi.length && vivo(); k++) {
      setQui(k); setMuta(!timbri)
      if (!timbri) { await pausa(durata(pezzi[k].testo)); continue }
      for (const f of frasi(pezzi[k].testo)) {
        if (!vivo()) return
        if (await pronuncia(f, timbri[pezzi[k].voce])) continue
        if (!vivo()) return
        // la voce non è partita: si continua in silenzio
        timbri = null; setMuta(true)
        await pausa(durata(pezzi[k].testo))
        break
      }
      if (vivo()) await pausa(220)
    }
    if (vivo()) setQui(null)
  }, [ferma])

  useEffect(() => ferma, [ferma])
  return { qui, muta, avvia, ferma }
}
