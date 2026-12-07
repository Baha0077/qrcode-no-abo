import type { SeoSeite } from './typen';
import { SEO_START } from './inhalte-start';
import { SEO_QR } from './inhalte-qr';
import { SEO_BARCODE } from './inhalte-barcode';

// Seitenspezifische deutsche Inhalte (22 Pfade: Startseite, 15 QR-Routen, 6 Barcode-Routen).
export const SEO_SEITEN: Record<string, SeoSeite> = {
  ...SEO_START,
  ...SEO_QR,
  ...SEO_BARCODE,
};
