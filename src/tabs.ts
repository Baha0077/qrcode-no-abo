export type TabType = 'visitenkarte' | 'link' | 'google-review' | 'wifi' | 'email' | 'kalender' | 'sms' | 'telefon' | 'whatsapp' | 'instagram' | 'tiktok' | 'facebook' | 'youtube' | 'linkedin' | 'twitter' | 'standort' | 'girocode' | 'ean13' | 'ean8' | 'upca' | 'code128' | 'code39' | 'itf14';
// ─── Barcode Constants & Helpers ──────────────────────────────────────────

export const BARCODE_TABS = ['ean13', 'ean8', 'upca', 'code128', 'code39', 'itf14'] as const;

export const BARCODE_CONFIG: Record<string, { format: string; length: number; alphanumeric: boolean; checkDigit: boolean }> = {
  ean13: { format: 'EAN13', length: 12, alphanumeric: false, checkDigit: true },
  ean8: { format: 'EAN8', length: 7, alphanumeric: false, checkDigit: true },
  upca: { format: 'UPC', length: 11, alphanumeric: false, checkDigit: true },
  code128: { format: 'CODE128', length: 0, alphanumeric: true, checkDigit: false },
  code39: { format: 'CODE39', length: 0, alphanumeric: true, checkDigit: false },
  itf14: { format: 'ITF14', length: 13, alphanumeric: false, checkDigit: true },
};

export const ROUTE_MAP: Record<string, TabType> = {
  '/visitenkarten-qr-code': 'visitenkarte',
  '/link-qr-code': 'link',
  '/google-bewertung-qr-code': 'google-review',
  '/wifi-qr-code': 'wifi',
  '/email-qr-code': 'email',
  '/kalender-qr-code': 'kalender',
  '/sms-qr-code': 'sms',
  '/telefon-qr-code': 'telefon',
  '/whatsapp-qr-code': 'whatsapp',
  '/instagram-qr-code': 'instagram',
  '/tiktok-qr-code': 'tiktok',
  '/facebook-qr-code': 'facebook',
  '/youtube-qr-code': 'youtube',
  '/linkedin-qr-code': 'linkedin',
  '/x-twitter-qr-code': 'twitter',
  '/standort-qr-code': 'standort',
  '/girocode-qr-code': 'girocode',
  // Alias-Routen: zeigen den Link-Generator, behalten aber ihre eigene URL (eigener SEO-Text)
  '/speisekarte-qr-code': 'link',
  '/pdf-qr-code': 'link',
  '/paypal-qr-code': 'link',
  '/ean-13-barcode-generator': 'ean13',
  '/ean-8-barcode-generator': 'ean8',
  '/upc-a-barcode-generator': 'upca',
  '/code-128-barcode-generator': 'code128',
  '/code-39-barcode-generator': 'code39',
  '/itf-14-barcode-generator': 'itf14',
};

// Erste Route je Tab gewinnt, damit Alias-Routen die Hauptroute nicht überschreiben
export const TAB_TO_ROUTE = Object.entries(ROUTE_MAP).reduce((acc, [route, tab]) => {
  if (!(tab in acc)) acc[tab] = route;
  return acc;
}, {} as Record<TabType, string>);
