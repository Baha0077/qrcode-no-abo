import { useEffect, useState } from 'react';
import type { LangCode, Translations } from './i18n';
import { de, bereitsGeladen, ladeSprache } from './translations';

// Liefert die Texte der gewählten Sprache; bis sie nachgeladen ist, wird Deutsch gezeigt (kein leerer Text).
// fehler = das Nachladen ist fehlgeschlagen (Chunk fehlt nach einem Deploy, Netz weg) — die App zeigt dann einen Hinweis.
export function useTranslations(lang: LangCode): { t: Translations; fehler: boolean } {
  const [, neuZeichnen] = useState(0);
  const [fehlerCode, setFehlerCode] = useState<LangCode | null>(null);
  useEffect(() => {
    if (bereitsGeladen(lang)) return;
    let aktiv = true;
    ladeSprache(lang)
      .then(() => { if (aktiv) neuZeichnen(n => n + 1); })
      .catch(() => { if (aktiv) setFehlerCode(lang); });
    return () => { aktiv = false; };
  }, [lang]);
  const geladen = bereitsGeladen(lang);
  return { t: geladen ?? de, fehler: !geladen && fehlerCode === lang };
}
