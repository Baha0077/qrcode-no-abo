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
