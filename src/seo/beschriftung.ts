// Feste Überschriften des Fachtext-Blocks je Sprache — EINE Quelle für Worker (Server-HTML) und SeoInhalt.
export type SeoSprache = 'de' | 'en';

export interface SeoBeschriftung {
  schritte: string;
  faq: string;
  bereich: string;       // aria-label des Fachtext-Bereichs
  startseite: string;    // Linktext zur Startseite
  navQr: string;
  navBarcode: string;
  navRatgeber: string;
  navLabel: string;
  breadcrumbStart: string;
}

export const BESCHRIFTUNG: Record<SeoSprache, SeoBeschriftung> = {
  de: {
    schritte: "So geht's",
    faq: 'Häufige Fragen',
    bereich: 'Ratgeber',
    startseite: 'Startseite',
    navQr: 'Alle QR-Code-Typen',
    navBarcode: 'Alle Barcode-Typen',
    navRatgeber: 'Ratgeber',
    navLabel: 'Alle Generatoren',
    breadcrumbStart: 'Startseite',
  },
  en: {
    schritte: 'How it works',
    faq: 'Frequently asked questions',
    bereich: 'Guide',
    startseite: 'Home',
    navQr: 'All QR code types',
    navBarcode: 'All barcode types',
    navRatgeber: 'Guides',
    navLabel: 'All generators',
    breadcrumbStart: 'Home',
  },
};
