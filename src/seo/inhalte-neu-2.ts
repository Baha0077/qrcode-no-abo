import type { SeoSeite } from './typen';

export const SEO_NEU_2: Record<string, SeoSeite> = {
  '/qr-code-ohne-abo': {
    pfad: '/qr-code-ohne-abo',
    keywords: 'qr code ohne abo, qr code kostenlos, qr code ohne ablaufdatum, qr code ohne registrierung',
    verwandt: ['/link-qr-code', '/wifi-qr-code', '/visitenkarten-qr-code'],
    kategorie: 'ratgeber',
    titel: 'QR-Code ohne Abo: So erkennst du Abofallen',
    beschreibung: 'QR-Code ohne Abo erstellen und Abofallen erkennen: Warum dynamische Codes nach der Testphase ausfallen und woran du seriöse statische Generatoren erkennst.',
    h1: 'QR-Code ohne Abo: woran du Abofallen erkennst',
    einleitung: 'Einen QR-Code ohne Abo zu erstellen ist problemlos möglich, wenn du auf den richtigen Codetyp achtest. Viele Anbieter werben mit kostenlosen Codes und schalten sie nach der Testphase ab, sobald sie gedruckt sind.',
    schritte: [
      'Prüfe nach dem Erstellen, was im Code steckt: Scanne ihn und sieh dir die Adresse an, bevor sie sich öffnet.',
      'Führt der Code zu einer fremden Weiterleitungsadresse statt zu deiner eigenen, ist er dynamisch.',
      'Lies vor einer Anmeldung die Bedingungen: Testzeit, Scanlimit und was nach Ablauf mit deinen Codes passiert.',
      'Erstelle den Code stattdessen statisch, also mit der Zieladresse direkt im Bild, und lade ihn als PNG oder SVG herunter.',
      'Teste den gedruckten Code und archiviere die Vektordatei, damit du ihn jederzeit neu drucken kannst.',
    ],
    abschnitte: [
      {
        ueberschrift: 'So funktioniert die Abofalle',
        absaetze: [
          'Das Muster ist immer ähnlich. Ein Anbieter wirbt mit einem kostenlosen QR-Code und verlangt dafür ein Konto. Der erzeugte Code enthält aber nicht deine Adresse, sondern eine Adresse des Anbieters, die per Weiterleitung zu deinem Ziel führt. Solange das Konto aktiv ist, funktioniert alles.',
          'Endet die Testphase oder das Abo, deaktiviert der Anbieter die Weiterleitung. Der gedruckte Code zeigt dann auf eine Fehlerseite oder auf Werbung. Weil Flyer, Verpackungen und Plakate schon gedruckt sind, bist du erpressbar: Du zahlst weiter oder druckst alles neu. Der Code selbst war nie das Produkt, die Weiterleitung ist es.',
        ],
      },
      {
        ueberschrift: 'Warnzeichen vor der Anmeldung',
        absaetze: [
          'Es gibt einige Hinweise, bei denen du vorsichtig sein solltest. Meist stehen sie im Kleingedruckten oder werden erst nach dem Erstellen sichtbar.',
        ],
        liste: [
          'Der Download ist erst nach Anmeldung oder Zahlungsdaten möglich.',
          'Der Anbieter spricht von „dynamischen“ Codes oder „Scan-Statistiken“, ohne zu erklären, dass dafür eine Weiterleitung nötig ist.',
          'Eine „kostenlose Testphase“ mit automatischem Übergang in ein Abo.',
          'Begrenzte Scans pro Monat oder nach Ablauf eine Sperre.',
          'Der Code enthält eine kurze fremde Adresse statt deiner Zieladresse.',
        ],
      },
      {
        ueberschrift: 'Warum ein statischer Code dauerhaft funktioniert',
        absaetze: [
          'Ein statischer QR-Code enthält die Daten selbst: die Webadresse, die WLAN-Zugangsdaten oder die Kontaktdaten. Es gibt keinen Dienst dazwischen, den jemand abschalten könnte. Das Handy liest die Daten direkt aus dem Bild. Deshalb läuft ein statischer Code nicht ab, solange das Ziel, etwa deine Website, erreichbar ist.',
          'Der Preis für diese Sicherheit ist, dass du den Inhalt nachträglich nicht ändern kannst. Gerade bei Links ist das selten ein Problem, wenn du das Ziel selbst kontrollierst und die Adresse beibehältst. Hier auf qrcode-no-abo.de entstehen ausschließlich statische Codes, ohne Konto und ohne Weiterleitung.',
        ],
      },
      {
        ueberschrift: 'Alternativen zum Abo',
        absaetze: [
          'Wer wirklich Änderbarkeit oder Statistiken braucht, muss nicht auf ein fremdes Abo setzen. Du kannst die Weiterleitung selbst betreiben: Ein statischer Code verweist auf deine eigene Adresse, und auf deiner Website leitest du bei Bedarf auf das aktuelle Ziel um. So bleibst du Herr über die Adresse.',
          'Scanzahlen misst du in diesem Fall mit der Statistik deiner eigenen Website, indem du eine eigene Landeseite für den Code anlegst. Das ist unabhängig von jedem Anbieter und ohne laufende Kosten für den Code selbst.',
          'Sichere in jedem Fall die Originaldatei des Codes und notiere dir, was er enthält. So kannst du ihn jederzeit neu erzeugen oder bei Bedarf anpassen und neu drucken.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Woran erkenne ich, dass ein QR-Code dynamisch ist?',
        antwort: 'Scanne ihn und sieh dir die Adresse an, bevor du sie öffnest. Zeigt sie auf eine fremde Domain, die dann weiterleitet, ist der Code dynamisch.',
      },
      {
        frage: 'Sind dynamische Codes grundsätzlich schlecht?',
        antwort: 'Nein. Sie haben Vorteile wie Änderbarkeit und Statistik. Problematisch ist, wenn du abhängig wirst und der Code nach Ablauf des Abos ausfällt. Prüfe die Bedingungen genau.',
      },
      {
        frage: 'Kann ich bei einem Anbieter gedruckte Codes retten?',
        antwort: 'Meist nicht. Ist die Weiterleitung abgeschaltet, hilft nur ein neuer Code mit deiner direkten Adresse. Darum lohnt es sich vor dem Druck, statisch zu erstellen.',
      },
      {
        frage: 'Läuft ein statischer QR-Code ab?',
        antwort: 'Nein. Er enthält die Daten selbst. Nur das Ziel, etwa eine Webseite, muss erreichbar bleiben.',
      },
      {
        frage: 'Was kostet der Generator hier?',
        antwort: 'Nichts. Du brauchst weder Konto noch Abo. Alle Codes sind statisch und laufen im Browser.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
    sprache: 'de',
  },

  '/statischer-vs-dynamischer-qr-code': {
    pfad: '/statischer-vs-dynamischer-qr-code',
    keywords: 'statischer qr code, dynamischer qr code, qr code unterschied, qr code tracking',
    verwandt: ['/link-qr-code', '/pdf-qr-code', '/visitenkarten-qr-code'],
    kategorie: 'ratgeber',
    titel: 'Statischer vs. dynamischer QR-Code: Unterschied',
    beschreibung: 'Statischer vs. dynamischer QR-Code: Was unterscheidet beide, welche Vor- und Nachteile gibt es und wann ist welcher Typ die bessere Wahl für Link und Druck?',
    h1: 'Statischer vs. dynamischer QR-Code: der Unterschied',
    einleitung: 'Beim Vergleich statischer vs. dynamischer QR-Code geht es um die Frage, wo die Daten stehen: direkt im Bild oder bei einem Dienst, der weiterleitet. Daraus ergeben sich Vor- und Nachteile bei Kosten, Änderbarkeit und Dauerhaftigkeit.',
    schritte: [
      'Überlege, ob sich das Ziel nach dem Druck ändern könnte, etwa eine Webadresse oder ein Angebot.',
      'Prüfe, ob du Scanzahlen brauchst. Nur ein dynamischer Code kann sie über einen Dienst zählen.',
      'Wenn Ziel und Inhalt stabil bleiben, wähle den statischen Code und erstelle ihn ohne Konto.',
      'Brauchst du Änderbarkeit, lies die Bedingungen des Anbieters zu Laufzeit, Preis und Abschaltung vor dem Druck.',
      'Teste den Code mit mehreren Handys und archiviere die Datei.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Was ist ein statischer QR-Code?',
        absaetze: [
          'Ein statischer QR-Code trägt die Daten selbst im Muster aus schwarzen und weißen Quadraten. Das kann eine Webadresse, ein Text, ein WLAN-Zugang, eine vCard oder eine Telefonnummer sein. Beim Scannen liest das Handy diese Daten direkt aus dem Bild, es braucht dafür weder einen Server noch eine Verbindung zum Anbieter des Codes.',
          'Der Code ist damit unveränderlich. Wenn sich ein Detail ändert, muss ein neuer Code entstehen. Dafür gibt es kein Ablaufdatum, keine Gebühren und keine Abhängigkeit von einem Anbieter.',
        ],
      },
      {
        ueberschrift: 'Was ist ein dynamischer QR-Code?',
        absaetze: [
          'Ein dynamischer QR-Code enthält nur eine kurze Adresse eines Weiterleitungsdienstes. Der Dienst leitet beim Scan zum eigentlichen Ziel weiter. Weil das Ziel beim Dienst gespeichert ist, kann es nachträglich geändert werden, und der Dienst kann zählen, wie oft gescannt wurde.',
          'Der Nachteil ist die Abhängigkeit. Fällt der Dienst aus, ändert er seine Bedingungen oder endet das Abo, funktioniert der gedruckte Code nicht mehr. Außerdem enthält der Code durch die Weiterleitung eine zusätzliche Station, die Scans erfasst.',
        ],
      },
      {
        ueberschrift: 'Vor- und Nachteile im Überblick',
        absaetze: [
          'Beide Typen haben ihre Berechtigung. Entscheidend ist, was du brauchst und was passieren darf, wenn der Anbieter wegfällt.',
        ],
        liste: [
          'Statisch: dauerhaft, kostenlos nutzbar, kein Konto, keine Statistik, Inhalt nicht änderbar.',
          'Dynamisch: Ziel änderbar, Scanstatistik möglich, dafür meist Abo, Abhängigkeit vom Anbieter, bei Ablauf ein toter Code.',
          'Datenmenge: Je weniger Daten, desto einfacher der Code. Kurze Weiterleitungsadressen machen dynamische Codes übersichtlicher.',
        ],
      },
      {
        ueberschrift: 'Wann welcher Typ?',
        absaetze: [
          'Für Visitenkarten, WLAN-Zugänge, Telefonnummern, Links zur eigenen Website, Speisekarten oder Produktverpackungen ist ein statischer Code meist die bessere Wahl. Das Ziel bleibt gleich, und du kannst Inhalte unter derselben Adresse austauschen.',
          'Ein dynamischer Code lohnt sich vor allem bei Kampagnen, in denen du Scans messen willst oder das Ziel mehrfach wechseln soll. Setze ihn nur ein, wenn du die Kosten und Laufzeit kennst und bereit bist, den Dienst zu bezahlen, solange die Codes im Umlauf sind.',
        ],
      },
      {
        ueberschrift: 'Entscheidungshilfe in Fragen',
        absaetze: [
          'Frage dich vor dem Druck: Was passiert, wenn dieser Code in einem Jahr nicht mehr funktioniert? Bei einer Visitenkarte ist das ärgerlich, bei einer Verpackung mit tausenden Stück teuer. Je länger der Code im Umlauf bleibt, desto wichtiger ist die Unabhängigkeit von einem Dienst.',
          'Frage dich außerdem, wer Eigentümer der Adresse ist. Bei einem statischen Code mit deiner Domain bestimmst du selbst, wohin der Code führt, denn du kannst die Zielseite jederzeit anpassen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Kann ich einen statischen Code in einen dynamischen umwandeln?',
        antwort: 'Nein. Ein bereits erzeugter Code ist unveränderlich. Du erstellst einen neuen Code, der auf einen Weiterleitungsdienst zeigt.',
      },
      {
        frage: 'Sind statische Codes weniger zuverlässig?',
        antwort: 'Im Gegenteil: Sie hängen von keinem Dienst ab. Zuverlässig bleibt nur, dass das Ziel erreichbar ist.',
      },
      {
        frage: 'Kann ich bei einem statischen Code Scans zählen?',
        antwort: 'Nicht über den Code selbst. Wenn du Besucherzahlen brauchst, kannst du sie auf deiner eigenen Website messen, auf die der Code führt.',
      },
      {
        frage: 'Welcher Typ lässt sich besser scannen?',
        antwort: 'Der mit weniger Daten. Kurze Adressen erzeugen gröbere Muster, die sich leichter lesen lassen. Lange Adressen oder viel Text machen den Code dichter.',
      },
      {
        frage: 'Was ist, wenn die Zieladresse sich ändert?',
        antwort: 'Beim statischen Code führt die alte Adresse ins Leere, außer du leitest sie auf deiner Website um. Plane deshalb eine dauerhafte Adresse.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
    sprache: 'de',
  },

  '/qr-code-groesse-drucken': {
    pfad: '/qr-code-groesse-drucken',
    keywords: 'qr code größe, qr code drucken, qr code mindestgröße, qr code druckvorlage',
    verwandt: ['/link-qr-code', '/wifi-qr-code', '/speisekarte-qr-code'],
    kategorie: 'ratgeber',
    titel: 'QR-Code Größe: Mindestgröße & Druck-Tipps',
    beschreibung: 'QR-Code Größe richtig wählen: Faustregel Scanabstand durch 10, Ruhezone, Kontrast und Fehlerkorrektur L/M/Q/H. So druckst du Codes, die zuverlässig scannen.',
    h1: 'QR-Code Größe und Druck: Mindestgröße richtig wählen',
    einleitung: 'Die QR-Code Größe entscheidet, ob ein Code zuverlässig scannt. Mit einer einfachen Faustregel, genügend Rand und sauberem Kontrast druckst du Codes, die auch aus der Entfernung funktionieren.',
    schritte: [
      'Schätze den Scanabstand: Wie weit ist das Handy vom Code entfernt, wenn jemand scannt?',
      'Teile den Abstand durch 10 und runde auf. Das ist die Kantenlänge, die du mindestens brauchst.',
      'Lasse rundherum eine Ruhezone von mindestens vier Modulbreiten frei und verwende starken Kontrast.',
      'Exportiere den Code als SVG und gib diese Datei in den Druck oder das Layoutprogramm.',
      'Drucke einen Test und scanne ihn mit mehreren Handys aus dem echten Abstand, bevor du die Auflage druckst.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Die Faustregel: Scanabstand geteilt durch 10',
        absaetze: [
          'Als Faustregel für die Kantenlänge eines QR-Codes gilt: Scanabstand geteilt durch 10. Scannt jemand aus 50 cm, sollte der Code etwa 5 cm breit sein. Bei einem Plakat, das aus 3 m Abstand gelesen wird, sind es etwa 30 cm. Die Regel ist eine Orientierung, kein fester Normwert, und hängt von Kamera, Licht und Datenmenge ab.',
          'Die Datenmenge spielt ebenfalls eine Rolle. Ein Code mit einer kurzen Webadresse hat größere Quadrate als einer mit viel Text, etwa einer vollständigen vCard. Bei gleicher Kantenlänge sind die Quadrate eines dichten Codes kleiner und schwerer zu lesen. Kürze die Adresse oder die Daten, wenn wenig Platz ist.',
        ],
      },
      {
        ueberschrift: 'Ruhezone, Kontrast und Farben',
        absaetze: [
          'Um den Code muss ein freier Rand liegen, die Ruhezone. Sie beträgt mindestens vier Module, also vier Quadratbreiten. Ohne diesen Rand erkennt die Kamera die Grenze des Codes nicht. Auch Rahmen, Linien oder Bilder direkt am Code stören.',
          'Verwende dunkle Quadrate auf hellem Grund. Schwarz auf Weiß ist am sichersten. Dunkle Farben wie Dunkelblau funktionieren, Hell auf Dunkel oder blasse Töne scannen dagegen schlechter, und nicht jeder Scanner kommt damit zurecht. Vermeide Farbverläufe und Muster im Hintergrund.',
        ],
      },
      {
        ueberschrift: 'Fehlerkorrektur: L, M, Q und H',
        absaetze: [
          'QR-Codes enthalten Redundanz, mit der beschädigte Bereiche ausgeglichen werden. Es gibt vier Stufen: L (rund 7 % Korrektur), M (rund 15 %), Q (rund 25 %) und H (rund 30 %). Je höher die Stufe, desto robuster ist der Code, desto mehr Quadrate braucht er aber für dieselben Daten.',
          'Für saubere Drucke auf Papier genügt meist M. Wenn du ein Logo einsetzt oder der Code schmutzig oder zerkratzt werden kann, etwa auf Verpackungen oder im Außenbereich, wähle Q oder H. Teste auch dann, denn ein zu großes Logo zerstört den Code trotz hoher Stufe.',
        ],
      },
      {
        ueberschrift: 'Druckdatei und Test',
        absaetze: [
          'Für den Druck eignet sich SVG, weil das Format verlustfrei skaliert. PNG ist für Dokumente in Ordnung, sollte aber in ausreichender Auflösung vorliegen. Drucke nicht auf glänzenden, spiegelnden Flächen, die das Licht reflektieren.',
          'Teste immer vor dem Druck der Auflage: Scanne den Probedruck mit mindestens zwei Handys aus dem tatsächlichen Abstand und bei normalem Licht.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie groß muss ein QR-Code mindestens sein?',
        antwort: 'Für den Nahbereich sind etwa 2 × 2 cm üblich. Allgemein gilt Scanabstand geteilt durch 10 als Kantenlänge. Teste den Ausdruck immer.',
      },
      {
        frage: 'Was ist die Ruhezone?',
        antwort: 'Der freie Rand um den Code, mindestens vier Module breit. Ohne ihn erkennen Kameras den Code oft nicht.',
      },
      {
        frage: 'Welche Fehlerkorrekturstufe soll ich wählen?',
        antwort: 'M reicht für saubere Drucke. Bei Logo oder rauer Umgebung nimm Q oder H. Höhere Stufen machen den Code dichter.',
      },
      {
        frage: 'PNG oder SVG für den Druck?',
        antwort: 'SVG, weil es sich ohne Qualitätsverlust beliebig vergrößern lässt. PNG funktioniert nur in ausreichender Auflösung.',
      },
      {
        frage: 'Kann ich helle Farben für den Code verwenden?',
        antwort: 'Besser nicht. Dunkle Quadrate auf hellem Grund scannen am zuverlässigsten, Hell auf Dunkel funktioniert nicht überall.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
    sprache: 'de',
  },

  '/ean-nummer-beantragen': {
    pfad: '/ean-nummer-beantragen',
    keywords: 'ean nummer beantragen, gs1 deutschland, ean kaufen, gtin beantragen, barcode für produkte',
    verwandt: ['/ean-13-barcode-generator', '/ean-8-barcode-generator', '/upc-a-barcode-generator'],
    kategorie: 'ratgeber',
    titel: 'EAN-Nummer beantragen: So kommst du an echte GTIN',
    beschreibung: 'EAN-Nummer beantragen: So bekommst du über GS1 Germany eine Basisnummer, warum du Nummern nicht selbst ausdenken darfst und was der Barcode-Generator leistet.',
    h1: 'EAN-Nummer beantragen: so kommst du an eine echte GTIN',
    einleitung: 'Wer eine EAN-Nummer beantragen will, wendet sich in Deutschland an GS1 Germany. Nur dort bekommst du eine Basisnummer, aus der du gültige Artikelnummern für den Handel bildest.',
    schritte: [
      'Prüfe, ob du die Nummer überhaupt für den Handel brauchst. Für den eigenen Laden oder das Lager genügen interne Nummern.',
      'Informiere dich bei GS1 Germany über die Mitgliedschaft und die Lizenz für eine Basisnummer.',
      'Beantrage die Basisnummer und lege fest, wie viele Artikelnummern du brauchst.',
      'Vergib aus der Basisnummer die Artikelnummern und berechne die Prüfziffer. Der Generator hier hilft dabei.',
      'Erstelle den Barcode als SVG oder PNG und teste den Ausdruck mit einem Scanner, bevor du ihn auf Verpackungen druckst.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Wer vergibt EAN-Nummern?',
        absaetze: [
          'EAN-Nummern gehören zum weltweiten GTIN-System der Organisation GS1. In Deutschland ist GS1 Germany zuständig. Ein Unternehmen erhält dort eine Basisnummer, die auch als GS1-Unternehmenspräfix bezeichnet wird. Sie wird als Lizenz vergeben und ist an die Mitgliedschaft geknüpft. Aus der Basisnummer bildest du anschließend deine Artikelnummern.',
          'Ein EAN-13 besteht aus dem Präfix, der Unternehmensnummer, der Artikelnummer und der Prüfziffer. Deutsche Nummern beginnen mit 400 bis 440. Das Präfix nennt die GS1-Organisation, die die Nummer ausgegeben hat, und sagt nicht verlässlich, wo ein Produkt hergestellt wurde.',
        ],
      },
      {
        ueberschrift: 'Warum du Nummern nicht selbst ausdenken darfst',
        absaetze: [
          'Eine selbst ausgedachte Nummer kann bereits an ein anderes Unternehmen vergeben sein. Dann gäbe es zwei Produkte mit demselben Code, und Kassen oder Marktplätze ordnen den Artikel falsch zu. Händler und Plattformen prüfen die Herkunft der Nummern und lehnen nicht registrierte Codes häufig ab.',
          'Auch Einzelnummern von Dritten sind riskant: Sie gehören nicht zu deiner Firma, und der Eintrag in den Datenbanken weist auf den ursprünglichen Inhaber. Verlässlich ist nur eine Nummer aus deiner eigenen Basisnummer.',
        ],
      },
      {
        ueberschrift: 'Interne Nummern: der Bereich 2xx',
        absaetze: [
          'Für Anwendungen innerhalb eines Unternehmens sieht das System Nummern vor, die mit 2 beginnen. Sie dürfen in Lager, Kasse oder Warenwirtschaft eines Betriebs verwendet werden, aber nicht für den überregionalen Verkauf. Sie sind also kein Ersatz für eine echte EAN, wenn der Artikel an Händler geliefert wird.',
          'Ein Beispiel ist ein Hofladen, der Waren selbst auszeichnet. Dort reichen interne Nummern, weil niemand sonst den Code lesen muss.',
        ],
      },
      {
        ueberschrift: 'Was der Barcode-Generator leistet',
        absaetze: [
          'Der Barcode-Generator auf dieser Seite erzeugt das Bild eines Strichcodes aus einer Nummer und berechnet die Prüfziffer. Er vergibt keine Nummern und prüft nicht, ob eine Nummer bei GS1 registriert ist. Die Nummer musst du also zuvor von GS1 haben oder eine interne Nummer verwenden.',
        ],
      },
      {
        ueberschrift: 'Vorbereitung auf den Antrag',
        absaetze: [
          'Überlege vorab, wie viele Artikel und Varianten du führst. Jede Variante, die sich im Handel unterscheidet, etwa Größe, Geschmack oder Verpackungseinheit, braucht eine eigene Nummer. Aus der Basisnummer ergibt sich, wie viele Artikelnummern dir zur Verfügung stehen.',
          'Lege eine übersichtliche Liste an, in der jede vergebene Nummer mit Artikelbezeichnung steht. So vermeidest du doppelte Vergaben und findest später schnell heraus, welcher Code zu welchem Produkt gehört. Fragen zu Bedingungen, Laufzeit und Kosten beantwortet GS1 Germany direkt, bitte frage dort nach den aktuellen Angaben.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wo beantrage ich eine EAN-Nummer?',
        antwort: 'In Deutschland bei GS1 Germany. Dort bekommst du eine Basisnummer, aus der du deine Artikelnummern bildest.',
      },
      {
        frage: 'Kann ich einen EAN-Code kostenlos erzeugen?',
        antwort: 'Das Bild des Codes ja, mit diesem Generator. Eine gültige Nummer für den Handel ist an die Lizenz von GS1 gebunden.',
      },
      {
        frage: 'Darf ich mir eine Nummer selbst ausdenken?',
        antwort: 'Für den Handel nein, denn die Nummer könnte schon vergeben sein. Für interne Zwecke gibt es den Bereich mit der 2 am Anfang.',
      },
      {
        frage: 'Was bedeuten die Ziffern 400 bis 440?',
        antwort: 'Es ist das GS1-Präfix für Deutschland. Es zeigt, welche GS1-Organisation die Nummer vergeben hat.',
      },
      {
        frage: 'Reicht eine interne 2xx-Nummer für Amazon oder den Einzelhandel?',
        antwort: 'In der Regel nicht. Händler und Marktplätze verlangen eine auf dein Unternehmen registrierte GTIN.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
    sprache: 'de',
  },
};
