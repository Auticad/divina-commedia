import { IconMessage, IconSearch } from '@tabler/icons-react'
import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { STATICA } from '../api'
import Conversazione from '../componenti/Conversazione'
import CopiaLink from '../componenti/CopiaLink'
import { CANTICHE, nomeCantica, romano } from '../contenuti/indice'
import type { Cantica } from '../contenuti/tipi'
import { contesto, tappaDi, type Voce } from '../ricerca'
import { cerca, leggi, type Testo } from '../testo'

const SPUNTI = ['Dove si parla di Paolo, l’amante di Francesca?', 'In quali canti Dante parla del suo esilio?', 'Chi sono i papi all’inferno?']

function VoceTrovata({ v, primo }: { v: Voce; primo?: string }) {
  const via = `/canti/${v.cantica}/${v.canto}?v=${v.da}-${v.a}`
  const tappa = tappaDi(v.cantica, v.canto, v.da, v.a)
  return (
    <li className={v.cantica}>
      <h3><Link to={via}>{v.nome}</Link></h3>
      <p>{v.chi}</p>
      <p className="nota"><Link to={via}>{nomeCantica(v.cantica)} {romano(v.canto)}, {v.da === v.a ? v.da : `${v.da}-${v.a}`}</Link>{tappa && <>, <Link to={`/tappa/${tappa.id}`}>sulla mappa: {tappa.luogo}</Link></>}</p>
      {primo && <p className="primo">{primo}</p>}
      <CopiaLink via={via} nome={v.nome} />
    </li>
  )
}

