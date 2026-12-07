import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useLocation } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { ROUTE_MAP } from './tabs'
import NichtGefunden from './components/NichtGefunden'
import RatgeberSeite, { istRatgeberPfad } from './components/RatgeberSeite'
import { dePfadVon } from './seo/sprachpfade'
import { anfangsSprache } from './useSprachwahl'
import { vorladen } from './useSeoSeite'
import { ladeSprache } from './translations'

// Bekannte Pfade (Startseite + Generator-Routen, auch die englischen unter /en) → App,
// Ratgeber-Texte → RatgeberSeite, alles andere → 404-Anzeige
function Einstieg() {
  const { pathname } = useLocation()
  const dePfad = dePfadVon(pathname)
  if (dePfad === '/' || ROUTE_MAP[dePfad]) return <App />
  if (istRatgeberPfad(pathname)) return <RatgeberSeite pfad={pathname} />
  return <NichtGefunden />
}

// Seitentexte und Sprache vor dem ersten Rendern laden: bis dahin bleibt das Server-HTML (H1 + Fachtext)
// sichtbar, statt kurz durch eine leere Überschrift ersetzt zu werden. Höchstens 1,5 s warten, danach
// rendert die App trotzdem (die Hooks laden weiter und zeigen bei Fehlern den Hinweis).
const lang = anfangsSprache()
const vorab = Promise.all([
  vorladen(window.location.pathname, lang),
  lang === 'de' ? Promise.resolve() : ladeSprache(lang).catch(() => undefined),
])
const hoechstens = new Promise(r => setTimeout(r, 1500))

Promise.race([vorab, hoechstens]).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <Einstieg />
      </BrowserRouter>
    </StrictMode>,
  )
})
