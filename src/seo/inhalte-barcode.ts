import type { SeoSeite } from './typen';
import { SEO_BARCODE_1 } from './inhalte-barcode-1';
import { SEO_BARCODE_2 } from './inhalte-barcode-2';

// Gesammelt aus 2 Teildateien (je ≤ 400 Zeilen)
export const SEO_BARCODE: Record<string, SeoSeite> = {
  ...SEO_BARCODE_1,
  ...SEO_BARCODE_2,
};
