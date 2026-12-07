import { AlertTriangle } from 'lucide-react';

// Sichtbarer Hinweis, wenn ein Sprach- oder Text-Paket nicht nachgeladen werden konnte.
// Zweisprachig, weil die gewünschte Sprache ja gerade fehlt.
export default function LadeFehlerHinweis() {
  return (
    <div role="alert" className="sticky top-0 z-50 bg-amber-100 border-b border-amber-300 text-amber-900 px-4 py-3 text-sm flex flex-wrap items-center justify-center gap-3">
      <AlertTriangle className="w-5 h-5 flex-shrink-0" />
      <span>Sprache konnte nicht geladen werden. / Could not load the language.</span>
      <button
        onClick={() => window.location.reload()}
        className="px-3 py-1 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 cursor-pointer"
      >
        Neu laden / Reload
      </button>
    </div>
  );
}
