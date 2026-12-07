import { SEO_SEITEN } from '../seo/inhalte';

interface Props {
  pfad: string;
  lang: string;
}

// Deutscher Fachtext je Seite (Quelle: src/seo/inhalte.ts, dieselben Daten wie im Server-HTML).
// Erzeugt bewusst keine <h1>: die Überschrift der Seite liegt im Header von App.tsx.
export default function SeoInhalt({ pfad, lang }: Props) {
  if (lang !== 'de') return null;
  const seite = SEO_SEITEN[pfad];
  if (!seite) return null;

  return (
    <section
      aria-label="Ratgeber"
      className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8 text-gray-700"
    >
      <p className="text-base leading-relaxed">{seite.einleitung}</p>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">So geht&apos;s</h2>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm leading-relaxed">
          {seite.schritte.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </div>

      {seite.abschnitte.map((a, i) => (
        <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">{a.ueberschrift}</h2>
          <div className="space-y-3 text-sm leading-relaxed">
            {a.absaetze.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
            {a.liste && (
              <ul className="list-disc pl-5 space-y-1">
                {a.liste.map((l, j) => (
                  <li key={j}>{l}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}

      {seite.faq.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Häufige Fragen</h2>
          <div className="space-y-3">
            {seite.faq.map((f, i) => (
              <details key={i} className="group bg-white rounded-xl border border-gray-200 shadow-sm">
                <summary className="cursor-pointer select-none px-5 py-3 text-sm font-medium text-gray-900">
                  {f.frage}
                </summary>
                <p className="px-5 pb-4 text-sm leading-relaxed">{f.antwort}</p>
              </details>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
