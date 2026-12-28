import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { STATICA } from './api'
import Aggiorna from './componenti/Aggiorna'
import Testata from './componenti/Testata'
import CantiPage from './pagine/CantiPage'
import CantoPage from './pagine/CantoPage'
import ProgettoPage from './pagine/ProgettoPage'
import RipassoPage from './pagine/RipassoPage'
import StatoPage from './pagine/StatoPage'
import StudioPage from './pagine/StudioPage'

// Three.js si scarica solo quando serve la mappa
const MappaPage = lazy(() => import('./pagine/MappaPage'))

export default function App() {
  return (
    <div className="app">
      <Testata />
      <Aggiorna />
      <Suspense fallback={<p className="attesa" role="status">Srotolo la mappa…</p>}>
        <Routes>
          <Route element={<MappaPage />}>
            <Route path="/" element={null} />
            <Route path="/tappa/:id" element={null} />
          </Route>
          <Route path="/canti" element={<CantiPage />} />
          <Route path="/canti/:cantica/:numero" element={<CantoPage />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/ripasso/:quale" element={<RipassoPage />} />
          <Route path="/progetto" element={<ProgettoPage />} />
          {!STATICA && <Route path="/stato" element={<StatoPage />} />}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </div>
  )
}
