import type { SeoSeite } from './typen';
import { SEO_QR_1 } from './inhalte-qr-1';
import { SEO_QR_2 } from './inhalte-qr-2';
import { SEO_QR_3 } from './inhalte-qr-3';

// Gesammelt aus 3 Teildateien (je ≤ 400 Zeilen)
export const SEO_QR: Record<string, SeoSeite> = {
  ...SEO_QR_1,
  ...SEO_QR_2,
  ...SEO_QR_3,
};
