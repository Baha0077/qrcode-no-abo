import { ALLE_ROUTEN } from './routen';
import { render404, renderSeite } from './seiten-html';
import { llmsTxt, sitemapXml } from './sitemap';
import { pruefeWeiterleitung } from './weiterleitungen';

interface Env {
  COUNTER: KVNamespace;
  ASSETS: Fetcher;
}

const BOT_AGENTS = [
  'googlebot', 'bingbot', 'yandexbot', 'duckduckbot', 'slurp', 'baiduspider',
  'facebookexternalhit', 'twitterbot', 'linkedinbot', 'whatsapp', 'telegrambot',
  'discordbot', 'pinterestbot', 'redditbot',
  'oai-searchbot', 'claudebot', 'perplexitybot', 'chatgpt', 'gptbot',
  'applebot', 'semrushbot', 'ahrefsbot', 'mj12bot',
];

function isBot(userAgent: string): boolean {
  const ua = userAgent.toLowerCase();
  return BOT_AGENTS.some(bot => ua.includes(bot));
}

const SECURITY_HEADERS: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "frame-ancestors 'none'",
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

// Response kann immutable sein (ASSETS/HTMLRewriter) → Kopie erzeugen
function withSecurityHeaders(response: Response): Response {
  const res = new Response(response.body, response);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) res.headers.set(k, v);
  // HTML-Antworten setzen ihr Cache-Control selbst (seiten-html.ts); Fallback: nie cachen.
  if ((res.headers.get('Content-Type') || '').includes('text/html') && !res.headers.has('Cache-Control')) {
    res.headers.set('Cache-Control', 'no-store');
  }
  return res;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    return withSecurityHeaders(await handleRequest(request, env));
  },
};

// Whitelist fuer den Per-Typ-Zaehler — muss TabType in src/App.tsx entsprechen
const VALID_QR_TYPES = new Set([
  'visitenkarte', 'link', 'google-review', 'wifi', 'email', 'kalender',
  'sms', 'telefon', 'whatsapp', 'instagram', 'tiktok', 'facebook',
  'youtube', 'linkedin', 'twitter',
  'ean13', 'ean8', 'upca', 'code128', 'code39', 'itf14',
]);

