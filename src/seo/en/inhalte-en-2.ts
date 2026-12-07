import type { SeoSeite } from '../typen';
import { SEO_EN_2_1 } from './inhalte-en-2-1';
import { SEO_EN_2_2 } from './inhalte-en-2-2';
import { SEO_EN_2_3 } from './inhalte-en-2-3';

// Gesammelt aus 3 Teildateien (je ≤ 400 Zeilen)
export const SEO_EN_2: Record<string, SeoSeite> = {
  ...SEO_EN_2_1,
  ...SEO_EN_2_2,
  ...SEO_EN_2_3,
};
