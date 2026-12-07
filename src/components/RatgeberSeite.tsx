import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { QrCode } from 'lucide-react';
import { RATGEBER_PFADE } from '../seo/sprachpfade';
import { useSeoSeite } from '../useSeoSeite';
import type { SeoSeite } from '../seo/typen';
import SeoInhalt from './SeoInhalt';
import LadeFehlerHinweis from './LadeFehlerHinweis';

export const istRatgeberPfad = (pfad: string): boolean => RATGEBER_PFADE.includes(pfad);

function LinkListe({ titel, pfade, texte }: { titel: string; pfade: string[]; texte: Record<string, SeoSeite> }) {
  if (pfade.length === 0) return null;
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <h2 className="text-lg font-semibold text-gray-900 mb-3">{titel}</h2>
      <ul className="space-y-1.5 text-sm">
        {pfade.map(p => (
          <li key={p}>
            <Link to={p} className="text-red-600 hover:text-red-700 hover:underline font-medium">
              {texte[p].h1}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Schlanke Seite für Ratgeber-Texte ohne Generator (Kopf wie die App, Fachtext aus den SEO-Daten, Links aus `verwandt`).
export default function RatgeberSeite({ pfad }: { pfad: string }) {
  const { seite, texte, fehler } = useSeoSeite(pfad, 'de');

  useEffect(() => {
    document.documentElement.lang = 'de';
    if (seite) document.title = `${seite.titel} | qrcode-no-abo.de`;
  }, [seite]);

  if (fehler) return <LadeFehlerHinweis />;
  if (!seite || !texte) return null;
  const generatoren = (seite.verwandt ?? []).filter(p => texte[p]);
  const andere = RATGEBER_PFADE.filter(p => p !== pfad && texte[p]);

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
        <SeoInhalt seite={seite} />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-10 space-y-6">
          <LinkListe titel="Passende Generatoren" pfade={generatoren} texte={texte} />
          <LinkListe titel="Weitere Ratgeber" pfade={andere} texte={texte} />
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
