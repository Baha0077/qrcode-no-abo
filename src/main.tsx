import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useLocation } from 'react-router-dom'
import './index.css'
import App, { ROUTE_MAP } from './App.tsx'
import NichtGefunden from './components/NichtGefunden'
import RatgeberSeite, { istRatgeberPfad } from './components/RatgeberSeite'
import { dePfadVon } from './seo/sprachpfade'

// Bekannte Pfade (Startseite + Generator-Routen, auch die englischen unter /en) → App,
// Ratgeber-Texte → RatgeberSeite, alles andere → 404-Anzeige
function Einstieg() {
  const { pathname } = useLocation()
  const dePfad = dePfadVon(pathname)
  if (dePfad === '/' || ROUTE_MAP[dePfad]) return <App />
  if (istRatgeberPfad(pathname)) return <RatgeberSeite pfad={pathname} />
  return <NichtGefunden />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Einstieg />
    </BrowserRouter>
  </StrictMode>,
)
