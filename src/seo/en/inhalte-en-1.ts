import type { SeoSeite } from '../typen';
import { SEO_EN_1_1 } from './inhalte-en-1-1';
import { SEO_EN_1_2 } from './inhalte-en-1-2';
import { SEO_EN_1_3 } from './inhalte-en-1-3';
import { SEO_EN_1_4 } from './inhalte-en-1-4';

// Gesammelt aus 4 Teildateien (je ≤ 400 Zeilen)
export const SEO_EN_1: Record<string, SeoSeite> = {
  ...SEO_EN_1_1,
  ...SEO_EN_1_2,
  ...SEO_EN_1_3,
  ...SEO_EN_1_4,
};
