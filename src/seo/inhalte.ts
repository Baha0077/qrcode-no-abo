import type { SeoSeite } from './typen';

// PLATZHALTER — wird vom Text-Auftrag für alle 22 Seiten ('/' + 21 Routen) gefüllt.
export const SEO_SEITEN: Record<string, SeoSeite> = {
  '/ean-13-barcode-generator': {
    pfad: '/ean-13-barcode-generator',
    kategorie: 'barcode',
    titel: 'EAN-13 Barcode Generator mit Prüfziffer',
    beschreibung: 'Kostenloser EAN-13 Barcode Generator. Prüfziffer automatisch berechnen, validieren und Schritt-für-Schritt erklärt. Als PNG oder SVG.',
    h1: 'EAN-13 Barcode Generator mit Prüfziffer',
    einleitung: 'Platzhalter.',
    schritte: ['Platzhalter'],
    abschnitte: [],
    faq: [],
    zuletztGeaendert: '2026-12-07',
  },
};
