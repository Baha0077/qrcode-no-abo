import type { SeoSeite } from './typen';

export const SEO_START: Record<string, SeoSeite> = {
  '/': {
    pfad: '/',
    keywords: 'qr code generator, barcode generator, ean-13, ean-8, upc-a, code 128, code 39, itf-14, prüfziffer berechnen, kostenlos, ohne abo, visitenkarte, wifi, vcard',
    kategorie: 'start',
    titel: 'QR-Code & Barcode Generator kostenlos, ohne Abo',
    beschreibung: 'QR-Codes und Barcodes kostenlos erstellen: ohne Registrierung, ohne Abo, ohne Ablaufdatum. Export als PNG, SVG, EPS und JPEG, alles im Browser.',
    h1: 'QR-Code & Barcode Generator – kostenlos, ohne Abo',
    einleitung: 'Hier erstellst du QR-Codes und Barcodes direkt im Browser: ohne Konto, ohne Abo und ohne Ablaufdatum. Deine Eingaben verlassen dein Gerät nicht, der Code entsteht lokal auf deinem Rechner oder Handy.',
    schritte: [
      'Wähle auf der Startseite den passenden Typ, zum Beispiel Link, WLAN, Visitenkarte oder EAN-13.',
      'Trage die Daten in das Formular ein, die Vorschau aktualisiert sich sofort.',
      'Passe Farbe, Rahmen, Logo und Druckgröße an, bei Barcodes Balkenbreite, Höhe und Schrift.',
      'Lade den Code herunter: bei QR-Codes als PNG, SVG, EPS oder JPEG, bei Barcodes als PNG oder SVG.',
      'Scanne den fertigen Code vor dem Druck mit mindestens einem Handy, am besten mit zwei verschiedenen.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Was dieser Generator kann',
        absaetze: [
          'Die Seite deckt zwei Familien von Codes ab. Bei QR-Codes kannst du 15 verschiedene Inhalte kodieren, von einer einfachen Webadresse über WLAN-Zugangsdaten und Visitenkarten bis zu Kalendertermin, WhatsApp-Chat oder Social-Media-Profil. Bei den Barcodes stehen sechs Formate bereit, die im Handel und in der Logistik üblich sind.',
          'Alle erzeugten QR-Codes sind statisch. Der Inhalt steckt direkt im Bild und läuft deshalb nie ab. Es gibt keinen Umweg über einen Weiterleitungsdienst, der irgendwann abgeschaltet oder kostenpflichtig werden könnte. Der Preis dafür: Was einmal im Code steht, lässt sich nicht nachträglich ändern. Soll sich die Zieladresse später ändern können, setzt du den QR-Code auf eine Adresse, die du selbst kontrollierst, und leitest dort weiter.',
        ],
        liste: [
          'QR-Code-Typen: Link, Visitenkarte (vCard), Google-Bewertung, WLAN, E-Mail, Kalender-Termin, SMS, Telefon, WhatsApp, Instagram, TikTok, Facebook, YouTube, LinkedIn und X.',
          'Barcode-Formate: EAN-13, EAN-8, UPC-A, Code 128, Code 39 und ITF-14.',
          'Export: PNG, SVG, EPS und JPEG bei QR-Codes, PNG und SVG bei Barcodes.',
          'Anpassung: Farben, Rahmen, eigenes Logo in der Mitte, Druckgröße und Auflösung.',
        ],
      },
      {
        ueberschrift: 'Welcher Code passt zu welchem Zweck?',
        absaetze: [
          'QR-Codes sind zweidimensional und fassen Text, Links und strukturierte Daten. Sie eignen sich überall dort, wo ein Mensch mit dem Handy etwas aufrufen soll: Speisekarte, Visitenkarte, Plakat, Produktverpackung, Gäste-WLAN. Ein QR-Code kann deutlich mehr Daten aufnehmen als ein Strichcode, in der größten Ausführung einige tausend Zeichen.',
          'Barcodes sind eindimensionale Strichcodes und für Maschinen gedacht, die nur eine kurze Kennung lesen müssen. Für Produkte an der Kasse gilt der EAN-13, in den USA und Kanada der UPC-A. Für Umkartons und Paletten kommt der ITF-14 zum Einsatz, für Lager, Versand und Inventar der Code 128. Wichtig: Der Generator erzeugt nur das Bild des Barcodes. Für den Verkauf im Handel brauchst du eine Nummer, die dir GS1 Germany lizenziert hat. Ein selbst ausgedachter Code kollidiert womöglich mit der Nummer eines fremden Produkts.',
        ],
      },
      {
        ueberschrift: 'Kostenlos und ohne Tracking: wie das funktioniert',
        absaetze: [
          'Die Codes werden in deinem Browser berechnet. Der Text, den du eingibst, etwa ein WLAN-Passwort oder eine Telefonnummer, wird für die Erzeugung nicht an einen Server geschickt. Die Seite verwendet keine Cookies und kein Tracking. Es gibt keine Registrierung und kein Abo, deshalb auch keine Testphase, nach der Codes ungültig werden.',
          'Das Gegenmodell sind sogenannte dynamische QR-Codes: Sie enthalten nur einen Kurzlink zum Anbieter, der dann weiterleitet. Das erlaubt Statistiken und spätere Änderungen, macht den Code aber vom Anbieter abhängig. Endet das Abo, funktionieren gedruckte Codes nicht mehr. Wer eine Auflage drucken lässt, sollte diesen Unterschied kennen.',
        ],
      },
      {
        ueberschrift: 'Druck und Test: damit der Code zuverlässig scannt',
        absaetze: [
          'Drei Dinge entscheiden darüber, ob ein Code im Alltag funktioniert: Kontrast, Größe und freier Rand. Dunkle Module auf hellem Grund scannen am besten. Invertierte Codes (hell auf dunkel) lesen nicht alle Scanner. Die Seite zeigt bei QR-Codes eine empfohlene Mindestgröße an, die von der Datenmenge abhängt. Rund um den Code gehört ein leerer Rand von mindestens vier Modulbreiten.',
          'Teste jeden Code vor dem Druck, und zwar vom endgültigen Ausdruck oder vom Bildschirm in realer Größe. Gerade bei Visitenkarten, Aufklebern und Verpackungen kostet ein Fehler nach dem Druck die gesamte Auflage. Für Druckereien ist SVG oder EPS meist die bessere Wahl als PNG, weil sich Vektorgrafiken verlustfrei skalieren lassen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Ist der QR-Code Generator wirklich kostenlos?',
        antwort: 'Ja. Es gibt keine Registrierung, kein Abo und keine versteckten Kosten. Du kannst beliebig viele Codes erstellen und herunterladen, auch für gewerbliche Zwecke.',
      },
      {
        frage: 'Läuft ein hier erstellter QR-Code ab?',
        antwort: 'Nein. Die Codes sind statisch, der Inhalt steckt direkt im Bild. Sie funktionieren so lange, wie das Ziel erreichbar ist, bei einem Link also, solange die Webseite existiert.',
      },
      {
        frage: 'Kann ich den Inhalt eines QR-Codes nachträglich ändern?',
        antwort: 'Nein, ein statischer QR-Code lässt sich nicht ändern. Soll sich das Ziel später anpassen lassen, verwende eine eigene Adresse, die du selbst auf das aktuelle Ziel weiterleitest, und kodiere diese Adresse.',
      },
      {
        frage: 'Werden meine Daten gespeichert oder übertragen?',
        antwort: 'Die Codes entstehen lokal in deinem Browser. Die eingegebenen Inhalte werden für die Erzeugung nicht an einen Server gesendet. Die Seite setzt keine Cookies und nutzt kein Tracking.',
      },
      {
        frage: 'Welches Dateiformat ist das richtige?',
        antwort: 'Für Druck und Vergrößerung nimmst du SVG oder EPS, für Webseiten und Dokumente PNG, bei Fotos und Präsentationen reicht oft JPEG. Barcodes gibt es als PNG und SVG.',
      },
      {
        frage: 'Darf ich mit einer hier erzeugten EAN Produkte verkaufen?',
        antwort: 'Nur mit einer Nummer, die dir gehört. Für den Handel vergibt GS1 Germany die Nummern. Der Generator erstellt das Bild, er vergibt keine gültigen Artikelnummern.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },
};
