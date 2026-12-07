import { SEO_SEITEN } from '../src/seo/inhalte';
import type { SeoSeite } from '../src/seo/typen';
import { BARCODE_ROUTES, KEYWORDS, QR_ROUTES, START_KEYWORDS } from './routen';
import { kanonUrl } from './sitemap';

const SUFFIX = ' | qrcode-no-abo.de';
const LANG_BLOCK_STYLE = 'max-width:900px;margin:0 auto;padding:1rem;font-family:system-ui,sans-serif';

export function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Echte <a href>-Links zu allen anderen Seiten (Crawler finden Unterseiten über die Linkstruktur).
export function getNavLinksHtml(excludePath: string): string {
  const link = (p: string) => {
    const s = SEO_SEITEN[p];
    return s && p !== excludePath ? `<li><a href="${escapeHtml(p)}">${escapeHtml(s.h1)}</a></li>` : '';
  };
  const start = excludePath === '/' ? '' : '<li><a href="/">Startseite</a></li>';
  return `<nav aria-label="Alle Generatoren"><h2>Alle QR-Code-Typen</h2><ul>${start}${QR_ROUTES.map(link).join('')}</ul>` +
    `<h2>Alle Barcode-Typen</h2><ul>${BARCODE_ROUTES.map(link).join('')}</ul></nav>`;
}

function inhaltHtml(s: SeoSeite): string {
  const abschnitte = s.abschnitte.map(a =>
    `<section><h2>${escapeHtml(a.ueberschrift)}</h2>${a.absaetze.map(t => `<p>${escapeHtml(t)}</p>`).join('')}` +
    (a.liste ? `<ul>${a.liste.map(l => `<li>${escapeHtml(l)}</li>`).join('')}</ul>` : '') + `</section>`
  ).join('');
  const faq = s.faq.length
    ? `<section><h2>Häufige Fragen</h2>${s.faq.map(f => `<h3>${escapeHtml(f.frage)}</h3><p>${escapeHtml(f.antwort)}</p>`).join('')}</section>`
    : '';
  return `<div style="${LANG_BLOCK_STYLE}"><main><h1>${escapeHtml(s.h1)}</h1><p>${escapeHtml(s.einleitung)}</p>` +
    `<section><h2>So geht's</h2><ol>${s.schritte.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ol></section>` +
    `${abschnitte}${faq}</main>${getNavLinksHtml(s.pfad)}</div>`;
}

function jsonLdBloecke(s: SeoSeite): object[] {
  const url = kanonUrl(s.pfad);
  const bloecke: object[] = [{
    '@context': 'https://schema.org',
    '@type': s.kategorie === 'barcode' ? 'SoftwareApplication' : 'WebApplication',
    name: s.h1,
    url,
    description: s.beschreibung,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    inLanguage: 'de',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  }];
  if (s.pfad !== '/') {
    bloecke.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Startseite', item: kanonUrl('/') },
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

const jsonLdTag = (o: object) =>
  `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

interface AssetsEnv { ASSETS: Fetcher }

async function holeIndex(request: Request, env: AssetsEnv): Promise<Response> {
  return env.ASSETS.fetch(new Request(new URL('/index.html', request.url).toString(), { headers: { accept: 'text/html' } }));
}

function antwort(res: Response, status: number, cache: string): Response {
  const out = new Response(res.body, { status, headers: res.headers });
  out.headers.set('Content-Type', 'text/html;charset=UTF-8');
  out.headers.set('Cache-Control', cache);
  out.headers.delete('etag');
  out.headers.delete('content-length');
  return out;
}

const setzeContent = (wert: string) => ({ element(e: Element) { e.setAttribute('content', wert); } });

export async function renderSeite(request: Request, env: AssetsEnv, pfad: string): Promise<Response> {
  const s = SEO_SEITEN[pfad];
  if (!s) return new Response(`SEO-Eintrag fehlt für ${pfad}`, { status: 500 });
  const index = await holeIndex(request, env);
  const url = kanonUrl(pfad);
  const keywords = pfad === '/' ? START_KEYWORDS : KEYWORDS[pfad];
  const kopf = `<link rel="alternate" hreflang="de" href="${url}" /><link rel="alternate" hreflang="x-default" href="${url}" />` +
    jsonLdBloecke(s).map(jsonLdTag).join('');

  let rw = new HTMLRewriter()
    .on('title', { element(e) { e.setInnerContent(`${s.titel}${SUFFIX}`); } })
    .on('meta[name="description"]', setzeContent(s.beschreibung))
    .on('meta[property="og:title"]', setzeContent(`${s.titel}${SUFFIX}`))
    .on('meta[property="og:description"]', setzeContent(s.beschreibung))
    .on('meta[property="og:url"]', setzeContent(url))
    .on('meta[name="twitter:title"]', setzeContent(`${s.titel}${SUFFIX}`))
    .on('meta[name="twitter:description"]', setzeContent(s.beschreibung))
    .on('link[rel="canonical"]', { element(e) { e.setAttribute('href', url); } })
    .on('head', { element(e) { e.append(kopf, { html: true }); } })
    .on('div#root', { element(e) { e.setInnerContent(inhaltHtml(s), { html: true }); } });
  if (keywords) rw = rw.on('meta[name="keywords"]', setzeContent(keywords));
  return antwort(rw.transform(index), 200, 'public, max-age=300');
}

export async function render404(request: Request, env: AssetsEnv): Promise<Response> {
  const index = await holeIndex(request, env);
  const t = 'Seite nicht gefunden' + SUFFIX;
  const rw = new HTMLRewriter()
    .on('title', { element(e) { e.setInnerContent(t); } })
    .on('meta[name="description"]', setzeContent('Diese Seite gibt es nicht. Zur Startseite von qrcode-no-abo.de.'))
    .on('meta[property^="og:"]', { element(e) { e.remove(); } })
    .on('meta[name^="twitter:"]', { element(e) { e.remove(); } })
    .on('meta[name="keywords"]', { element(e) { e.remove(); } })
    .on('link[rel="canonical"]', { element(e) { e.remove(); } })
    .on('head', { element(e) { e.append('<meta name="robots" content="noindex">', { html: true }); } })
    .on('div#root', {
      element(e) {
        e.setInnerContent(
          `<div style="${LANG_BLOCK_STYLE}"><main><h1>Seite nicht gefunden</h1><p>Diese Seite gibt es nicht.</p>` +
          `<p><a href="/">Zur Startseite von qrcode-no-abo.de</a></p></main>${getNavLinksHtml('')}</div>`,
          { html: true },
        );
      },
    });
  return antwort(rw.transform(index), 404, 'public, max-age=60');
}
