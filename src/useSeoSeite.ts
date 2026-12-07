import { useEffect, useState } from 'react';
import type { SeoSeite } from './seo/typen';
import { istEnglischerPfad } from './seo/sprachpfade';

type Sprache = 'de' | 'en';
type Texte = Record<string, SeoSeite>;

// SEO-Texte werden je Sprache nachgeladen (eigene Chunks), nicht ins Haupt-Paket gebündelt.
const LADER: Record<Sprache, () => Promise<Texte>> = {
  de: () => import('./seo/inhalte').then(m => m.SEO_SEITEN),
  en: () => import('./seo/en').then(m => m.SEO_SEITEN_EN),
};

const geladen: Partial<Record<Sprache, Texte>> = {};
const laufend: Partial<Record<Sprache, Promise<Texte>>> = {};

function lade(sprache: Sprache): Promise<Texte> {
  const fertig = geladen[sprache];
  if (fertig) return Promise.resolve(fertig);
  // Cache erst nach Erfolg füllen; ein Fehlschlag wird nicht gemerkt, der nächste Aufruf versucht es neu
  return (laufend[sprache] ??= LADER[sprache]()
    .then(t => { geladen[sprache] = t; return t; })
    .finally(() => { delete laufend[sprache]; }));
}

// Vorab laden (main.tsx, vor dem ersten Rendern): Ergebnis egal, Fehler zeigt später der Hook an.
export function vorladen(pfad: string, lang: string): Promise<unknown> {
  const sprache = seoSprache(pfad, lang);
  return sprache ? lade(sprache).catch(() => undefined) : Promise.resolve();
}

// Welche Textsprache gilt für diese Adresse in dieser UI-Sprache? Deutsch nur auf deutschen,
// Englisch nur auf englischen Pfaden; sonst keine (App zeigt dann die normale Oberfläche).
export function seoSprache(pfad: string, lang: string): Sprache | undefined {
  const en = istEnglischerPfad(pfad);
  if (lang === 'de' && !en) return 'de';
  if (lang === 'en' && en) return 'en';
  return undefined;
}

// Liefert die SEO-Seite zur Adresse; solange die Texte laden: seite undefined, erwartet true
// (kein falscher oder anderssprachiger Text in der Zwischenzeit); fehler = Nachladen fehlgeschlagen (Hinweis zeigen).
export function useSeoSeite(pfad: string, lang: string): { seite: SeoSeite | undefined; erwartet: boolean; texte: Texte | undefined; fehler: boolean } {
  const [, neuZeichnen] = useState(0);
  const [fehlerSprache, setFehlerSprache] = useState<Sprache | null>(null);
  const sprache = seoSprache(pfad, lang);
  useEffect(() => {
    if (!sprache || geladen[sprache]) return;
    let aktiv = true;
    lade(sprache).then(() => { if (aktiv) neuZeichnen(n => n + 1); }).catch(() => { if (aktiv) setFehlerSprache(sprache); }); // sichtbarer Hinweis statt stillem Leerlauf
    return () => { aktiv = false; };
  }, [sprache]);
  const seite = sprache ? geladen[sprache]?.[pfad] : undefined;
  return { seite, erwartet: !!sprache && !seite && !geladen[sprache], texte: sprache ? geladen[sprache] : undefined, fehler: !!sprache && !geladen[sprache] && fehlerSprache === sprache };
}
