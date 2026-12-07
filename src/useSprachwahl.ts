import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LANGUAGES, type LangCode } from './i18n';
import { DE_ZU_EN, EN_ZU_DE, istEnglischerPfad } from './seo/sprachpfade';

const istSprache = (c: string): c is LangCode => LANGUAGES.some(l => l.code === c);

export function anfangsSprache(): LangCode {
  // Englische Adresse → Englisch (unabhängig von gespeicherter/erkannter Sprache)
  if (istEnglischerPfad(window.location.pathname)) return 'en';
  const saved = localStorage.getItem('qr_lang');
  if (saved && istSprache(saved)) return saved;
  const browserLang = navigator.language.split('-')[0];
  if (istSprache(browserLang)) return browserLang;
  return 'de';
}

// Sprache der App inkl. Kopplung an die Adresse:
// - /en und /en/... stellen die Sprache auf Englisch (ohne sie dauerhaft zu speichern)
// - Sprachwechsel de <-> en navigiert auf Seiten mit Gegenstück zur anderen Adresse (sprachpfade.ts);
//   andere Sprachen lassen die Adresse stehen
// - zielPfad(dePfad): Adresse für Tab-/Kachel-Klicks — auf englischen Seiten die englische
export function useSprachwahl() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [lang, setLangState] = useState<LangCode>(anfangsSprache);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Adresse wechselt von einer deutschen auf eine englische Seite (Link, Zurück-Knopf) → Sprache Englisch.
  // Innerhalb des englischen Bereichs bleibt eine bewusst gewählte andere Sprache stehen.
  const warEnglisch = useRef(istEnglischerPfad(pathname));
  useEffect(() => {
    const en = istEnglischerPfad(pathname);
    if (en && !warEnglisch.current) setLangState('en');
    // Zurück von /en auf eine deutsche Adresse: gespeicherte Nicht-Englisch-Sprache bzw. Deutsch (wie ein frischer Aufruf)
    if (!en && warEnglisch.current) {
      const saved = localStorage.getItem('qr_lang');
      setLangState(saved && saved !== 'en' && istSprache(saved) ? saved : 'de');
    }
    warEnglisch.current = en;
  }, [pathname]);

  const setLang = useCallback((code: LangCode) => {
    localStorage.setItem('qr_lang', code);
    if (code === 'en' && DE_ZU_EN[pathname]) navigate(DE_ZU_EN[pathname]);
    else if (code === 'de' && EN_ZU_DE[pathname]) navigate(EN_ZU_DE[pathname]);
    setLangState(code);
  }, [pathname, navigate]);

  const zielPfad = useCallback(
    (dePfad: string) => (istEnglischerPfad(pathname) ? DE_ZU_EN[dePfad] ?? dePfad : dePfad),
    [pathname],
  );

  return { lang, setLang, zielPfad };
}
