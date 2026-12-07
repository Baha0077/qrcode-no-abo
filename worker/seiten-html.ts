import { ALLE_SEITEN } from '../src/seo/alle';
import { getNavLinksHtml, hreflangHtml, inhaltHtml, jsonLdBloecke, LANG_BLOCK_STYLE, spracheVon } from './inhalt-html';
import { KEYWORDS, START_KEYWORDS } from './routen';
import { kanonUrl } from './sitemap';

const SUFFIX = ' | qrcode-no-abo.de';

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
  const s = ALLE_SEITEN[pfad];
  if (!s) return new Response(`SEO-Eintrag fehlt für ${pfad}`, { status: 500 });
  const index = await holeIndex(request, env);
  const url = kanonUrl(pfad);
  const keywords = pfad === '/' ? START_KEYWORDS : s.sprache === 'en' ? undefined : KEYWORDS[pfad];
  const kopf = hreflangHtml(s) + jsonLdBloecke(s).map(jsonLdTag).join('');
  const sprache = spracheVon(s);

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
  // html lang + og:locale je Sprache; ohne eigene Keywords (englische Seiten) entfällt das deutsche Keywords-Tag
  rw = rw.on('html', { element(e) { e.setAttribute('lang', sprache); } })
    .on('head', { element(e) { e.append(`<meta property="og:locale" content="${sprache === 'en' ? 'en_US' : 'de_DE'}" />`, { html: true }); } });
  rw = keywords
    ? rw.on('meta[name="keywords"]', setzeContent(keywords))
    : rw.on('meta[name="keywords"]', { element(e) { e.remove(); } });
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
