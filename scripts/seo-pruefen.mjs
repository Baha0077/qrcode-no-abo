// Prüft die SEO-Daten (deutsch + englisch), die Worker-Routen und die App-Routen. Exit 1 bei Fehlern
// (läuft im Deploy vor dem Build, siehe .github/workflows/deploy.yml).
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';

const wurzel = new URL('../', import.meta.url).pathname;
const lies = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const pfade = t => [...t.matchAll(/'(\/[a-z0-9-]+)'/g)].map(m => m[1]);

// Daten und Routen wirklich laden (inkl. Teildateien), nicht per Textsuche
const gebaut = await build({
  stdin: {
    contents: `export { SEO_SEITEN } from './src/seo/inhalte';
export { SEO_SEITEN_EN } from './src/seo/en';
export { DE_ZU_EN, EN_ZU_DE, RATGEBER_PFADE } from './src/seo/sprachpfade';
export { QR_ROUTES, BARCODE_ROUTES, RATGEBER_ROUTES, ALLE_ROUTEN, EN_ROUTEN } from './worker/routen';`,
    resolveDir: wurzel,
  },
  bundle: true, write: false, format: 'esm', platform: 'node',
});
const { SEO_SEITEN, SEO_SEITEN_EN, DE_ZU_EN, EN_ZU_DE, RATGEBER_PFADE, QR_ROUTES, BARCODE_ROUTES, RATGEBER_ROUTES, ALLE_ROUTEN, EN_ROUTEN } =
  await import('data:text/javascript;base64,' + Buffer.from(gebaut.outputFiles[0].text).toString('base64'));
const fehler = [];

// ── Routen: Worker ↔ tabs.ts ROUTE_MAP ──
const generatorRouten = [...QR_ROUTES, ...BARCODE_ROUTES];
const appBlock = lies('src/tabs.ts').split('const ROUTE_MAP')[1].split('};')[0];
const appRouten = pfade(appBlock);
for (const r of appRouten) if (!ALLE_ROUTEN.includes(r)) fehler.push(`Generator-Route ${r} (tabs.ts ROUTE_MAP) hat keine Worker-Route (worker/routen.ts)`);
for (const r of generatorRouten) if (!appRouten.includes(r)) fehler.push(`Route ${r} fehlt in tabs.ts ROUTE_MAP`);
for (const r of RATGEBER_ROUTES) if (appRouten.includes(r)) fehler.push(`Ratgeber ${r} darf nicht in ROUTE_MAP stehen (eigene Komponente)`);

// ── Pflichtfelder je Seite ──
function pruefeSeite(p, e, sprache) {
  if (e.pfad !== p) fehler.push(`${p}: pfad stimmt nicht`);
  for (const f of ['titel', 'beschreibung', 'h1', 'einleitung', 'zuletztGeaendert'])
    if (typeof e[f] !== 'string' || !e[f].trim()) fehler.push(`${p}: Feld ${f} leer`);
  for (const f of ['schritte', 'abschnitte', 'faq'])
    if (!Array.isArray(e[f]) || e[f].length === 0) fehler.push(`${p}: Liste ${f} leer`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.zuletztGeaendert || '')) fehler.push(`${p}: zuletztGeaendert nicht YYYY-MM-DD`);
  if ((e.titel || '').length > 60) fehler.push(`${p}: Titel > 60 Zeichen (${e.titel.length})`);
  const b = (e.beschreibung || '').length;
  if (sprache === 'en' && (b < 140 || b > 160)) fehler.push(`${p}: Beschreibung ${b} Zeichen (erwartet 140–160)`);
  if (typeof e.keywords !== 'string' || !e.keywords.trim()) fehler.push(`${p}: Feld keywords fehlt`);
  if ('gegenstueck' in e) fehler.push(`${p}: Feld gegenstueck ist abgeschafft (Gegenstück nur aus sprachpfade.ts)`);
  if ((e.sprache ?? 'de') !== sprache) fehler.push(`${p}: Feld sprache ist '${e.sprache}', erwartet '${sprache}'`);
}
for (const p of ['/', ...ALLE_ROUTEN]) {
  const e = SEO_SEITEN[p];
  if (!e) { fehler.push(`SEO_SEITEN-Eintrag fehlt: ${p}`); continue; }
  pruefeSeite(p, e, 'de');
}
for (const p of Object.keys(SEO_SEITEN)) if (p !== '/' && !ALLE_ROUTEN.includes(p)) fehler.push(`SEO_SEITEN hat Pfad ohne Worker-Route: ${p}`);
if (JSON.stringify([...RATGEBER_PFADE].sort()) !== JSON.stringify([...RATGEBER_ROUTES].sort()))
  fehler.push(`RATGEBER_PFADE (sprachpfade.ts) weicht von den Ratgeber-Daten ab: ${RATGEBER_PFADE} <> ${RATGEBER_ROUTES}`);
for (const p of RATGEBER_ROUTES) if (DE_ZU_EN[p]) fehler.push(`${p}: Ratgeber hat bewusst kein Gegenstück`);
for (const [p, e] of Object.entries(SEO_SEITEN)) {
  if (e.kategorie !== 'ratgeber' && e.verwandt) fehler.push(`${p}: verwandt nur bei Ratgebern`);
  for (const v of e.verwandt ?? []) if (!SEO_SEITEN[v] || SEO_SEITEN[v].kategorie === 'ratgeber') fehler.push(`${p}: verwandt ${v} ist keine Generator-Seite`);
}

for (const [p, e] of Object.entries(SEO_SEITEN_EN)) {
  pruefeSeite(p, e, 'en');
  if (p !== '/en' && !p.startsWith('/en/')) fehler.push(`${p}: englische Seite liegt nicht unter /en`);
}
for (const p of EN_ROUTEN) if (!SEO_SEITEN_EN[p]) fehler.push(`SEO_SEITEN_EN-Eintrag fehlt: ${p}`);

// ── Gegenstücke: nur aus sprachpfade.ts, beide Seiten brauchen Daten ──
for (const [de, en] of Object.entries(DE_ZU_EN)) {
  if (!SEO_SEITEN[de]) fehler.push(`DE_ZU_EN: deutsche Seite fehlt: ${de}`);
  if (!SEO_SEITEN_EN[en]) fehler.push(`DE_ZU_EN: englische Seite fehlt: ${en}`);
}
for (const p of Object.keys(SEO_SEITEN_EN)) if (!EN_ZU_DE[p]) fehler.push(`${p}: englische Seite ohne Eintrag in DE_ZU_EN`);

if (fehler.length) { console.error('SEO-Prüfung FEHLER:\n- ' + fehler.join('\n- ')); process.exit(1); }
console.log(`SEO-Prüfung ok: ${Object.keys(SEO_SEITEN).length} deutsche + ${Object.keys(SEO_SEITEN_EN).length} englische Seiten, ${generatorRouten.length} Generator-Routen, ${RATGEBER_ROUTES.length} Ratgeber`);
