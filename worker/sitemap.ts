import { SEO_SEITEN } from '../src/seo/inhalte';
import { ALLE_ROUTEN } from './routen';

const BASIS = 'https://qrcode-no-abo.de';

export function seitenReihenfolge(): string[] {
  return ['/', ...ALLE_ROUTEN].filter(p => SEO_SEITEN[p]);
}

export function kanonUrl(pfad: string): string {
  return pfad === '/' ? `${BASIS}/` : `${BASIS}${pfad}`;
}

export function sitemapXml(): string {
  const eintraege = seitenReihenfolge().map(p => {
    const s = SEO_SEITEN[p];
    return `  <url>\n    <loc>${kanonUrl(p)}</loc>\n    <lastmod>${s.zuletztGeaendert}</lastmod>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${eintraege}\n</urlset>\n`;
}

export function llmsTxt(): string {
  const zeile = (p: string) => `- [${SEO_SEITEN[p].h1}](${kanonUrl(p)}): ${SEO_SEITEN[p].beschreibung}`;
  const reihenfolge = seitenReihenfolge();
  const nach = (k: string) => reihenfolge.filter(p => SEO_SEITEN[p].kategorie === k).map(zeile).join('\n');
  return `# qrcode-no-abo.de

> Kostenloser QR-Code- und Barcode-Generator ohne Abo und ohne Registrierung. Alle Codes werden direkt im Browser erzeugt und lassen sich als PNG oder SVG herunterladen. Sprache: Deutsch.

## Start
${nach('start')}

## QR-Code-Generatoren
${nach('qr')}

## Barcode-Generatoren
${nach('barcode')}
`;
}