export default function CantiPage() {
  const [par, setPar] = useSearchParams()
  const { state } = useLocation() as { state: { testo?: string } | null }
  const q = par.get('q') ?? ''
  const chat = !STATICA && par.has('chat')
  const tarda = useDeferredValue(q)
  const [tutte, setTutte] = useState(false)
  const [testi, setTesti] = useState<[Cantica, Testo][] | null>(null)
  const [errore, setErrore] = useState<string | null>(null)
  useEffect(() => {
    document.title = 'Canti, Divina Commedia'
    window.scrollTo(0, 0)
    Promise.all(CANTICHE.map(async (c) => [c.id, await leggi(c.id)] as [Cantica, Testo])).then(setTesti, (e: Error) => setErrore(e.message))
  }, [])
  const esito = useMemo(() => (testi ? cerca(testi, tarda) : null), [testi, tarda])
  const senso = useMemo(() => {
    const s = contesto(tarda.trim().length >= 3 ? tarda : '')
    // chi scrive un verso esatto vuole quello, non somiglianze
    return s.parziale && esito?.totale ? { ...s, voci: [], canti: [] } : s
  }, [tarda, esito])
  const primo = (v: Voce) => testi?.find(([x]) => x === v.cantica)?.[1][v.canto - 1][v.da - 1]
  const mostra = tutte ? senso.voci : senso.voci.slice(0, 8)
  const vuoto = esito !== null && !esito.totale && !senso.voci.length && !senso.canti.length
  const modo = (c: boolean, testo?: string) => setPar({ ...(q && { q }), ...(c && { chat: '1' }) }, { state: testo ? { testo } : null })
  return (
    <main className={`pagina${chat ? ' testo' : ''}`}>
      <h1>I cento canti</h1>
      {!STATICA && (
        <div className="nav nav-segmented bivio" role="group" aria-label="Cerca o chat">
          <button type="button" className={`nav-link${chat ? '' : ' active'}`} aria-pressed={!chat} onClick={() => modo(false)}><IconSearch size={18} />Cerca</button>
          <button type="button" className={`nav-link${chat ? ' active' : ''}`} aria-pressed={chat} onClick={() => modo(true)}><IconMessage size={18} />Chat</button>
        </div>
      )}
      {chat ? (
        <>
          <p className="nota">Risponde Dante, a viaggio finito: conosce tutti i cento canti. Vale lo stesso limite giornaliero della chat nelle tappe.</p>
          <Conversazione key={state?.testo ?? ''} dove="canti" presenti={['Dante']} spunti={() => SPUNTI} inizio={state?.testo} />
        </>
      ) : (
        <>
          <label className="cerca">
            <span>Cerca una persona, un tema o le parole di un verso</span>
            <input type="search" className="form-control" value={q} onChange={(e) => { setTutte(false); setPar(e.target.value ? { q: e.target.value } : {}, { replace: true }) }} placeholder="per esempio: Paolo, esilio, riveder le stelle" />
          </label>
          {errore && <p role="alert">{errore}</p>}
          {q.trim().length >= 3 ? (
            <>
              <div className="azioni">
                {!STATICA && <button type="button" className="btn btn-primary" onClick={() => modo(true, q.trim().slice(0, 500))}>Chiedi a Dante: {q.trim().length > 40 ? `${q.trim().slice(0, 40)}…` : q.trim()}</button>}
                {!vuoto && <CopiaLink via={`/canti?q=${encodeURIComponent(q.trim())}`} nome="questa ricerca" scritta="Copia il link alla ricerca" />}
              </div>
              <div aria-live="polite">
                {senso.corretta && <p>Nessun risultato per queste parole. Ecco quelli per {senso.corretta}.</p>}
                {senso.parziale && senso.voci.length + senso.canti.length > 0 && <p>Nessun risultato contiene tutte le parole: questi ne contengono una parte.{!STATICA && ' Per una domanda intera è più adatta la chat.'}</p>}
                {vuoto && <p>Nessun risultato. Prova con una parola sola, oppure con il nome di una persona o di un tema.</p>}
                {mostra.length > 0 && (
                  <section>
                    <h2>Persone, luoghi e temi</h2>
                    <ul className="card voci">{mostra.map((v) => <VoceTrovata key={`${v.cantica}${v.canto}${v.nome}`} v={v} primo={primo(v)} />)}</ul>
                    {senso.voci.length > mostra.length && <button type="button" className="btn" onClick={() => setTutte(true)}>Mostra gli altri {senso.voci.length - mostra.length}</button>}
                  </section>
                )}
                {senso.canti.length > 0 && (
                  <section>
                    <h2>Canti che ne parlano</h2>
                    <ul className="card trovati argomenti">
                      {senso.canti.map((k) => <li key={`${k.cantica}${k.canto}`}><Link to={`/canti/${k.cantica}/${k.canto}`}><span>{k.argomento}</span><small>{nomeCantica(k.cantica)} {romano(k.canto)}</small></Link></li>)}
                    </ul>
                  </section>
                )}
                {esito && esito.totale > 0 && (
                  <section>
                    <h2>Versi con queste parole</h2>
                    <p>{esito.totale === 1 ? 'Un verso.' : `${esito.totale} versi${esito.totale > esito.trovati.length ? `, i primi ${esito.trovati.length} qui sotto` : ''}.`}</p>
                    <ul className="card trovati">
                      {esito.trovati.map((t) => (
                        <li key={`${t.cantica}${t.canto}-${t.verso}`}><Link to={`/canti/${t.cantica}/${t.canto}?v=${t.verso}-${t.verso}`}><span>{t.testo}</span><small>{nomeCantica(t.cantica)} {romano(t.canto)}, {t.verso}</small></Link></li>
                      ))}
                    </ul>
                  </section>
                )}
                {esito && !esito.totale && !vuoto && <p className="nota">Nel testo di Dante queste parole non compaiono così come le hai scritte.</p>}
              </div>
            </>
          ) : CANTICHE.map((c) => (
            <section key={c.id} className={`cantica ${c.id}`}>
              <h2>{c.nome}</h2>
              <ol className="card canti">
                {Array.from({ length: c.canti }, (_, k) => (
                  <li key={k}><Link to={`/canti/${c.id}/${k + 1}`}><strong>{romano(k + 1)}</strong><span>{testi?.find(([x]) => x === c.id)?.[1][k][0]}</span></Link></li>
                ))}
              </ol>
            </section>
          ))}
        </>
      )}
    </main>
  )
}
