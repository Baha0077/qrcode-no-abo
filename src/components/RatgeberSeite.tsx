import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { QrCode } from 'lucide-react';
import { SEO_SEITEN } from '../seo/inhalte';
import SeoInhalt from './SeoInhalt';

// Passende Generatoren je Ratgeber (nur Pfade; Linktexte kommen aus den SEO-Daten, unbekannte Pfade werden übersprungen)
const PASSENDE_GENERATOREN: Record<string, string[]> = {
  '/qr-code-ohne-abo': ['/link-qr-code', '/wifi-qr-code', '/visitenkarten-qr-code'],
  '/statischer-vs-dynamischer-qr-code': ['/link-qr-code', '/pdf-qr-code', '/visitenkarten-qr-code'],
  '/qr-code-groesse-drucken': ['/link-qr-code', '/wifi-qr-code', '/speisekarte-qr-code'],
  '/ean-nummer-beantragen': ['/ean-13-barcode-generator', '/ean-8-barcode-generator', '/upc-a-barcode-generator'],
};

export const istRatgeberPfad = (pfad: string): boolean => SEO_SEITEN[pfad]?.kategorie === 'ratgeber';

function LinkListe({ titel, pfade }: { titel: string; pfade: string[] }) {
  if (pfade.length === 0) return null;
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <h2 className="text-lg font-semibold text-gray-900 mb-3">{titel}</h2>
      <ul className="space-y-1.5 text-sm">
        {pfade.map(p => (
          <li key={p}>
            <Link to={p} className="text-red-600 hover:text-red-700 hover:underline font-medium">
              {SEO_SEITEN[p].h1}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Schlanke Seite für Ratgeber-Texte ohne Generator (Kopf wie die App, Fachtext aus src/seo/inhalte-neu.ts).
export default function RatgeberSeite({ pfad }: { pfad: string }) {
  const seite = SEO_SEITEN[pfad];

  useEffect(() => {
    document.documentElement.lang = 'de';
    if (seite) document.title = `${seite.titel} | qrcode-no-abo.de`;
  }, [seite]);

  if (!seite) return null;
  const generatoren = (PASSENDE_GENERATOREN[pfad] ?? []).filter(p => SEO_SEITEN[p]);
  const andere = Object.values(SEO_SEITEN).filter(s => s.kategorie === 'ratgeber' && s.pfad !== pfad).map(s => s.pfad);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <Link to="/" className="inline-flex items-center gap-2 text-white/90 hover:text-white font-semibold text-sm mb-3">
            <QrCode className="w-5 h-5" />
            qrcode-no-abo.de
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{seite.h1}</h1>
        </div>
      </header>
      <main className="flex-1 w-full">
        <SeoInhalt pfad={pfad} lang="de" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-10 space-y-6">
          <LinkListe titel="Passende Generatoren" pfade={generatoren} />
          <LinkListe titel="Weitere Ratgeber" pfade={andere} />
          <Link
            to="/"
            className="inline-block px-5 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            Zur Startseite
          </Link>
        </div>
      </main>
    </div>
  );
}
