import type { SeoSeite } from './typen';

export const SEO_BARCODE_2: Record<string, SeoSeite> = {
  '/itf-14-barcode-generator': {
    pfad: '/itf-14-barcode-generator',
    keywords: 'itf-14 generator, itf14 barcode, itf-14 erstellen, versandkarton barcode',
    kategorie: 'barcode',
    titel: 'ITF-14 Barcode Generator – GTIN-14 für Kartons',
    beschreibung: 'ITF-14 Barcode für Umkartons und Handelseinheiten erstellen: 13 Ziffern eingeben, Prüfziffer wird berechnet. Kostenlos, ohne Abo, PNG oder SVG.',
    h1: 'ITF-14 Barcode Generator (GTIN-14)',
    einleitung: 'Der ITF-14 kennzeichnet Umkartons, Sammelverpackungen und Handelseinheiten mit einer 14-stelligen GTIN. Gib 13 Ziffern ein, der Generator ergänzt die Prüfziffer und erzeugt den Barcode.',
    schritte: [
      'Gib die ersten 13 Ziffern in das Feld „Barcode-Nummer eingeben“ ein.',
      'Die Prüfziffer und die Rechenschritte erscheinen automatisch. Eine fertige Nummer prüfst du mit „Komplette Nummer validieren“ und 14 Ziffern.',
      'Stelle Balkenbreite, Höhe, Farben und Schrift ein.',
      'Lade den Barcode als PNG oder SVG herunter.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Aufbau einer GTIN-14',
        absaetze: [
          'Der ITF-14 verwendet die Codierung Interleaved 2 of 5 und trägt eine GTIN-14, die Nummer der Verpackungsebene oberhalb der Verbrauchereinheit. Die 14 Stellen sind: Indikatorziffer, die 12 Stellen der GTIN-13 des enthaltenen Artikels ohne deren Prüfziffer und am Ende eine neue Prüfziffer. Die Indikatorziffer (1 bis 8) benennt die Packstufe, etwa Karton mit 6 oder Karton mit 12 Stück.',
          'Beispiel: Ein Artikel mit der EAN 4006381333931 steckt in einem Karton. Mit Indikatorziffer 1 und ohne die alte Prüfziffer ergibt sich die Basis 1400638133393. Die Prüfziffer dazu ist 8, die GTIN-14 des Kartons lautet 14006381333938.',
        ],
      },
      {
        ueberschrift: 'Prüfziffer und Gültigkeit',
        absaetze: [
          'Die Berechnung entspricht dem EAN-Verfahren: Von rechts werden die 13 Ziffern abwechselnd mit 3 und 1 multipliziert, rechts mit 3 beginnend. Die Summe wird auf das nächste Vielfache von 10 aufgerundet, die Differenz ist die Prüfziffer. Der Generator zeigt die Schritte an.',
          'Die Nummer muss zur Verpackungsstufe passen: Wechselt die Menge im Karton, braucht der Karton eine neue GTIN-14. Die zugrunde liegende Basisnummer vergibt GS1 Germany. Der Generator erzeugt nur das Bild und prüft nicht, ob die Nummer vergeben ist.',
        ],
      },
      {
        ueberschrift: 'Druck auf Wellpappe',
        absaetze: [
          'Der ITF-14 wurde für den direkten Druck auf Wellpappe entwickelt, die eine raue Oberfläche hat und Druckfarbe ungleichmäßig annimmt. Deshalb arbeitet er mit breiteren Balken als EAN-13. Häufig umgibt ein Rahmen (Bearer Bar) den Code, der Druckfehler an den Rändern ausgleicht. Der Generator zeichnet keinen Rahmen. Verlangt dein Druckdienstleister einen, ergänzt er ihn im Layout.',
          'Wähle eine große Balkenbreite, genügend Höhe und lass reichlich freien Rand. Drucke auf hellen Karton, nicht auf bunte Flächen, und teste den fertigen Karton mit dem Scanner des Empfängers. Der Code gehört auf die Seitenfläche des Kartons, gut erreichbar für Handscanner.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wofür steht ITF-14?',
        antwort: 'Für Interleaved Two of Five mit 14 Stellen. Der Code trägt eine GTIN-14 und wird auf Umkartons und Handelseinheiten gedruckt.',
      },
      {
        frage: 'Wie bilde ich die GTIN-14 aus meiner EAN?',
        antwort: 'Indikatorziffer (1 bis 8) voranstellen, die Prüfziffer der EAN weglassen und eine neue Prüfziffer berechnen. Der Generator übernimmt die letzte Rechnung.',
      },
      {
        frage: 'Wie viele Ziffern gebe ich ein?',
        antwort: '13 Ziffern. Die 14. Stelle, die Prüfziffer, berechnet der Generator.',
      },
      {
        frage: 'Brauche ich dafür eine Lizenz?',
        antwort: 'Die GTIN-14 baut auf einer von GS1 vergebenen Nummer auf. Für den Handel brauchst du die Basisnummer von GS1 Germany.',
      },
      {
        frage: 'Warum sind ITF-14-Codes so breit?',
        antwort: 'Weil sie auf rauer Wellpappe gedruckt werden und breite Balken Druckschwankungen besser verkraften.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },
};
