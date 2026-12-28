import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CANTICHE, nomeCantica, romano } from '../contenuti/indice'
import type { Cantica } from '../contenuti/tipi'
import { cerca, leggi, type Testo } from '../testo'

export default function CantiPage() {
  const [par, setPar] = useSearchParams()
  const q = par.get('q') ?? ''
  const tarda = useDeferredValue(q)
  const [testi, setTesti] = useState<[Cantica, Testo][] | null>(null)
  const [errore, setErrore] = useState<string | null>(null)
  useEffect(() => {
    document.title = 'Canti, Divina Commedia'
    window.scrollTo(0, 0)
    Promise.all(CANTICHE.map(async (c) => [c.id, await leggi(c.id)] as [Cantica, Testo])).then(setTesti, (e: Error) => setErrore(e.message))
  }, [])
  const esito = useMemo(() => (testi ? cerca(testi, tarda) : null), [testi, tarda])
  return (
    <main className="pagina">
      <h1>I cento canti</h1>
      <label className="cerca">
        <span>Cerca una parola o un verso</span>
        <input type="search" className="form-control" value={q} onChange={(e) => setPar(e.target.value ? { q: e.target.value } : {}, { replace: true })} placeholder="per esempio: riveder le stelle" />
      </label>
      {errore && <p role="alert">{errore}</p>}
      {q.trim().length >= 3 ? (
        <section aria-live="polite">
          {esito && <p>{esito.totale === 0 ? 'Nessun verso contiene queste parole. Prova con una parola sola, nella grafia di Dante.' : esito.totale === 1 ? 'Un verso.' : `${esito.totale} versi${esito.totale > esito.trovati.length ? `, i primi ${esito.trovati.length} qui sotto` : ''}.`}</p>}
          <ul className="trovati">
            {esito?.trovati.map((t) => (
              <li key={`${t.cantica}${t.canto}-${t.verso}`}><Link to={`/canti/${t.cantica}/${t.canto}?v=${t.verso}-${t.verso}`}><span>{t.testo}</span><small>{nomeCantica(t.cantica)} {romano(t.canto)}, {t.verso}</small></Link></li>
            ))}
          </ul>
        </section>
      ) : CANTICHE.map((c) => (
        <section key={c.id} className={`cantica ${c.id}`}>
          <h2>{c.nome}</h2>
          <ol className="canti">
            {Array.from({ length: c.canti }, (_, k) => {
              const primo = testi?.find(([x]) => x === c.id)?.[1][k][0]
              return <li key={k}><Link to={`/canti/${c.id}/${k + 1}`}><strong>{romano(k + 1)}</strong><span>{primo}</span></Link></li>
            })}
          </ol>
        </section>
      ))}
    </main>
  )
}
