import { ALLE_ROUTEN } from './routen';

const KANON_HOST = 'qrcode-no-abo.de';

function istLokal(host: string): boolean {
  return host === 'localhost' || host === '127.0.0.1' || host.endsWith('.workers.dev');
}

// Eine einzige 301-Weiterleitung auf die kanonische Form (kein Ketten-Redirect):
// https, ohne www, ohne Slash am Ende (außer '/'), Routen in Kleinbuchstaben, Query bleibt.
// Gibt null zurück, wenn die URL bereits kanonisch ist (→ keine Schleife möglich).
export function pruefeWeiterleitung(request: Request, url: URL): Response | null {
  if (request.method !== 'GET' && request.method !== 'HEAD') return null;
  if (url.pathname.startsWith('/api/')) return null;

  const host = url.hostname.toLowerCase();
  const lokal = istLokal(host);

  const visitor = request.headers.get('cf-visitor') || '';
  const istHttps =
    url.protocol === 'https:' ||
    visitor.includes('"scheme":"https"') ||
    request.headers.get('x-forwarded-proto') === 'https';

  let pfad = url.pathname;
  if (pfad === '/index.html') pfad = '/';
  if (pfad.length > 1) pfad = pfad.replace(/\/+$/, '') || '/';
  const klein = pfad.toLowerCase();
  if (ALLE_ROUTEN.includes(klein)) pfad = klein;

  const zielSchema = lokal ? url.protocol : 'https:';
  const zielHost = lokal ? url.host : host.replace(/^www\./, '');
  const ziel = `${zielSchema}//${zielHost}${pfad}${url.search}`;
  if (ziel === url.href) return null;
  // Hinter TLS-terminierendem Proxy kann url.protocol 'http:' sein, obwohl der Client https nutzt
  // (Header cf-visitor / x-forwarded-proto) → dann nur Host/Pfad prüfen, nie auf https umleiten (Schleife).
  if (istHttps && url.protocol === 'http:' && ziel.replace(/^https:/, 'http:') === url.href) return null;
  return new Response(null, { status: 301, headers: { Location: ziel, 'Cache-Control': 'public, max-age=3600' } });
}
