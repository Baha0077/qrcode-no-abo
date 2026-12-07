// GiroCode / EPC-QR-Code (EPC069-12, Version 002) — reine Funktionen, keine UI-Abhängigkeit.

export interface GirocodeEingabe {
  name: string;      // Empfänger, Pflicht, max. 70 Zeichen
  iban: string;      // Pflicht
  bic: string;       // optional (bei Version 002 im SEPA-Raum leer erlaubt)
  betrag: string;    // optional, z. B. "12,34" oder "12.34"
  zweck: string;     // Verwendungszweck, optional, max. 140 Zeichen
}

export type GirocodeFehler = Partial<Record<'name' | 'iban' | 'bic' | 'betrag' | 'zweck' | 'laenge', true>>;

export interface GirocodeErgebnis {
  payload: string;           // leer, solange etwas fehlt oder ungültig ist
  fehler: GirocodeFehler;    // Felder mit nicht leerem, aber ungültigem Inhalt (name/iban leer: kein Fehler, nur kein Payload)
}

export const EPC_MAX_BYTES = 331;
export const EPC_MAX_NAME = 70;
export const EPC_MAX_ZWECK = 140;

export function normalisiereIban(roh: string): string {
  return roh.replace(/\s+/g, '').toUpperCase();
}

// IBAN-Prüfsumme nach ISO 7064 (mod 97-10), ohne BigInt: Rest stückweise
export function istGueltigeIban(roh: string): boolean {
  const iban = normalisiereIban(roh);
  if (!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(iban)) return false;
  const umgestellt = iban.slice(4) + iban.slice(0, 4);
  let rest = 0;
  for (const zeichen of umgestellt) {
    const wert = zeichen >= 'A' ? String(zeichen.charCodeAt(0) - 55) : zeichen;
    for (const ziffer of wert) rest = (rest * 10 + Number(ziffer)) % 97;
  }
  return rest === 1;
}

// Betrag in Cent (ganzzahlig) oder null, wenn ungültig. Komma oder Punkt als Dezimaltrenner, 0,01 … 999.999.999,99
export function betragInCent(roh: string): number | null {
  const text = roh.trim().replace(/\s+/g, '');
  if (!/^\d+([.,]\d{1,2})?$/.test(text)) return null;
  const [euro, cent = ''] = text.split(/[.,]/);
  const gesamt = Number(euro) * 100 + Number((cent + '00').slice(0, 2));
  return gesamt >= 1 && gesamt <= 99999999999 ? gesamt : null;
}

function formatiereBetrag(cent: number): string {
  const euro = Math.floor(cent / 100);
  const rest = String(cent % 100).padStart(2, '0');
  return `EUR${euro}.${rest}`;
}

export function baueGirocode(e: GirocodeEingabe): GirocodeErgebnis {
  const fehler: GirocodeFehler = {};
  const name = e.name.trim();
  const iban = normalisiereIban(e.iban);
  const bic = e.bic.replace(/\s+/g, '').toUpperCase();
  const zweck = e.zweck.trim();
  const betragText = e.betrag.trim();

  if (name.length > EPC_MAX_NAME) fehler.name = true;
  if (iban && !istGueltigeIban(iban)) fehler.iban = true;
  if (bic && !/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(bic)) fehler.bic = true;
  const cent = betragText ? betragInCent(betragText) : null;
  if (betragText && cent === null) fehler.betrag = true;
  if (zweck.length > EPC_MAX_ZWECK) fehler.zweck = true;

  if (!name || !iban || Object.keys(fehler).length > 0) return { payload: '', fehler };

  // Zeilen 1–11: Tag, Version, Zeichensatz (1 = UTF-8), Kennung, BIC, Name, IBAN, Betrag,
  // Purpose (leer), strukturierte Referenz (leer), unstrukturierter Verwendungszweck
  const zeilen = [
    'BCD', '002', '1', 'SCT', bic, name, iban,
    cent !== null ? formatiereBetrag(cent) : '',
    '', '', zweck,
  ];
  const payload = zeilen.join('\n').replace(/\n+$/, '');
  if (new TextEncoder().encode(payload).length > EPC_MAX_BYTES) {
    return { payload: '', fehler: { ...fehler, laenge: true } };
  }
  return { payload, fehler };
}
