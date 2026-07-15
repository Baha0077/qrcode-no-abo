// iCal (RFC 5545) Payload für den QR-Typ "Kalender-Termin".
// Bewusste Abweichungen (Spec 2026-07-15): kein UID/DTSTAMP, kein 75-Oktett-Folding,
// floating time ohne TZID — praxisüblich bei QR-Kalender-Generatoren, hält den QR klein.

export interface CalendarEventFields {
  title: string;
  allDay: boolean;
  start: string; // Value aus <input type="datetime-local"> bzw. type="date"
  end: string;
  location: string;
  description: string;
}

// Reihenfolge verbindlich: Newlines normalisieren, Backslash ZUERST, dann ; und , dann \n
export function escapeIcalText(text: string): string {
  return text
    .replace(/\r\n?|\n/g, '\n')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const DATETIME_RE = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/;

// datetime-local liefert YYYY-MM-DDTHH:mm (teils mit :ss) → YYYYMMDDTHHMMSS, sonst ''
function toIcalDateTime(value: string): string {
  const m = DATETIME_RE.exec(value);
  if (!m) return '';
  return `${m[1]}${m[2]}${m[3]}T${m[4]}${m[5]}${m[6] ?? '00'}`;
}

function toIcalDate(value: string): string {
  const m = DATE_RE.exec(value);
  if (!m) return '';
  return `${m[1]}${m[2]}${m[3]}`;
}

// Kalenderkorrektes +1 (Monats-/Jahreswechsel via Date-Überlauf)
function nextDayIcal(value: string): string {
  const m = DATE_RE.exec(value)!;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + 1);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
}

export function buildCalendarEvent(f: CalendarEventFields): string {
  if (!f.title) return '';
  const lines: string[] = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT'];
  lines.push(`SUMMARY:${escapeIcalText(f.title)}`);
  if (f.allDay) {
    const start = toIcalDate(f.start);
    if (!start) return '';
    // DTEND ist per RFC exklusiv. Ende leer/ungültig/vor Start → wie "ohne Ende" = Starttag.
    const endValid = DATE_RE.test(f.end) && f.end >= f.start;
    lines.push(`DTSTART;VALUE=DATE:${start}`);
    lines.push(`DTEND;VALUE=DATE:${nextDayIcal(endValid ? f.end : f.start)}`);
  } else {
    const start = toIcalDateTime(f.start);
    if (!start) return '';
    lines.push(`DTSTART:${start}`);
    const end = toIcalDateTime(f.end);
    // Ende nur wenn gültig und nach Start (ISO-Strings sind lexikographisch vergleichbar)
    if (end && f.end > f.start) lines.push(`DTEND:${end}`);
  }
  if (f.location) lines.push(`LOCATION:${escapeIcalText(f.location)}`);
  if (f.description) lines.push(`DESCRIPTION:${escapeIcalText(f.description)}`);
  lines.push('END:VEVENT', 'END:VCALENDAR');
  return lines.join('\r\n');
}
