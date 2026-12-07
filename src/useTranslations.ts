import { useEffect, useState } from 'react';
import type { LangCode, Translations } from './i18n';
import { de, bereitsGeladen, ladeSprache } from './translations';

// Liefert die Texte der gewählten Sprache; bis sie nachgeladen ist, wird Deutsch gezeigt (kein leerer Text).
export function useTranslations(lang: LangCode): Translations {
  const [, neuZeichnen] = useState(0);
  useEffect(() => {
    if (bereitsGeladen(lang)) return;
    let aktiv = true;
    ladeSprache(lang).then(() => { if (aktiv) neuZeichnen(n => n + 1); }).catch(() => { /* Deutsch bleibt */ });
    return () => { aktiv = false; };
  }, [lang]);
  return bereitsGeladen(lang) ?? de;
}
