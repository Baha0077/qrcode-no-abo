import type { SeoSeite } from './typen';
import { SEO_START } from './inhalte-start';
import { SEO_QR } from './inhalte-qr';
import { SEO_BARCODE } from './inhalte-barcode';
import { SEO_NEU } from './inhalte-neu';

// Seitenspezifische deutsche Inhalte (31 Pfade: Startseite, 15 QR-Routen, 6 Barcode-Routen, 5 neue Generator- und 4 Ratgeber-Seiten).
export const SEO_SEITEN: Record<string, SeoSeite> = {
  ...SEO_START,
  ...SEO_QR,
  ...SEO_BARCODE,
  ...SEO_NEU,
};
