// Gemeinsamer Vertrag für SEO-Inhalte — EINE Quelle für Worker (Server-HTML) und React-App.
// Worker importiert SEO_SEITEN aus ./inhalte und rendert daraus Titel, Meta, JSON-LD und den
// statischen Inhaltsblock; die App zeigt denselben Inhalt per <SeoInhalt pfad=... /> an.

export interface SeoAbschnitt {
  ueberschrift: string;          // wird als <h2> ausgegeben
  absaetze: string[];            // reiner Text, kein HTML
  liste?: string[];              // optionale Aufzählung unter den Absätzen
}

export interface SeoFaq {
  frage: string;
  antwort: string;               // reiner Text, kein HTML
}

export interface SeoSeite {
  pfad: string;                  // '/' oder z. B. '/ean-13-barcode-generator'
  kategorie: 'start' | 'qr' | 'barcode' | 'ratgeber';   // ratgeber = reine Textseite ohne Generator
  titel: string;                 // <title>, max. ~60 Zeichen, ohne Suffix " | qrcode-no-abo.de"
  beschreibung: string;          // meta description, 140–160 Zeichen
  h1: string;
  einleitung: string;            // 1–2 Sätze direkt unter der H1
  schritte: string[];            // „So geht's“ — 3–5 Schritte (für HowTo-Abschnitt)
  abschnitte: SeoAbschnitt[];    // eigener Fachtext je Seite
  faq: SeoFaq[];                 // 4–6 seitenspezifische Fragen
  zuletztGeaendert: string;      // ISO-Datum YYYY-MM-DD, wird in die Sitemap übernommen
  sprache?: 'de' | 'en';         // fehlt = 'de'
  keywords?: string;             // meta keywords (kommagetrennt); fehlt = kein Keywords-Tag
  verwandt?: string[];           // nur Ratgeber: Pfade passender Generator-Seiten (Links am Seitenende)
}
