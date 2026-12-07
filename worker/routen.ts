// Routen-Liste (Reihenfolge wie src/App.tsx ROUTE_MAP) + Keywords je Route.
export const QR_ROUTES = [
  '/visitenkarten-qr-code', '/link-qr-code', '/google-bewertung-qr-code', '/wifi-qr-code',
  '/email-qr-code', '/kalender-qr-code', '/sms-qr-code', '/telefon-qr-code',
  '/whatsapp-qr-code', '/instagram-qr-code', '/tiktok-qr-code', '/facebook-qr-code',
  '/youtube-qr-code', '/linkedin-qr-code', '/x-twitter-qr-code',
];
export const BARCODE_ROUTES = [
  '/ean-13-barcode-generator', '/ean-8-barcode-generator', '/upc-a-barcode-generator',
  '/code-128-barcode-generator', '/code-39-barcode-generator', '/itf-14-barcode-generator',
];
export const ALLE_ROUTEN: string[] = [...QR_ROUTES, ...BARCODE_ROUTES];

export const START_KEYWORDS =
  'qr code generator, barcode generator, ean-13, ean-8, upc-a, code 128, code 39, itf-14, prüfziffer berechnen, kostenlos, ohne abo, visitenkarte, wifi, vcard';

export const KEYWORDS: Record<string, string> = {
  '/visitenkarten-qr-code': 'visitenkarte qr code, vcard qr code, business card qr code, kontakt qr code',
  '/link-qr-code': 'url qr code, link qr code, website qr code, qr code erstellen',
  '/google-bewertung-qr-code': 'google bewertung qr code, google review qr code, rezension qr code',
  '/wifi-qr-code': 'wifi qr code, wlan qr code, netzwerk qr code, wifi passwort qr code',
  '/email-qr-code': 'email qr code, mailto qr code, e-mail qr code erstellen',
  '/kalender-qr-code': 'kalender qr code, termin qr code, event qr code, ical qr code, kalendereintrag qr code, calendar qr code',
  '/sms-qr-code': 'sms qr code, textnachricht qr code, sms qr code erstellen',
  '/telefon-qr-code': 'telefon qr code, anruf qr code, phone qr code',
  '/whatsapp-qr-code': 'whatsapp qr code, wa qr code, whatsapp link qr code',
  '/instagram-qr-code': 'instagram qr code, insta qr code, instagram profil qr code',
  '/tiktok-qr-code': 'tiktok qr code, tiktok profil qr code',
  '/facebook-qr-code': 'facebook qr code, facebook seite qr code',
  '/youtube-qr-code': 'youtube qr code, youtube kanal qr code, video qr code',
  '/linkedin-qr-code': 'linkedin qr code, linkedin profil qr code',
  '/x-twitter-qr-code': 'twitter qr code, x qr code, twitter profil qr code',
  '/ean-13-barcode-generator': 'ean-13 generator, ean 13 barcode erstellen, ean pr\u00fcfziffer berechnen, ean-13 check digit',
  '/ean-8-barcode-generator': 'ean-8 generator, ean 8 barcode, ean-8 pr\u00fcfziffer, ean-8 check digit',
  '/upc-a-barcode-generator': 'upc-a generator, upc barcode erstellen, upc-a check digit, upc pr\u00fcfziffer',
  '/code-128-barcode-generator': 'code 128 generator, code128 barcode, code 128 erstellen, logistik barcode',
  '/code-39-barcode-generator': 'code 39 generator, code39 barcode, code 39 erstellen, industrie barcode',
  '/itf-14-barcode-generator': 'itf-14 generator, itf14 barcode, itf-14 erstellen, versandkarton barcode',
};
