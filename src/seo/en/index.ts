import type { SeoSeite } from '../typen';
import { SEO_EN_1 } from './inhalte-en-1';
import { SEO_EN_2 } from './inhalte-en-2';

// Alle englischen Seiten (27 Pfade: /en + 26 Unterseiten) — Gegenstücke zu SEO_SEITEN, Zuordnung in ../sprachpfade.ts.
export const SEO_SEITEN_EN: Record<string, SeoSeite> = {
  ...SEO_EN_1,
  ...SEO_EN_2,
};
