import type { SeoSeite } from './typen';
import { SEO_SEITEN } from './inhalte';
import { SEO_SEITEN_EN } from './en';

// Deutsche + englische Seiten in einer Karte — NUR für Worker und Prüfskript (eigene Bundles).
// Die App darf das nicht importieren, sie lädt die Texte je Sprache nach (useSeoSeite.ts).
export const ALLE_SEITEN: Record<string, SeoSeite> = { ...SEO_SEITEN, ...SEO_SEITEN_EN };
