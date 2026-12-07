import type { SeoSeite } from './typen';
import { SEO_NEU_1 } from './inhalte-neu-1';
import { SEO_NEU_2 } from './inhalte-neu-2';

// Gesammelt aus 2 Teildateien (je ≤ 400 Zeilen)
export const SEO_NEU: Record<string, SeoSeite> = {
  ...SEO_NEU_1,
  ...SEO_NEU_2,
};
