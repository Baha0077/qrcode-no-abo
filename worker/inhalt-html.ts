import type { SeoSeite } from '../src/seo/typen';
import { ALLE_SEITEN } from '../src/seo/alle';
import { gegenstueckVon } from '../src/seo/sprachpfade';
import { BESCHRIFTUNG, type SeoSprache } from '../src/seo/beschriftung';
import { BARCODE_ROUTES, EN_ROUTEN, QR_ROUTES, RATGEBER_ROUTES } from './routen';
import { kanonUrl } from './sitemap';

export const LANG_BLOCK_STYLE = 'max-width:900px;margin:0 auto;padding:1rem;font-family:system-ui,sans-serif';

export function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const spracheVon = (s: SeoSeite): SeoSprache => s.sprache ?? 'de';

// Echte <a href>-Links zu allen anderen Seiten der gleichen Sprache (Crawler finden Unterseiten über die Linkstruktur).
export function getNavLinksHtml(excludePath: string, sprache: SeoSprache = 'de'): string {
  const b = BESCHRIFTUNG[sprache];
  const link = (p: string) => {
    const s = ALLE_SEITEN[p];
    return s && p !== excludePath ? `<li><a href="${escapeHtml(p)}">${escapeHtml(s.h1)}</a></li>` : '';
  };
  const startPfad = sprache === 'en' ? '/en' : '/';
  const start = excludePath === startPfad ? '' : `<li><a href="${startPfad}">${escapeHtml(b.startseite)}</a></li>`;
  const nachKategorie = (k: string) => (sprache === 'en' ? EN_ROUTEN : [...QR_ROUTES, ...BARCODE_ROUTES])
    .filter(p => ALLE_SEITEN[p]?.kategorie === k);
  const ratgeber = sprache === 'de' && RATGEBER_ROUTES.length
    ? `<h2>${b.navRatgeber}</h2><ul>${RATGEBER_ROUTES.map(link).join('')}</ul>` : '';
  return `<nav aria-label="${b.navLabel}"><h2>${b.navQr}</h2><ul>${start}${nachKategorie('qr').map(link).join('')}</ul>` +
    `<h2>${b.navBarcode}</h2><ul>${nachKategorie('barcode').map(link).join('')}</ul>${ratgeber}</nav>`;
}

export function inhaltHtml(s: SeoSeite): string {
  const sprache = spracheVon(s);
  const b = BESCHRIFTUNG[sprache];
  const abschnitte = s.abschnitte.map(a =>
    `<section><h2>${escapeHtml(a.ueberschrift)}</h2>${a.absaetze.map(t => `<p>${escapeHtml(t)}</p>`).join('')}` +
    (a.liste ? `<ul>${a.liste.map(l => `<li>${escapeHtml(l)}</li>`).join('')}</ul>` : '') + `</section>`
  ).join('');
  const faq = s.faq.length
    ? `<section><h2>${b.faq}</h2>${s.faq.map(f => `<h3>${escapeHtml(f.frage)}</h3><p>${escapeHtml(f.antwort)}</p>`).join('')}</section>`
    : '';
  return `<div style="${LANG_BLOCK_STYLE}"><main><h1>${escapeHtml(s.h1)}</h1><p>${escapeHtml(s.einleitung)}</p>` +
    `<section><h2>${escapeHtml(b.schritte)}</h2><ol>${s.schritte.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ol></section>` +
    `${abschnitte}${faq}</main>${getNavLinksHtml(s.pfad, sprache)}</div>`;
}

export function jsonLdBloecke(s: SeoSeite): object[] {
  const sprache = spracheVon(s);
  const b = BESCHRIFTUNG[sprache];
  const url = kanonUrl(s.pfad);
  const startPfad = sprache === 'en' ? '/en' : '/';
  const haupt = s.kategorie === 'ratgeber'
    ? {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: s.h1,
      url,
      mainEntityOfPage: url,
      description: s.beschreibung,
      inLanguage: sprache,
      dateModified: s.zuletztGeaendert,
      publisher: { '@type': 'Organization', name: 'qrcode-no-abo.de', url: kanonUrl('/') },
    }
    : {
      '@context': 'https://schema.org',
      '@type': s.kategorie === 'barcode' ? 'SoftwareApplication' : 'WebApplication',
      name: s.h1,
      url,
      description: s.beschreibung,
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'Web',
      inLanguage: sprache,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    };
  const bloecke: object[] = [haupt];
  if (s.pfad !== startPfad) {
    bloecke.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: b.breadcrumbStart, item: kanonUrl(startPfad) },
        { '@type': 'ListItem', position: 2, name: s.h1, item: url },
      ],
    });
  }
  if (s.faq.length) {
    bloecke.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: s.faq.map(f => ({ '@type': 'Question', name: f.frage, acceptedAnswer: { '@type': 'Answer', text: f.antwort } })),
    });
  }
  return bloecke;
}

// hreflang: Seiten mit Gegenstück de + en + x-default (= deutsche Seite), sonst nur de + x-default.
export function hreflangHtml(s: SeoSeite): string {
  const link = (code: string, pfad: string) => `<link rel="alternate" hreflang="${code}" href="${kanonUrl(pfad)}" />`;
  const gegen = gegenstueckVon(s.pfad);
  const dePfad = spracheVon(s) === 'de' ? s.pfad : gegen;
  const enPfad = spracheVon(s) === 'en' ? s.pfad : gegen;
  if (!dePfad) return link('en', s.pfad);
  return link('de', dePfad) + (enPfad ? link('en', enPfad) : '') + link('x-default', dePfad);
}
