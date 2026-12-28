import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CANTICHE, indiceTappa, TAPPE } from '../contenuti/indice'
import { PERCORSI, type Percorso } from '../contenuti/percorsi'
import { rileggi } from '../memoria'
import { conto, leggiEsiti, type Quale } from '../ripasso'

function Voce({ p }: { p: Percorso }) {
  const ultima = rileggi(`percorso-${p.id}`)
  const n = p.nodi.findIndex((x) => x.tappa === ultima)
  const ripresa = n > 0 && n < p.nodi.length - 1
  const da = p.nodi[ripresa ? n : 0].tappa
  return (
    <li>
      <h3>{p.nome}</h3>
      <p>{p.domanda} <span className="nota">{p.nodi.length}&nbsp;tappe{ripresa ? `, sei a ${TAPPE[indiceTappa(da)].luogo}` : ''}</span></p>
      <Link className="btn" to={`/tappa/${da}?percorso=${p.id}`} aria-label={`${ripresa ? 'Riprendi' : 'Segui'} il percorso ${p.nome}`}>{ripresa ? 'Riprendi' : 'Segui'}</Link>
    </li>
  )
}

export default function StudioPage() {
  const [esiti] = useState(leggiEsiti)
  useEffect(() => { document.title = 'Studio, Divina Commedia'; window.scrollTo(0, 0) }, [])
  const righe: { id: Quale; nome: string }[] = [...CANTICHE, { id: 'tutto', nome: 'Tutto il viaggio' }]
  return (
    <main className="pagina testo">
      <h1>Studio</h1>
      <h2>Percorsi</h2>
      <p>Un tema seguito da una tappa all’altra. Sulla mappa restano i nomi delle sole tappe che contano, e le frecce passano da una all’altra.</p>
      <ul className="card percorsi">{PERCORSI.map((p) => <Voce key={p.id} p={p} />)}</ul>
      <h2>Ripasso</h2>
      <p>Dieci domande per volta: sul racconto, sui versi da riconoscere, sulle pene. Gli errori tornano nei ripassi successivi.</p>
      <ul className="card ripassi">
        {righe.map((r) => {
          const c = conto(r.id, esiti)
          return (
            <li key={r.id} className={r.id}>
              <strong>{r.nome}</strong>
              <div className="barra">
                <div className="progress misura" aria-hidden="true"><span className="progress-bar" style={{ width: `${(100 * c.sapute) / c.totale}%` }} /></div>
                <span className="nota">{c.sapute} sapute su {c.totale}{c.darivedere ? `, ${c.darivedere} da rivedere` : ''}</span>
              </div>
              <Link className="btn" to={`/ripasso/${r.id}`} aria-label={`Comincia il ripasso: ${r.nome}`}>Comincia</Link>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
