import { ALLE_SEITEN } from '../src/seo/alle';
import { gegenstueckVon } from '../src/seo/sprachpfade';
import { ALLE_ROUTEN, EN_ROUTEN } from './routen';

const BASIS = 'https://qrcode-no-abo.de';

// Alle deutschen Seiten, danach alle englischen
export function seitenReihenfolge(): string[] {
  return ['/', ...ALLE_ROUTEN, ...EN_ROUTEN].filter(p => ALLE_SEITEN[p]);
}

export function kanonUrl(pfad: string): string {
  return pfad === '/' ? `${BASIS}/` : `${BASIS}${pfad}`;
}

// xhtml:link-Alternates je Paar (de, en, x-default = deutsche Seite); Seiten ohne Gegenstück nur de + x-default
function alternates(pfad: string): string {
  const s = ALLE_SEITEN[pfad];
  const gegen = gegenstueckVon(pfad);
  const dePfad = s.sprache === 'en' ? gegen : pfad;
  const enPfad = s.sprache === 'en' ? pfad : gegen;
  if (!dePfad) return '';
  const l = (code: string, p: string) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${kanonUrl(p)}"/>\n`;
  return l('de', dePfad) + (enPfad ? l('en', enPfad) : '') + l('x-default', dePfad);
}

export function sitemapXml(): string {
  const eintraege = seitenReihenfolge().map(p => {
    const s = ALLE_SEITEN[p];
    const prio = p === '/' || p === '/en' ? '1.0' : '0.8';
    return `  <url>\n    <loc>${kanonUrl(p)}</loc>\n${alternates(p)}    <lastmod>${s.zuletztGeaendert}</lastmod>\n    <priority>${prio}</priority>\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${eintraege}\n</urlset>\n`;
}

export function llmsTxt(): string {
  const zeile = (p: string) => `- [${ALLE_SEITEN[p].h1}](${kanonUrl(p)}): ${ALLE_SEITEN[p].beschreibung}`;
  const reihenfolge = seitenReihenfolge();
  const nach = (k: string, sprache: string) =>
    reihenfolge.filter(p => ALLE_SEITEN[p].kategorie === k && (ALLE_SEITEN[p].sprache ?? 'de') === sprache).map(zeile).join('\n');
  return `# qrcode-no-abo.de

> Kostenloser QR-Code- und Barcode-Generator ohne Abo und ohne Registrierung. Alle Codes werden direkt im Browser erzeugt und lassen sich als PNG oder SVG herunterladen. Sprachen: Deutsch und Englisch.

## Start
${nach('start', 'de')}

## QR-Code-Generatoren
${nach('qr', 'de')}

## Barcode-Generatoren
${nach('barcode', 'de')}

## Ratgeber
${nach('ratgeber', 'de')}

## English version
${nach('start', 'en')}

### QR code generators
${nach('qr', 'en')}

### Barcode generators
${nach('barcode', 'en')}
`;
}
