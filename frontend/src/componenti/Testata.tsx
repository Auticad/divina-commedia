import { IconActivity, IconBook2, IconInfoCircle, IconMap2, IconSchool } from '@tabler/icons-react'
import { Link, useLocation } from 'react-router-dom'
import { STATICA } from '../api'

const PAGINE = [
  { a: '/', nome: 'Mappa', Icona: IconMap2, qui: (p: string) => p === '/' || p.startsWith('/tappa') },
  { a: '/canti', nome: 'Canti', Icona: IconBook2, qui: (p: string) => p.startsWith('/canti') },
  { a: '/studio', nome: 'Studio', Icona: IconSchool, qui: (p: string) => p === '/studio' || p.startsWith('/ripasso') },
  { a: '/progetto', nome: 'Progetto', Icona: IconInfoCircle, qui: (p: string) => p === '/progetto' },
  ...(STATICA ? [] : [{ a: '/stato', nome: 'Stato', Icona: IconActivity, qui: (p: string) => p === '/stato' }]),
]

export default function Testata() {
  const { pathname } = useLocation()
  return (
    <header className="navbar testata">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand marchio" aria-label="Divina Commedia"><img src="./icona-192.png" alt="" width={30} height={30} /><span>Divina Commedia</span></Link>
        <nav className="menu" aria-label="Pagine">
          {PAGINE.map(({ a, nome, Icona, qui }) => (
            <Link key={a} to={a} className={`nav-link${qui(pathname) ? ' active' : ''}`} aria-current={qui(pathname) ? 'page' : undefined}><Icona size={18} aria-hidden="true" />{nome}</Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
