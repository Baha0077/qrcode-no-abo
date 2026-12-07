export interface BusinessCardData {
  vorname: string;
  nachname: string;
  position: string;
  firma: string;
  email: string;
  telefon: string;
  mobil: string;
  website: string;
  adresse: string;
  plz: string;
  ort: string;
  linkedin: string;
  notizen: string;
}
// ─── vCard Helpers ───────────────────────────────────────────────────────────

export function generateVCard(data: BusinessCardData): string {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    data.vorname || data.nachname ? `N:${data.nachname};${data.vorname};;;` : '',
    data.vorname || data.nachname ? `FN:${data.vorname} ${data.nachname}`.trim() : '',
    data.firma ? `ORG:${data.firma}` : '',
    data.position ? `TITLE:${data.position}` : '',
    data.email ? `EMAIL;TYPE=INTERNET:${data.email}` : '',
    data.telefon ? `TEL;TYPE=WORK,VOICE:${data.telefon}` : '',
    data.mobil ? `TEL;TYPE=CELL:${data.mobil}` : '',
    data.website ? `URL:${data.website}` : '',
    (data.adresse || data.plz || data.ort)
      ? `ADR;TYPE=WORK:;;${data.adresse};${data.ort};;${data.plz};`
      : '',
    data.linkedin ? `URL;TYPE=LinkedIn:${data.linkedin}` : '',
    data.notizen ? `NOTE:${data.notizen}` : '',
    'END:VCARD'
  ].filter(line => line !== '').join('\n');
}

export function generateOutlookVCard(data: BusinessCardData): string {
  const lines = ['BEGIN:VCARD', 'VERSION:2.1'];
  if (data.vorname || data.nachname) {
    lines.push(`N:${data.nachname};${data.vorname};;;`);
    lines.push(`FN:${data.vorname} ${data.nachname}`.trim());
  }
  if (data.firma) lines.push(`ORG:${data.firma}`);
  if (data.position) lines.push(`TITLE:${data.position}`);
  if (data.email) lines.push(`EMAIL;TYPE=INTERNET:${data.email}`);
  if (data.telefon) lines.push(`TEL;TYPE=WORK;VOICE:${data.telefon}`);
  if (data.mobil) lines.push(`TEL;TYPE=CELL:${data.mobil}`);
  if (data.website) lines.push(`URL:${data.website}`);
  if (data.adresse || data.plz || data.ort) {
    lines.push(`ADR;TYPE=WORK:;;${data.adresse};${data.ort};;${data.plz};`);
  }
  if (data.linkedin) lines.push(`URL;TYPE=LinkedIn:${data.linkedin}`);
  if (data.notizen) lines.push(`NOTE:${data.notizen}`);
  lines.push('END:VCARD');
  return lines.join('\r\n');
}

export function generateCompactVCard(data: BusinessCardData): string {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    data.vorname || data.nachname ? `N:${data.nachname};${data.vorname};;;` : '',
    data.vorname || data.nachname ? `FN:${data.vorname} ${data.nachname}`.trim() : '',
    data.firma ? `ORG:${data.firma}` : '',
    data.telefon ? `TEL;TYPE=WORK,VOICE:${data.telefon}` : (data.mobil ? `TEL;TYPE=CELL:${data.mobil}` : ''),
    data.email ? `EMAIL;TYPE=INTERNET:${data.email}` : '',
    'END:VCARD'
  ].filter(line => line !== '').join('\n');
}