async function handleRequest(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const umleitung = pruefeWeiterleitung(request, url);
    if (umleitung) return umleitung;
    const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

    // API endpoints first (before bot check)

    // Stats API: GET /api/stats - Downloads, Besucher, je-Typ + "Erzeugt"-Metrik
    if (url.pathname === '/api/stats' && request.method === 'GET') {
      const typeList = [...VALID_QR_TYPES];
      const [qrCount, visitors, genTotal, ...counts] = await Promise.all([
        env.COUNTER.get('total'),
        env.COUNTER.get('visitors'),
        env.COUNTER.get('gen:total'),
        ...typeList.map(t => env.COUNTER.get(`type:${t}`)),
        ...typeList.map(t => env.COUNTER.get(`gen:${t}`)),
      ]);
      const types: Record<string, number> = {};
      const generated: Record<string, number> = { total: parseInt(genTotal || '0', 10) };
      typeList.forEach((t, i) => {
        const n = parseInt(counts[i] || '0', 10);
        if (n > 0) types[t] = n;
        const g = parseInt(counts[typeList.length + i] || '0', 10);
        if (g > 0) generated[t] = g;
      });
      return new Response(JSON.stringify({
        qrCodes: parseInt(qrCount || '0', 10),
        visitors: parseInt(visitors || '0', 10),
        types,
        generated,
      }), { headers });
    }

    // Counter API: GET /api/counter - get QR count
    if (url.pathname === '/api/counter' && request.method === 'GET') {
      const count = await env.COUNTER.get('total') || '0';
      return new Response(JSON.stringify({ count: parseInt(count, 10) }), { headers });
    }

    // Abuse protection for counter increment endpoints
    // Applied to POST /api/counter and POST /api/visitor
    const isIncrementEndpoint =
      (url.pathname === '/api/counter' || url.pathname === '/api/visitor') &&
      request.method === 'POST';

    // Body einmal lesen (Stream!) — vor dem Rate-Limit, damit 'generated'
    // ein eigenes Kontingent bekommt; alte Clients ohne Body -> {}
    let counterBody: { type?: string; event?: string } = {};
    if (url.pathname === '/api/counter' && request.method === 'POST') {
      try { counterBody = await request.json(); } catch { /* kein/ungueltiger Body */ }
      if (counterBody === null || typeof counterBody !== 'object') counterBody = {};
    }

    if (isIncrementEndpoint) {
      // 1) Bot filter: swallow silently (return 200 OK, no increment)
      const counterUA = request.headers.get('user-agent') || '';
      if (isBot(counterUA)) {
        return new Response(JSON.stringify({ count: 0, skipped: 'bot' }), { headers });
      }

      // 2) Referer check: only allow requests originating from qrcode-no-abo.de
      const referer = request.headers.get('referer') || '';
      if (!referer.includes('qrcode-no-abo.de')) {
        return new Response(
          JSON.stringify({ error: 'forbidden', reason: 'invalid_referer' }),
          { status: 403, headers }
        );
      }

      // 3) IP-based rate limit via KV (100/day per IP, per endpoint).
      // COUNTER KV is already set up, so reuse it with a dedicated key prefix.
      try {
        const clientIp =
          request.headers.get('cf-connecting-ip') ||
          request.headers.get('x-forwarded-for') ||
          'unknown';
        // Hash IP so we do not store raw addresses in KV
        const date = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
        // 'generated' bekommt ein eigenes 100er-Tageskontingent, damit
        // Formular-Durchklicker hinter Shared-IPs die Download-Zaehlung
        // nicht verdraengen (Spec B1)
        const eventSuffix = counterBody.event === 'generated' ? ':gen' : '';
        const hashInput = `${clientIp}|${date}|${url.pathname}${eventSuffix}`;
        const hashBuf = await crypto.subtle.digest(
          'SHA-256',
          new TextEncoder().encode(hashInput)
        );
        const hashHex = Array.from(new Uint8Array(hashBuf))
          .map(b => b.toString(16).padStart(2, '0'))
          .join('')
          .slice(0, 32);
        const rlKey = `rl:${hashHex}`;
        const currentCountStr = await env.COUNTER.get(rlKey);
        const currentCount = parseInt(currentCountStr || '0', 10);
        if (currentCount >= 100) {
          return new Response(
            JSON.stringify({ error: 'rate_limited', reason: 'daily_limit' }),
            { status: 429, headers }
          );
        }
        // Fire-and-forget increment with 1-day TTL
        await env.COUNTER.put(rlKey, String(currentCount + 1), {
          expirationTtl: 86400,
        });
      } catch {
        // If KV is unavailable for rate-limit tracking, fall through
        // to still honour the Referer + bot checks already performed above.
      }
    }

    // Counter API: POST /api/counter - {type?, event?: 'generated'}
    // 'generated' = anonyme "Erzeugt"-Metrik (gen:*), sonst Download-Zaehlung (total/type:*)
    if (url.pathname === '/api/counter' && request.method === 'POST') {
      const type = counterBody.type || '';
      const validType = VALID_QR_TYPES.has(type);
      if (counterBody.event === 'generated') {
        const genTotal = parseInt(await env.COUNTER.get('gen:total') || '0', 10);
        await env.COUNTER.put('gen:total', String(genTotal + 1));
        if (validType) {
          const n = parseInt(await env.COUNTER.get(`gen:${type}`) || '0', 10);
          await env.COUNTER.put(`gen:${type}`, String(n + 1));
        }
        return new Response(JSON.stringify({ ok: true }), { headers });
      }
      const current = parseInt(await env.COUNTER.get('total') || '0', 10);
      const next = current + 1;
      await env.COUNTER.put('total', String(next));
      if (validType) {
        const typeKey = `type:${type}`;
        const typeCount = parseInt(await env.COUNTER.get(typeKey) || '0', 10);
        await env.COUNTER.put(typeKey, String(typeCount + 1));
      }
      return new Response(JSON.stringify({ count: next }), { headers });
    }

    // Visitor API: POST /api/visitor - increment visitor count (called once per session)
    if (url.pathname === '/api/visitor' && request.method === 'POST') {
      const current = parseInt(await env.COUNTER.get('visitors') || '0', 10);
      const next = current + 1;
      await env.COUNTER.put('visitors', String(next));
      return new Response(JSON.stringify({ count: next }), { headers });
    }

    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
    }

    // Seiten-HTML: für alle Besucher (Bot oder Mensch) dieselbe Fassung
    if (request.method === 'GET' || request.method === 'HEAD') {
      const pfad = url.pathname;
      if (pfad === '/' || ALLE_ROUTEN.includes(pfad)) return renderSeite(request, env, pfad);
      if (pfad === '/sitemap.xml') {
        return new Response(sitemapXml(), { headers: { 'Content-Type': 'application/xml;charset=UTF-8', 'Cache-Control': 'public, max-age=300' } });
      }
      if (pfad === '/llms.txt') {
        return new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain;charset=UTF-8', 'Cache-Control': 'public, max-age=300' } });
      }
      const letztes = pfad.slice(pfad.lastIndexOf('/') + 1);
      const istDatei = letztes.includes('.');
      const istApi = pfad.startsWith('/api/');
      if (!istDatei && !istApi) return render404(request, env);
    }

    // Statische Dateien (Assets) — fehlende Datei = 404 (not_found_handling = none)
    return env.ASSETS.fetch(request);
}
