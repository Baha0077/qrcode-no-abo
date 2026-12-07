import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useLocation } from 'react-router-dom'
import './index.css'
import App, { ROUTE_MAP } from './App.tsx'
import NichtGefunden from './components/NichtGefunden'

// Bekannte Pfade (Startseite + Generator-Routen) → App, alles andere → 404-Anzeige
function Einstieg() {
  const { pathname } = useLocation()
  return pathname === '/' || ROUTE_MAP[pathname] ? <App /> : <NichtGefunden />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Einstieg />
    </BrowserRouter>
  </StrictMode>,
)
