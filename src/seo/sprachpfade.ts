// EINE Quelle für die Zuordnung deutsche Seite → englische Seite (hreflang-Paare).
// Ratgeber-Seiten haben bewusst keine englische Fassung (Gegenstück nur aus dieser Datei, kein Feld in den Daten).
export const DE_ZU_EN: Record<string, string> = {
  '/': '/en',
  '/visitenkarten-qr-code': '/en/vcard-qr-code',
  '/link-qr-code': '/en/url-qr-code',
  '/google-bewertung-qr-code': '/en/google-review-qr-code',
  '/wifi-qr-code': '/en/wifi-qr-code',
  '/email-qr-code': '/en/email-qr-code',
  '/kalender-qr-code': '/en/calendar-qr-code',
  '/sms-qr-code': '/en/sms-qr-code',
  '/telefon-qr-code': '/en/phone-qr-code',
  '/whatsapp-qr-code': '/en/whatsapp-qr-code',
  '/instagram-qr-code': '/en/instagram-qr-code',
  '/tiktok-qr-code': '/en/tiktok-qr-code',
  '/facebook-qr-code': '/en/facebook-qr-code',
  '/youtube-qr-code': '/en/youtube-qr-code',
  '/linkedin-qr-code': '/en/linkedin-qr-code',
  '/x-twitter-qr-code': '/en/x-twitter-qr-code',
  '/speisekarte-qr-code': '/en/menu-qr-code',
  '/pdf-qr-code': '/en/pdf-qr-code',
  '/paypal-qr-code': '/en/paypal-qr-code',
  '/standort-qr-code': '/en/location-qr-code',
  '/girocode-qr-code': '/en/epc-qr-code',
  '/ean-13-barcode-generator': '/en/ean-13-barcode-generator',
  '/ean-8-barcode-generator': '/en/ean-8-barcode-generator',
  '/upc-a-barcode-generator': '/en/upc-a-barcode-generator',
  '/code-128-barcode-generator': '/en/code-128-barcode-generator',
  '/code-39-barcode-generator': '/en/code-39-barcode-generator',
  '/itf-14-barcode-generator': '/en/itf-14-barcode-generator',
};

export const EN_ZU_DE: Record<string, string> = Object.fromEntries(
  Object.entries(DE_ZU_EN).map(([de, en]) => [en, de]),
);

// Neue deutsche Seiten (Stand 07.12.2026):
//  Generator-Seiten mit vorhandenem Link-Generator: /speisekarte-qr-code, /pdf-qr-code, /paypal-qr-code
//  Generator-Seiten mit neuem Generator: /standort-qr-code (geo:-Koordinaten), /girocode-qr-code (EPC-QR / GiroCode, SEPA-Überweisung)
//  Ratgeber (kategorie 'ratgeber', kein Generator): /qr-code-ohne-abo, /statischer-vs-dynamischer-qr-code,
//  /qr-code-groesse-drucken, /ean-nummer-beantragen

// Ratgeber-Seiten (kategorie 'ratgeber', deutsch, ohne Generator) — klein gehalten, weil das Routing im Haupt-Paket sie braucht;
// scripts/seo-pruefen.mjs gleicht die Liste mit den SEO-Daten ab.
export const RATGEBER_PFADE: string[] = [
  '/qr-code-ohne-abo',
  '/statischer-vs-dynamischer-qr-code',
  '/qr-code-groesse-drucken',
  '/ean-nummer-beantragen',
];

// Pfad derselben Seite in der anderen Sprache — einzige Quelle ist dieses Modul
export const gegenstueckVon = (pfad: string): string | undefined => DE_ZU_EN[pfad] ?? EN_ZU_DE[pfad];

export const istEnglischerPfad = (pfad: string): boolean => pfad === '/en' || pfad.startsWith('/en/');

// Deutscher Pfad, der in der App (ROUTE_MAP) zur englischen Adresse gehört; deutsche Pfade bleiben unverändert.
export const dePfadVon = (pfad: string): string => EN_ZU_DE[pfad] ?? pfad;
