import { useCallback, useEffect, useRef, useState } from 'react'

// Tipi minimi della Web Speech API, assenti in lib.dom
interface Evento { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }
interface Riconoscimento {
  lang: string; continuous: boolean; interimResults: boolean
  onresult: ((e: Evento) => void) | null; onend: (() => void) | null; onerror: ((e: { error: string }) => void) | null
  start: () => void; stop: () => void
}
function motore(): (new () => Riconoscimento) | null {
  const w = window as unknown as Record<string, (new () => Riconoscimento) | undefined>
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

/** Dettatura del browser. In Edge e Chrome l'audio va al servizio di riconoscimento del produttore: la pagina lo dice. */
export function useDettatura(finito: (testo: string) => void) {
  const [attiva, setAttiva] = useState(false)
  const [parziale, setParziale] = useState('')
  const [errore, setErrore] = useState<string | null>(null)
  const r = useRef<Riconoscimento | null>(null)
  const dopo = useRef(finito)
  useEffect(() => { dopo.current = finito })

  const ferma = useCallback(() => r.current?.stop(), [])
  const avvia = useCallback(() => {
    const M = motore()
    if (!M) return
    setErrore(null)
    const x = new M()
    Object.assign(x, { lang: 'it-IT', continuous: true, interimResults: true })
    x.onresult = (e) => {
      let p = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const y = e.results[i]
        if (y.isFinal) dopo.current(y[0].transcript.trim())
        else p += y[0].transcript
      }
      setParziale(p)
    }
    x.onerror = (e) => setErrore(e.error === 'not-allowed' ? 'Il browser non ha il permesso di usare il microfono.' : e.error === 'no-speech' ? 'Non ho sentito nulla.' : 'La dettatura si è interrotta.')
    x.onend = () => { setAttiva(false); setParziale('') }
    r.current = x
    try { x.start(); setAttiva(true) } catch { setErrore('La dettatura non è partita.') }
  }, [])
  useEffect(() => () => r.current?.stop(), [])
  return { possibile: motore() !== null, attiva, parziale, errore, avvia, ferma }
}
