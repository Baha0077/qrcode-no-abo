import { de } from './de';
import type { Translations, LangCode } from '../i18n';

// Deutsch (Standardsprache) liegt im Haupt-Paket, alle anderen Sprachen werden erst bei Bedarf nachgeladen.
export { de };

type Lader = () => Promise<Translations>;

const LADER: Record<Exclude<LangCode, 'de'>, Lader> = {
  en: () => import('./en').then(m => m.en),
  fr: () => import('./fr').then(m => m.fr),
  es: () => import('./es').then(m => m.es),
  it: () => import('./it').then(m => m.it),
  pt: () => import('./pt').then(m => m.pt),
  nl: () => import('./nl').then(m => m.nl),
  pl: () => import('./pl').then(m => m.pl),
  cs: () => import('./cs').then(m => m.cs),
  sv: () => import('./sv').then(m => m.sv),
  da: () => import('./da').then(m => m.da),
  no: () => import('./no').then(m => m.no),
  fi: () => import('./fi').then(m => m.fi),
  el: () => import('./el').then(m => m.el),
  hu: () => import('./hu').then(m => m.hu),
  ro: () => import('./ro').then(m => m.ro),
  bg: () => import('./bg').then(m => m.bg),
  hr: () => import('./hr').then(m => m.hr),
  sk: () => import('./sk').then(m => m.sk),
  sl: () => import('./sl').then(m => m.sl),
  et: () => import('./et').then(m => m.et),
  lv: () => import('./lv').then(m => m.lv),
  lt: () => import('./lt').then(m => m.lt),
  tr: () => import('./tr').then(m => m.tr),
  ru: () => import('./ru').then(m => m.ru),
};

const geladen: Partial<Record<LangCode, Translations>> = { de };

export function bereitsGeladen(code: LangCode): Translations | undefined {
  return geladen[code];
}

export async function ladeSprache(code: LangCode): Promise<Translations> {
  const vorhanden = geladen[code];
  if (vorhanden) return vorhanden;
  const t = await LADER[code as Exclude<LangCode, 'de'>]();
  geladen[code] = t;
  return t;
}
