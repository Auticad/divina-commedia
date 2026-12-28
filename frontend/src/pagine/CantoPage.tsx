import { useEffect } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import Ascolta from '../componenti/Ascolta'
import CopiaLink from '../componenti/CopiaLink'
import { terzine } from '../componenti/Pannello'
import Versi from '../componenti/Versi'
import { CANTI } from '../contenuti/canti'
import { CANTICHE, romano, tappaDelCanto } from '../contenuti/indice'
import { useTesto } from '../testo'
import { useLettura } from '../voce'

export default function CantoPage() {
  const { cantica, numero } = useParams()
  const [par] = useSearchParams()
  const c = CANTICHE.find((x) => x.id === cantica)
  const n = Number(numero)
  const { testo, errore } = useTesto(c?.id ?? 'inferno')
  const { qui, muta, avvia, ferma } = useLettura()
  const v = par.get('v')?.match(/^(\d+)-(\d+)$/)
  const da = v ? Number(v[1]) : 0
  useEffect(() => {
    if (!testo) return
    if (da) document.getElementById(`v${da}`)?.scrollIntoView({ block: 'center' })
    else window.scrollTo(0, 0)
  }, [testo, n, da])
  useEffect(() => ferma, [cantica, n, ferma])
  useEffect(() => { if (qui !== null) document.getElementById(`v${qui * 3 + 1}`)?.scrollIntoView({ block: 'center' }) }, [qui])
  if (!c || !Number.isInteger(n) || n < 1 || n > c.canti) return <Navigate to="/canti" replace />
  const tappa = tappaDelCanto(c.id, n)
  const k = CANTICHE.indexOf(c)
  const prima = n > 1 ? [c.id, n - 1] : k > 0 ? [CANTICHE[k - 1].id, CANTICHE[k - 1].canti] : null
  const dopo = n < c.canti ? [c.id, n + 1] : k < 2 ? [CANTICHE[k + 1].id, 1] : null
  const giro = (
    <nav className="giro" aria-label="Canti vicini">
      {prima ? <Link to={`/canti/${prima[0]}/${prima[1]}`}>Canto precedente</Link> : <span />}
      {dopo && <Link to={`/canti/${dopo[0]}/${dopo[1]}`}>Canto successivo</Link>}
    </nav>
  )
  return (
    <main className={`pagina lettura ${c.id}`}>
      <title>{`${c.nome} ${romano(n)}, Divina Commedia`}</title>
      <p><Link to="/canti">Tutti i canti</Link></p>
      <h1>{c.nome}, canto {romano(n)}</h1>
      <p className="essenziale">{CANTI[c.id][n - 1].argomento}</p>
      <details className="sommario">
        <summary>Chi e che cosa si trova qui</summary>
        <ul className="rimandi">{CANTI[c.id][n - 1].voci.map((x) => <li key={x.nome}><Link to={`/canti/${c.id}/${n}?v=${x.da}-${x.a}`}>{x.nome}</Link>, {x.da === x.a ? `verso ${x.da}` : `versi ${x.da}-${x.a}`}: {x.chi}</li>)}</ul>
      </details>
      {tappa && <p><Link to={`/tappa/${tappa.id}`}>Vedi sulla mappa: {tappa.luogo}</Link></p>}
      {errore && <p role="alert">{errore}</p>}
      {testo && <Ascolta attiva={qui !== null} muta={muta} avvia={() => void avvia(terzine(testo[n - 1]))} ferma={ferma} nome="Ascolta il canto" />}
      {v && <CopiaLink via={`/canti/${c.id}/${n}?v=${v[0]}`} nome={`versi ${v[0]}`} scritta={`Copia il link ai versi ${v[0]}`} />}
      {testo && <Versi versi={testo[n - 1]} evidenzia={qui !== null ? [qui * 3 + 1, qui * 3 + 3] : v ? [da, Number(v[2])] : undefined} />}
      {giro}
    </main>
  )
}
