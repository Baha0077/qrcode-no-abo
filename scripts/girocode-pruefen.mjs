// Prüfung für src/girocode.ts — Aufruf: node scripts/girocode-pruefen.mjs
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const out = join(mkdtempSync(join(tmpdir(), 'giro-')), 'giro.mjs');
await build({ entryPoints: ['src/girocode.ts'], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
const g = await import(out);

let fehlschlaege = 0;
const pruefe = (text, ok) => { if (!ok) { fehlschlaege++; console.error('FEHLER:', text); } else console.log('ok    ', text); };

pruefe('IBAN DE89 3704 0044 0532 0130 00 gültig', g.istGueltigeIban('DE89 3704 0044 0532 0130 00'));
pruefe('IBAN verfälscht (…3001) ungültig', !g.istGueltigeIban('DE89370400440532013001'));
pruefe('IBAN zu kurz ungültig', !g.istGueltigeIban('DE89'));
pruefe('Betrag 12,34 -> 1234 Cent', g.betragInCent('12,34') === 1234);
pruefe('Betrag 0,01 gültig', g.betragInCent('0,01') === 1);
pruefe('Betrag 0 ungültig', g.betragInCent('0') === null);
pruefe('Betrag 999999999,99 gültig', g.betragInCent('999999999,99') === 99999999999);
pruefe('Betrag 1000000000 ungültig', g.betragInCent('1000000000') === null);
pruefe('Betrag mit 3 Nachkommastellen ungültig', g.betragInCent('1,234') === null);

const r = g.baueGirocode({ name: 'Max Muster', iban: 'de89 3704 0044 0532 0130 00', bic: '', betrag: '12,5', zweck: 'Rechnung 42' });
pruefe('Payload erzeugt', r.payload !== '');
pruefe('Payload exakt', r.payload === 'BCD\n002\n1\nSCT\n\nMax Muster\nDE89370400440532013000\nEUR12.50\n\n\nRechnung 42');
pruefe('Ohne Betrag/Zweck: kein Rest-Zeilenende', g.baueGirocode({ name: 'A', iban: 'DE89370400440532013000', bic: '', betrag: '', zweck: '' }).payload === 'BCD\n002\n1\nSCT\n\nA\nDE89370400440532013000');
pruefe('Falsche IBAN -> kein Payload + Fehler', (x => x.payload === '' && x.fehler.iban)(g.baueGirocode({ name: 'A', iban: 'DE89370400440532013001', bic: '', betrag: '', zweck: '' })));
pruefe('Name leer -> kein Payload', g.baueGirocode({ name: '', iban: 'DE89370400440532013000', bic: '', betrag: '', zweck: '' }).payload === '');
pruefe('Name 71 Zeichen -> Fehler', g.baueGirocode({ name: 'x'.repeat(71), iban: 'DE89370400440532013000', bic: '', betrag: '', zweck: '' }).fehler.name === true);
pruefe('Zweck 141 Zeichen -> Fehler', g.baueGirocode({ name: 'A', iban: 'DE89370400440532013000', bic: '', betrag: '', zweck: 'y'.repeat(141) }).fehler.zweck === true);
pruefe('Über 331 Bytes -> Fehler laenge', g.baueGirocode({ name: 'ü'.repeat(70), iban: 'DE89370400440532013000', bic: '', betrag: '', zweck: 'ü'.repeat(140) }).fehler.laenge === true);

if (fehlschlaege) { console.error(`${fehlschlaege} Prüfung(en) fehlgeschlagen`); process.exit(1); }
console.log('Alle Prüfungen bestanden');
