import type { SeoSeite } from './typen';

export const SEO_BARCODE: Record<string, SeoSeite> = {
  '/ean-13-barcode-generator': {
    pfad: '/ean-13-barcode-generator',
    kategorie: 'barcode',
    titel: 'EAN-13 Barcode Generator – Prüfziffer berechnen',
    beschreibung: 'EAN-13 Barcode kostenlos erstellen: Prüfziffer automatisch berechnen oder eine Nummer prüfen. Ohne Abo, im Browser, Download als PNG oder SVG.',
    h1: 'EAN-13 Barcode Generator mit Prüfziffer',
    einleitung: 'Gib die ersten 12 Ziffern ein, der Generator berechnet die 13. Stelle (Prüfziffer) und zeigt dir den fertigen EAN-13-Barcode. Du kannst auch eine komplette Nummer eingeben und prüfen lassen, ob sie gültig ist.',
    schritte: [
      'Gib im Feld „Barcode-Nummer eingeben“ die ersten 12 Ziffern ein. Die Prüfziffer ergänzt der Generator selbst.',
      'Zur Kontrolle einer fertigen Nummer schaltest du auf „Komplette Nummer validieren“ und gibst alle 13 Ziffern ein.',
      'Stelle Balkenbreite, Barcode-Höhe, Farben und Schrift ein und entscheide, ob die Ziffern unter dem Code stehen sollen.',
      'Lade den Barcode als PNG oder SVG herunter. Der Dateiname enthält die Nummer, zum Beispiel ean13-4006381333931.png.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Was ist ein EAN-13?',
        absaetze: [
          'Der EAN-13 (European Article Number, heute Teil des GTIN-Systems von GS1 als GTIN-13) ist der Strichcode auf fast jedem Produkt im Einzelhandel. Er hat 13 Ziffern und identifiziert einen Artikel weltweit eindeutig. Die Kassenscanner lesen die Nummer und schlagen im Warenwirtschaftssystem Preis und Bezeichnung nach. Im Code selbst steht also nur die Nummer, kein Preis.',
          'Die 13 Stellen setzen sich zusammen aus dem GS1-Präfix (die ersten drei Ziffern, in Deutschland 400 bis 440), der Unternehmensnummer, der Artikelnummer und am Ende der Prüfziffer. Wie lang Unternehmens- und Artikelnummer sind, hängt von der Basisnummer ab, die dir GS1 zuteilt. Bücher tragen Präfix 978 oder 979 (ISBN), Nummern mit 2 am Anfang sind für innerbetriebliche Zwecke gedacht.',
        ],
      },
      {
        ueberschrift: 'So wird die Prüfziffer berechnet',
        absaetze: [
          'Die Prüfziffer fängt Tippfehler beim Eintippen und Lesefehler ab. Sie wird nach dem Modulo-10-Verfahren berechnet: Man multipliziert die 12 Ziffern abwechselnd mit 3 und 1, wobei man von rechts zählt und rechts mit 3 beginnt. Die Summe der Produkte wird zum nächsten Vielfachen von 10 aufgerundet, die Differenz ist die Prüfziffer.',
          'Beispiel mit 400638133393: Von rechts ergibt sich 3·3 + 9·1 + 3·3 + 3·1 + 3·3 + 1·1 + 8·3 + 3·1 + 6·3 + 0·1 + 0·3 + 4·1 = 89. Aufgerundet auf 90 ergibt sich die Prüfziffer 1, die vollständige Nummer lautet 4006381333931. Der Generator zeigt dir diese Rechenschritte unter dem Eingabefeld an.',
        ],
      },
      {
        ueberschrift: 'Eine echte EAN-Nummer bekommen',
        absaetze: [
          'Dieser Generator erzeugt nur das Bild des Barcodes. Eine Nummer, die im Handel gilt, vergibt in Deutschland GS1 Germany über eine Mitgliedschaft mit lizenzierter Basisnummer. Händler und Marktplätze verlangen häufig, dass die Nummer auf dein Unternehmen registriert ist. Von Dritten gekaufte Einzelnummern sind riskant, weil sie nicht zu deiner Firma gehören.',
          'Für interne Zwecke, etwa Lager oder Kasse im eigenen Laden, kannst du Nummern mit dem Präfix 2 verwenden. Sie sind für Anwendungen innerhalb eines Unternehmens vorgesehen und dürfen nicht für den überregionalen Verkauf genutzt werden.',
        ],
      },
      {
        ueberschrift: 'Größe, Ruhezone und Druck',
        absaetze: [
          'Der EAN-13 hat bei 100 % Größe eine Modulbreite von 0,33 mm. Zulässig ist eine Skalierung von 80 bis 200 %. Kleiner als 80 % lesen Kassenscanner unzuverlässig. Links und rechts vom Code gehört ein freier Rand (Ruhezone) von etwa 11 bzw. 7 Modulbreiten, das Auge des Scanners braucht diesen Platz.',
          'Drucke dunkle Balken auf hellem Grund mit starkem Kontrast. Rot als Balkenfarbe wird von Rotlicht-Scannern nicht erkannt. Verwende die Balkenbreite 2 und genügend Höhe, damit auch ein schräg geführter Scanner den Code trifft. Lass vor dem Druck einen Probeausdruck von einem Scanner oder einer Scanner-App lesen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie berechne ich die Prüfziffer eines EAN-13?',
        antwort: 'Die 12 Stellen von rechts abwechselnd mit 3 und 1 multiplizieren (rechts mit 3 beginnen), die Produkte addieren und die Summe auf das nächste Vielfache von 10 aufrunden. Die Differenz ist die Prüfziffer. Der Generator macht das automatisch.',
      },
      {
        frage: 'Wo bekomme ich eine EAN-Nummer?',
        antwort: 'Bei GS1 Germany. Dort beantragst du eine Basisnummer, aus der du deine Artikelnummern bildest. Der Generator vergibt keine gültigen Nummern.',
      },
      {
        frage: 'Kann ich mit diesem Barcode im Handel verkaufen?',
        antwort: 'Nur, wenn die Nummer dir gehört, also von GS1 lizenziert ist. Das Bild allein genügt nicht.',
      },
      {
        frage: 'Wie prüfe ich, ob eine EAN gültig ist?',
        antwort: 'Schalte auf „Komplette Nummer validieren“ und gib alle 13 Ziffern ein. Der Generator zeigt, ob die Prüfziffer stimmt. Ob die Nummer bei GS1 vergeben ist, prüft er nicht.',
      },
      {
        frage: 'Was bedeuten die ersten Ziffern einer EAN?',
        antwort: 'Es ist das GS1-Präfix, das die ausgebende GS1-Organisation bezeichnet, in Deutschland 400 bis 440. Es sagt nicht verlässlich, wo das Produkt hergestellt wurde.',
      },
      {
        frage: 'Welches Format soll ich herunterladen?',
        antwort: 'Für die Druckerei SVG, weil es sich verlustfrei skalieren lässt. PNG eignet sich für Dokumente und Etiketten-Software.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/ean-8-barcode-generator': {
    pfad: '/ean-8-barcode-generator',
    kategorie: 'barcode',
    titel: 'EAN-8 Barcode Generator – Prüfziffer berechnen',
    beschreibung: 'EAN-8 Barcode für kleine Verpackungen erstellen: Prüfziffer automatisch berechnen, Nummer validieren. Kostenlos, ohne Abo, Download als PNG oder SVG.',
    h1: 'EAN-8 Barcode Generator mit Prüfziffer',
    einleitung: 'Der EAN-8 ist die kurze Variante des EAN-13 für Verpackungen, auf denen der große Code keinen Platz hat. Gib 7 Ziffern ein, der Generator ergänzt die Prüfziffer und erzeugt den Barcode.',
    schritte: [
      'Gib die ersten 7 Ziffern in das Feld „Barcode-Nummer eingeben“ ein.',
      'Die Prüfziffer (8. Stelle) und die Rechenschritte erscheinen automatisch. Zum Prüfen einer fertigen Nummer nutzt du den Schalter „Komplette Nummer validieren“.',
      'Passe Balkenbreite, Höhe, Farben und die Schrift an.',
      'Lade den Barcode als PNG oder SVG herunter.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Wofür gibt es den EAN-8?',
        absaetze: [
          'Der EAN-8 (GTIN-8) hat nur 8 Stellen und ist deshalb deutlich schmaler als der EAN-13. Er ist für kleine Artikel gedacht, etwa Kaugummi, Kosmetikproben, Stifte oder kleine Schachteln, auf denen ein EAN-13 nicht lesbar untergebracht werden kann. Ist genug Fläche vorhanden, soll der EAN-13 verwendet werden.',
          'Die Nummer besteht aus den 7 Stellen der Artikelidentifikation und der Prüfziffer. Anders als beim EAN-13 gibt es keine Aufteilung in Unternehmensnummer und Artikelnummer, die 7 Stellen werden als Ganzes vergeben. Deshalb sind EAN-8-Nummern knapp: GS1 gibt sie in der Regel nur auf Antrag aus, wenn der Platz auf der Verpackung nachweislich nicht für den EAN-13 reicht.',
        ],
      },
      {
        ueberschrift: 'Prüfziffer des EAN-8',
        absaetze: [
          'Das Verfahren ist dasselbe wie beim EAN-13: Von rechts gezählt werden die Ziffern abwechselnd mit 3 und 1 multipliziert, wobei die Zählung rechts mit 3 beginnt, die Produkte addiert und auf das nächste Vielfache von 10 aufgerundet. Die Differenz ist die Prüfziffer.',
          'Beispiel mit 9638507: 9·3 + 6·1 + 3·3 + 8·1 + 5·3 + 0·1 + 7·3 = 86. Aufgerundet auf 90 ergibt sich die Prüfziffer 4, die vollständige Nummer ist 96385074. Beim Eintippen fällt ein Zahlendreher dank der Prüfziffer auf, weil die Summe dann nicht mehr passt.',
        ],
      },
      {
        ueberschrift: 'Druck, Größe und Grenzen',
        absaetze: [
          'Auch beim EAN-8 gilt: Die Skalierung darf nicht beliebig klein werden. Eine Verkleinerung unter die in der GS1-Spezifikation genannte Untergrenze führt zu Lesefehlern. Teste deshalb den Ausdruck auf dem echten Material und mit dem Scanner, der später eingesetzt wird.',
          'Halte einen freien Rand links und rechts ein, und drucke mit starkem Kontrast. Der Generator erzeugt nur das Bild, eine für den Handel gültige Nummer musst du bei GS1 Germany beantragen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wann nehme ich EAN-8 statt EAN-13?',
        antwort: 'Nur, wenn die Verpackung zu klein für den EAN-13 ist. Wo Platz ist, verwendet man den EAN-13.',
      },
      {
        frage: 'Wie viele Ziffern gebe ich ein?',
        antwort: '7 Ziffern. Die 8. Stelle, die Prüfziffer, berechnet der Generator.',
      },
      {
        frage: 'Wo bekomme ich eine EAN-8-Nummer?',
        antwort: 'EAN-8-Nummern vergibt GS1 Germany, in der Regel nur auf Antrag und bei nachgewiesenem Platzmangel. Der Generator vergibt keine gültigen Nummern.',
      },
      {
        frage: 'Wie prüfe ich eine EAN-8 auf Gültigkeit?',
        antwort: 'Mit dem Schalter „Komplette Nummer validieren“ gibst du alle 8 Ziffern ein, der Generator prüft die Prüfziffer.',
      },
      {
        frage: 'Kann ich eine EAN-8 in eine EAN-13 umwandeln?',
        antwort: 'Nein. Beide Nummern sind unabhängig voneinander. Eine EAN-8 hat eine eigene Nummer und eine eigene Prüfziffer.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/upc-a-barcode-generator': {
    pfad: '/upc-a-barcode-generator',
    kategorie: 'barcode',
    titel: 'UPC-A Barcode Generator – Prüfziffer berechnen',
    beschreibung: 'UPC-A Barcode kostenlos erstellen: 11 Ziffern eingeben, Prüfziffer wird berechnet. Für den US-Markt, ohne Abo, im Browser. Download als PNG oder SVG.',
    h1: 'UPC-A Barcode Generator mit Prüfziffer',
    einleitung: 'UPC-A ist der Produktbarcode für den Handel in den USA und Kanada. Gib 11 Ziffern ein, der Generator berechnet die 12. Stelle und erzeugt den Barcode.',
    schritte: [
      'Gib die ersten 11 Ziffern in das Feld „Barcode-Nummer eingeben“ ein.',
      'Der Generator berechnet die Prüfziffer und zeigt die Rechenschritte. Fertige Nummern prüfst du über „Komplette Nummer validieren“.',
      'Stelle Balkenbreite, Höhe, Farbe und Schrift ein.',
      'Lade den Barcode als PNG oder SVG herunter.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Aufbau des UPC-A',
        absaetze: [
          'Der UPC-A (Universal Product Code) hat 12 Ziffern. Die erste Ziffer ist die Nummernsystem-Ziffer, es folgen die Herstellernummer, die Artikelnummer und zuletzt die Prüfziffer. Die Aufteilung zwischen Hersteller und Artikel variiert, zusammen sind es 10 Stellen. Der UPC-A ist die ältere nordamerikanische Variante und wird heute als GTIN-12 im GS1-System geführt.',
          'In Europa spielt UPC-A als Verkaufscode kaum eine Rolle, weil Kassen den EAN-13 verwenden. Kassensysteme in Europa lesen UPC-A trotzdem, denn ein UPC-A entspricht einem EAN-13 mit vorangestellter Null. Wer in die USA oder nach Kanada liefert, braucht den UPC-A, wenn der Händler es verlangt. Frage vorher beim Handelspartner nach.',
        ],
      },
      {
        ueberschrift: 'Prüfziffer berechnen',
        absaetze: [
          'Die Berechnung entspricht dem EAN-Verfahren: Von rechts gezählt werden die 11 Ziffern abwechselnd mit 3 und 1 multipliziert, wobei rechts mit 3 begonnen wird. Die Summe wird auf das nächste Vielfache von 10 aufgerundet, die Differenz ist die Prüfziffer.',
          'Beispiel mit 03600029145: 0·3 + 3·1 + 6·3 + 0·1 + 0·3 + 0·1 + 2·3 + 9·1 + 1·3 + 4·1 + 5·3 = 58. Aufgerundet auf 60 ergibt sich die Prüfziffer 2, die vollständige Nummer lautet 036000291452. Die Gewichtung ergibt sich dabei von rechts: ganz rechts steht die 3.',
        ],
      },
      {
        ueberschrift: 'Nummer, Druck und Einsatz',
        absaetze: [
          'Auch für den US-Markt gilt: Die Nummer muss von der zuständigen GS1-Organisation lizenziert sein. In den USA ist das GS1 US, in Deutschland GS1 Germany. Der Generator erzeugt nur das Bild des Barcodes. Eine zufällig gewählte Zahl kann die Nummer eines anderen Produkts sein.',
          'Beim Druck sind Kontrast, Größe und freier Rand wichtig, ähnlich wie beim EAN-13. Der UPC-A braucht links und rechts etwas Ruhezone. Drucke dunkle Balken auf hellem Grund und teste mit einem Scanner, bevor die Auflage gedruckt wird.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie viele Ziffern hat ein UPC-A?',
        antwort: '12 Ziffern. Du gibst 11 ein, die 12. ist die Prüfziffer, die der Generator berechnet.',
      },
      {
        frage: 'Brauche ich UPC-A oder EAN-13?',
        antwort: 'Für Waren im US- und Kanada-Handel meist UPC-A, in Europa EAN-13. Frage deinen Handelspartner, was er verlangt.',
      },
      {
        frage: 'Kann ein UPC-A in Europa gelesen werden?',
        antwort: 'In der Regel ja, denn ein UPC-A entspricht einem EAN-13 mit vorangestellter Null und Kassenscanner verarbeiten beide.',
      },
      {
        frage: 'Wo bekomme ich eine UPC-Nummer?',
        antwort: 'Von der GS1-Organisation, in den USA GS1 US, in Deutschland GS1 Germany. Der Generator vergibt keine gültigen Nummern.',
      },
      {
        frage: 'Wie prüfe ich, ob ein UPC-A korrekt ist?',
        antwort: 'Mit „Komplette Nummer validieren“ gibst du alle 12 Ziffern ein, der Generator prüft die Prüfziffer.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/code-128-barcode-generator': {
    pfad: '/code-128-barcode-generator',
    kategorie: 'barcode',
    titel: 'Code 128 Barcode Generator kostenlos',
    beschreibung: 'Code 128 Barcode für Logistik, Versand und Inventar erstellen: Text und Ziffern, kostenlos, ohne Abo, im Browser. Download als PNG oder SVG.',
    h1: 'Code 128 Barcode Generator',
    einleitung: 'Code 128 ist der Allrounder unter den Strichcodes: Er kodiert Ziffern, Buchstaben und Sonderzeichen auf kleiner Fläche. Gib deinen Text ein, der Generator zeichnet den Barcode.',
    schritte: [
      'Gib den Text oder die Nummer in das Feld „Text eingeben“ ein (bis 128 Zeichen).',
      'Stelle Balkenbreite, Barcode-Höhe, Farben und Schrift ein und entscheide, ob der Text unter dem Code stehen soll.',
      'Kontrolliere die Vorschau.',
      'Lade den Barcode als PNG oder SVG herunter und teste ihn mit einem Scanner.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Wofür wird Code 128 genutzt?',
        absaetze: [
          'Code 128 (ISO/IEC 15417) ist ein verbreiteter Strichcode in Logistik, Versand, Lager und Inventar. Er eignet sich für Lagerplatzetiketten, Sendungsnummern, Seriennummern, Warenbegleitscheine und Inventaraufkleber. Anders als Code 39 deckt er den gesamten ASCII-Zeichenvorrat mit 128 Zeichen ab, also Groß- und Kleinbuchstaben, Ziffern und Sonderzeichen.',
          'Eine zweite Stärke ist die Dichte: Bei reinen Ziffern kodiert Code 128 zwei Ziffern in einem Zeichen und wird dadurch deutlich kürzer als andere Codes.',
        ],
      },
      {
        ueberschrift: 'Zeichensätze A, B und C',
        absaetze: [
          'Code 128 kennt drei Zeichensätze. Satz A enthält Großbuchstaben, Ziffern und Steuerzeichen. Satz B enthält Groß- und Kleinbuchstaben, Ziffern und Satzzeichen. Satz C kodiert Ziffernpaare von 00 bis 99 und ist für lange Zahlenfolgen ideal, weil er den Barcode etwa halbiert.',
          'Der Generator wählt die Zeichensätze selbst und wechselt innerhalb eines Codes, wenn es kürzer wird. Das Prüfzeichen (Modulo 103) und die Start- und Stoppzeichen werden automatisch ergänzt, du gibst nur deinen Text ein. Ein eigenes Prüfzeichen musst du nicht berechnen.',
        ],
        liste: [
          'Satz A: Großbuchstaben, Ziffern, Steuerzeichen.',
          'Satz B: Groß- und Kleinbuchstaben, Ziffern, Satzzeichen.',
          'Satz C: Ziffernpaare 00–99 für kompakte Zahlen.',
        ],
      },
      {
        ueberschrift: 'Druck-Tipps und Abgrenzung zu GS1-128',
        absaetze: [
          'Je länger der Text, desto breiter der Code. Halte den Inhalt so kurz wie möglich und plane genug Breite ein. Lass links und rechts einen freien Rand von mindestens zehn Modulbreiten. Wähle eine Balkenbreite, die dein Drucker sauber auflöst: Bei mehr als einem Pixel pro Modul und ganzzahligen Werten bleiben die Kanten scharf, bei Zwischenwerten verschwimmen sie leicht.',
          'Der Generator erzeugt ein normales Code 128. GS1-128, das in der Handelslogistik für Palettenetiketten (SSCC) und Chargenangaben mit Application Identifiers genutzt wird, ist ein eigener Standard mit Funktionszeichen. Für solche Etiketten brauchst du eine passende Etikettiersoftware oder die Vorgaben deines Handelspartners.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Welche Zeichen kann Code 128 darstellen?',
        antwort: 'Alle 128 ASCII-Zeichen, also Ziffern, Groß- und Kleinbuchstaben und Sonderzeichen.',
      },
      {
        frage: 'Was ist der Unterschied zwischen Code 128 und Code 39?',
        antwort: 'Code 128 ist kompakter und kann Kleinbuchstaben darstellen. Code 39 hat nur 43 Zeichen, ist dafür sehr einfach und weit verbreitet.',
      },
      {
        frage: 'Muss ich eine Prüfziffer berechnen?',
        antwort: 'Nein. Das Prüfzeichen erzeugt der Generator automatisch und es steckt im Barcode, du siehst es nicht im Klartext.',
      },
      {
        frage: 'Ist Code 128 dasselbe wie GS1-128?',
        antwort: 'Nein. GS1-128 ist ein Standard auf Basis von Code 128 mit Application Identifiern. Der Generator erzeugt normales Code 128.',
      },
      {
        frage: 'Brauche ich für Code 128 eine Lizenz?',
        antwort: 'Nein. Für interne Zwecke wie Lager, Inventar und Versand kannst du beliebige Inhalte verwenden. Nummern für den Handelsverkauf (GTIN) vergibt GS1.',
      },
      {
        frage: 'Wie lang darf der Text sein?',
        antwort: 'Der Generator akzeptiert bis zu 128 Zeichen. In der Praxis sind kürzere Inhalte besser lesbar.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/code-39-barcode-generator': {
    pfad: '/code-39-barcode-generator',
    kategorie: 'barcode',
    titel: 'Code 39 Barcode Generator kostenlos',
    beschreibung: 'Code 39 Barcode für Industrie und Behörden erstellen: Großbuchstaben, Ziffern und Sonderzeichen. Kostenlos, ohne Abo, Download als PNG oder SVG.',
    h1: 'Code 39 Barcode Generator',
    einleitung: 'Code 39 ist ein einfacher, robuster Strichcode für Buchstaben und Ziffern, der in Industrie, Automobilbranche und Verwaltung verbreitet ist. Gib deinen Text ein, der Generator erzeugt den Barcode.',
    schritte: [
      'Gib den Text in das Feld „Text eingeben“ ein, am besten in Großbuchstaben.',
      'Stelle Balkenbreite, Höhe, Farben und Schrift ein.',
      'Kontrolliere die Vorschau.',
      'Lade den Barcode als PNG oder SVG herunter.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Zeichenvorrat und Aufbau',
        absaetze: [
          'Code 39 kann 43 Zeichen darstellen: die Ziffern 0 bis 9, die Großbuchstaben A bis Z, das Leerzeichen und die Sonderzeichen Minus, Punkt, Dollar, Schrägstrich, Plus und Prozent. Kleinbuchstaben gehören nicht zum Zeichenvorrat. Der Generator wandelt sie in Großbuchstaben um. Wer Klein- und Großschreibung unterscheiden muss, nimmt besser Code 128.',
          'Der Name kommt vom Aufbau: Jedes Zeichen besteht aus 9 Elementen (5 Balken und 4 Lücken), von denen 3 breit sind. Am Anfang und Ende steht als Start- und Stoppzeichen ein Stern (*). Auch diese Zeichen setzt der Generator automatisch, du gibst sie nicht ein.',
        ],
      },
      {
        ueberschrift: 'Wo Code 39 üblich ist',
        absaetze: [
          'Code 39 gibt es seit den 1970er Jahren und wird bis heute in Industrie, Automobilzulieferung, Behörden, Bibliotheken und Ausweisen eingesetzt. Dazu zählen Lieferantenetiketten, Inventar- und Seriennummern, Mitarbeiterausweise und Bauteilkennzeichnung. Viele ältere Scanner und Systeme beherrschen Code 39 zuverlässig.',
          'Weil jedes Zeichen so viel Platz braucht, ist der Code breiter als Code 128. Für lange Inhalte ist daher Code 128 die platzsparende Alternative. Für kurze Kennungen mit wenigen Zeichen ist Code 39 völlig ausreichend und sehr gut lesbar.',
        ],
        liste: [
          'Großbuchstaben, Ziffern und Zeichen - . $ / + % verwenden.',
          'Inhalt kurz halten, damit der Code nicht zu breit wird.',
          'Bei Bedarf ein optionales Prüfzeichen (Modulo 43) in der eigenen Software ergänzen.',
        ],
      },
      {
        ueberschrift: 'Druck und typische Fehler',
        absaetze: [
          'Wähle eine ausreichende Balkenbreite, weil die breiten und schmalen Balken sauber unterscheidbar sein müssen. Auf Etikettendruckern mit geringer Auflösung sind größere Balkenbreiten sicherer als feine. Halte einen freien Rand von mindestens zehn Modulbreiten ein, bei sehr schmalen Balken lieber mehr.',
          'Typische Fehler sind Sonderzeichen außerhalb der 43 Zeichen, zum Beispiel Umlaute, die sich nicht darstellen lassen, und ein Barcode, der für den Scanner zu klein gedruckt wurde. Der Generator ersetzt nur Kleinbuchstaben. Prüfe deshalb Texte mit Umlauten und Sonderzeichen vor dem Druck mit dem Scanner.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Welche Zeichen kann Code 39 darstellen?',
        antwort: '43 Zeichen: Ziffern 0–9, Großbuchstaben A–Z, Leerzeichen sowie - . $ / + %.',
      },
      {
        frage: 'Gehen Kleinbuchstaben?',
        antwort: 'Nicht im Standardzeichensatz. Der Generator wandelt sie in Großbuchstaben um. Für Groß- und Kleinschreibung verwende Code 128.',
      },
      {
        frage: 'Was bedeutet das Sternchen am Anfang und Ende?',
        antwort: 'Es ist das Start- und Stoppzeichen des Codes. Der Generator setzt es automatisch, du gibst es nicht selbst ein.',
      },
      {
        frage: 'Wann Code 39 und wann Code 128?',
        antwort: 'Code 39 ist einfach und bei kurzen Kennungen und in älteren Systemen verbreitet. Code 128 ist kompakter und deckt mehr Zeichen ab.',
      },
      {
        frage: 'Braucht Code 39 eine Prüfziffer?',
        antwort: 'Nicht zwingend. Ein optionales Prüfzeichen nach Modulo 43 ist möglich, der Generator ergänzt es aber nicht automatisch.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/itf-14-barcode-generator': {
    pfad: '/itf-14-barcode-generator',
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
