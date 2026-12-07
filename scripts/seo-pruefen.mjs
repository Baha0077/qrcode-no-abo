// Prüft, dass src/seo/inhalte.ts für '/' + alle Routen (worker/routen.ts) einen vollständigen Eintrag hat
// und dass die Routen zu src/App.tsx ROUTE_MAP passen. Exit 1 bei Fehlern (läuft im Deploy vor dem Build).
import { readFileSync } from 'node:fs';

const lies = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const pfade = t => [...t.matchAll(/'(\/[a-z0-9-]+)'/g)].map(m => m[1]);

const routen = pfade(lies('worker/routen.ts').split('export const START_KEYWORDS')[0]);
const appBlock = lies('src/App.tsx').split('const ROUTE_MAP')[1].split('};')[0];
const appRouten = pfade(appBlock);
const inhalte = lies('src/seo/inhalte.ts');
const fehler = [];

for (const r of routen) if (!appRouten.includes(r)) fehler.push(`Route ${r} fehlt in App.tsx ROUTE_MAP`);
for (const r of appRouten) if (!routen.includes(r)) fehler.push(`Route ${r} aus App.tsx fehlt in worker/routen.ts`);
if (routen.length !== 21) fehler.push(`Erwartet 21 Routen, gefunden ${routen.length}`);

for (const p of ['/', ...routen]) {
  const m = inhalte.match(new RegExp(`^\\s*'${p}'\\s*:\\s*\\{([\\s\\S]*?)^\\s{2}\\},?\\s*$`, 'm'));
  if (!m) { fehler.push(`SEO_SEITEN-Eintrag fehlt: ${p}`); continue; }
  const b = m[1];
  if (!b.includes(`pfad: '${p}'`)) fehler.push(`${p}: pfad stimmt nicht`);
  for (const f of ['kategorie', 'titel', 'beschreibung', 'h1', 'einleitung', 'schritte', 'abschnitte', 'faq', 'zuletztGeaendert'])
    if (!new RegExp(`\\b${f}\\s*:`).test(b)) fehler.push(`${p}: Feld ${f} fehlt`);
  if (!/zuletztGeaendert:\s*'\d{4}-\d{2}-\d{2}'/.test(b)) fehler.push(`${p}: zuletztGeaendert nicht YYYY-MM-DD`);
}

if (fehler.length) { console.error('SEO-Prüfung FEHLER:\n- ' + fehler.join('\n- ')); process.exit(1); }
console.log(`SEO-Prüfung ok: ${routen.length + 1} Seiten`);
