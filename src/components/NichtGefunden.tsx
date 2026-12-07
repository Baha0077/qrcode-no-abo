import { useEffect } from 'react';
import { Link } from 'react-router-dom';

// Anzeige für unbekannte Adressen. Der Worker liefert dazu Status 404 + noindex;
// diese Komponente sorgt dafür, dass Besucher auch im Browser „nicht gefunden“ sehen
// (früher leitete die App still auf die Startseite um).
export default function NichtGefunden() {
  useEffect(() => {
    document.title = 'Seite nicht gefunden | qrcode-no-abo.de';
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 max-w-md w-full text-center">
        <p className="text-5xl font-extrabold text-red-600 mb-2">404</p>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Seite nicht gefunden</h1>
        <p className="text-gray-600 mb-6">
          Diese Adresse gibt es auf qrcode-no-abo.de nicht. Alle QR-Code- und Barcode-Generatoren findest du auf der Startseite.
        </p>
        <Link
          to="/"
          className="inline-block px-5 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
        >
          Zur Startseite
        </Link>
      </div>
    </main>
  );
}
