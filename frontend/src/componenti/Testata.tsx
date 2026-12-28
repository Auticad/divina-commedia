import { Link, NavLink, useLocation } from 'react-router-dom'
import { STATICA } from '../api'

export default function Testata() {
  const { pathname } = useLocation()
  const mappa = pathname === '/' || pathname.startsWith('/tappa')
  const studio = pathname === '/studio' || pathname.startsWith('/ripasso')
  const voce = (a: boolean) => (a ? 'attiva' : undefined)
  return (
    <header className="testata">
      <Link to="/" className="marchio"><span>Divina </span>Commedia</Link>
      <nav aria-label="Pagine">
        <Link to="/" className={voce(mappa)} aria-current={mappa ? 'page' : undefined}>Mappa</Link>
        <NavLink to="/canti" className={({ isActive }) => voce(isActive)}>Canti</NavLink>
        <Link to="/studio" className={voce(studio)} aria-current={studio ? 'page' : undefined}>Studio</Link>
        <NavLink to="/progetto" className={({ isActive }) => voce(isActive)}>Progetto</NavLink>
        {!STATICA && <NavLink to="/stato" className={({ isActive }) => voce(isActive)}>Stato</NavLink>}
      </nav>
    </header>
  )
}
