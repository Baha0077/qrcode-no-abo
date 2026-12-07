// Prüft, dass src/seo/inhalte.ts für '/' + alle Routen (worker/routen.ts) einen vollständigen Eintrag hat
// und dass die Routen zu src/App.tsx ROUTE_MAP passen. Exit 1 bei Fehlern (läuft im Deploy vor dem Build).
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';

const lies = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const pfade = t => [...t.matchAll(/'(\/[a-z0-9-]+)'/g)].map(m => m[1]);

const routen = pfade(lies('worker/routen.ts').split('export const START_KEYWORDS')[0]);
const appBlock = lies('src/App.tsx').split('const ROUTE_MAP')[1].split('};')[0];
const appRouten = pfade(appBlock);
// Daten wirklich laden (inkl. Teildateien), nicht per Textsuche
const gebaut = await build({ entryPoints: [new URL('../src/seo/inhalte.ts', import.meta.url).pathname], bundle: true, write: false, format: 'esm', platform: 'node' });
const { SEO_SEITEN } = await import('data:text/javascript;base64,' + Buffer.from(gebaut.outputFiles[0].text).toString('base64'));
const fehler = [];

for (const r of routen) if (!appRouten.includes(r)) fehler.push(`Route ${r} fehlt in App.tsx ROUTE_MAP`);
for (const r of appRouten) if (!routen.includes(r)) fehler.push(`Route ${r} aus App.tsx fehlt in worker/routen.ts`);
if (routen.length !== 21) fehler.push(`Erwartet 21 Routen, gefunden ${routen.length}`);

for (const p of ['/', ...routen]) {
  const e = SEO_SEITEN[p];
  if (!e) { fehler.push(`SEO_SEITEN-Eintrag fehlt: ${p}`); continue; }
  if (e.pfad !== p) fehler.push(`${p}: pfad stimmt nicht`);
  for (const f of ['titel', 'beschreibung', 'h1', 'einleitung', 'zuletztGeaendert'])
    if (typeof e[f] !== 'string' || !e[f].trim()) fehler.push(`${p}: Feld ${f} leer`);
  for (const f of ['schritte', 'abschnitte', 'faq'])
    if (!Array.isArray(e[f]) || e[f].length === 0) fehler.push(`${p}: Liste ${f} leer`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.zuletztGeaendert || '')) fehler.push(`${p}: zuletztGeaendert nicht YYYY-MM-DD`);
  if ((e.titel || '').length > 60) fehler.push(`${p}: Titel > 60 Zeichen`);
}
for (const p of Object.keys(SEO_SEITEN)) if (p !== '/' && !routen.includes(p)) fehler.push(`SEO_SEITEN hat unbekannten Pfad ${p}`);

if (fehler.length) { console.error('SEO-Prüfung FEHLER:\n- ' + fehler.join('\n- ')); process.exit(1); }
console.log(`SEO-Prüfung ok: ${routen.length + 1} Seiten`);
