// Routen-Listen werden aus den SEO-Daten abgeleitet (src/seo/inhalte.ts, src/seo/en/) — keine zweite Pflege.
// Reihenfolge der Generator-Routen = Reihenfolge der Daten (wie src/App.tsx ROUTE_MAP).
import { SEO_SEITEN } from '../src/seo/inhalte';
import { SEO_SEITEN_EN } from '../src/seo/en';

const pfadeVon = (k: string): string[] =>
  Object.values(SEO_SEITEN).filter(s => s.kategorie === k).map(s => s.pfad);

export const QR_ROUTES: string[] = pfadeVon('qr');
export const BARCODE_ROUTES: string[] = pfadeVon('barcode');
export const RATGEBER_ROUTES: string[] = pfadeVon('ratgeber');
// Deutsche Seiten ohne Startseite ('/')
export const ALLE_ROUTEN: string[] = [...QR_ROUTES, ...BARCODE_ROUTES, ...RATGEBER_ROUTES];
// Englische Seiten inkl. Startseite '/en'
export const EN_ROUTEN: string[] = Object.keys(SEO_SEITEN_EN);
// Alle Pfade, für die der Worker eine Seite ausliefert
export const SEITEN_PFADE: string[] = ['/', ...ALLE_ROUTEN, ...EN_ROUTEN];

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
  '/speisekarte-qr-code': 'speisekarte qr code, menü qr code, restaurant qr code, getränkekarte qr code',
  '/pdf-qr-code': 'pdf qr code, pdf qr code erstellen, dokument qr code, flyer qr code',
  '/paypal-qr-code': 'paypal qr code, paypal.me qr code, spenden qr code, bezahlen qr code',
  '/standort-qr-code': 'standort qr code, google maps qr code, geo qr code, adresse qr code',
  '/girocode-qr-code': 'girocode erstellen, epc qr code, sepa überweisung qr code, zahlungs qr code',
  '/qr-code-ohne-abo': 'qr code ohne abo, qr code kostenlos, qr code ohne ablaufdatum, qr code ohne registrierung',
  '/statischer-vs-dynamischer-qr-code': 'statischer qr code, dynamischer qr code, qr code unterschied, qr code tracking',
  '/qr-code-groesse-drucken': 'qr code größe, qr code drucken, qr code mindestgröße, qr code druckvorlage',
  '/ean-nummer-beantragen': 'ean nummer beantragen, gs1 deutschland, ean kaufen, gtin beantragen, barcode für produkte',
  '/ean-13-barcode-generator': 'ean-13 generator, ean 13 barcode erstellen, ean pr\u00fcfziffer berechnen, ean-13 check digit',
  '/ean-8-barcode-generator': 'ean-8 generator, ean 8 barcode, ean-8 pr\u00fcfziffer, ean-8 check digit',
  '/upc-a-barcode-generator': 'upc-a generator, upc barcode erstellen, upc-a check digit, upc pr\u00fcfziffer',
  '/code-128-barcode-generator': 'code 128 generator, code128 barcode, code 128 erstellen, logistik barcode',
  '/code-39-barcode-generator': 'code 39 generator, code39 barcode, code 39 erstellen, industrie barcode',
  '/itf-14-barcode-generator': 'itf-14 generator, itf14 barcode, itf-14 erstellen, versandkarton barcode',
};
