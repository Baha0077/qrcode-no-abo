import type { SeoSeite } from './typen';
import { SEO_SEITEN } from './inhalte';
import { SEO_SEITEN_EN } from './en';
import { DE_ZU_EN, EN_ZU_DE } from './sprachpfade';

// Deutsche + englische Seiten in einer Karte (Pfade überschneiden sich nicht).
export const ALLE_SEITEN: Record<string, SeoSeite> = { ...SEO_SEITEN, ...SEO_SEITEN_EN };

export const istEnglischerPfad = (pfad: string): boolean => pfad === '/en' || pfad.startsWith('/en/');

// Pfad derselben Seite in der anderen Sprache — einzige Quelle sprachpfade.ts (das Datenfeld gegenstueck wird nur geprüft)
export const gegenstueckVon = (pfad: string): string | undefined => DE_ZU_EN[pfad] ?? EN_ZU_DE[pfad];

// Deutscher Pfad, der in der App (ROUTE_MAP) zur englischen Adresse gehört; deutsche Pfade bleiben unverändert.
export const dePfadVon = (pfad: string): string => EN_ZU_DE[pfad] ?? pfad;

// Welche SEO-Seite gilt für diese Adresse in dieser Sprache? Deutsch nur auf deutschen,
// Englisch nur auf englischen Pfaden; sonst keine (App zeigt dann die normale Oberfläche).
export function seoSeiteFuer(pfad: string, lang: string): SeoSeite | undefined {
  if (lang === 'de' && !istEnglischerPfad(pfad)) return SEO_SEITEN[pfad];
  if (lang === 'en' && istEnglischerPfad(pfad)) return SEO_SEITEN_EN[pfad];
  return undefined;
}
