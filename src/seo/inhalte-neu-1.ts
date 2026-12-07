import type { SeoSeite } from './typen';

export const SEO_NEU_1: Record<string, SeoSeite> = {
  '/speisekarte-qr-code': {
    pfad: '/speisekarte-qr-code',
    keywords: 'speisekarte qr code, menü qr code, restaurant qr code, getränkekarte qr code',
    kategorie: 'qr',
    titel: 'Speisekarte QR-Code erstellen – kostenlos, ohne Abo',
    beschreibung: 'Speisekarte QR-Code kostenlos erstellen: Link zur Online-Karte oder zum PDF einfügen, Code herunterladen und auf den Tisch stellen. Ohne Abo, ohne Anmeldung.',
    h1: 'Speisekarte QR-Code erstellen',
    einleitung: 'Ein Speisekarte QR-Code führt deine Gäste per Handykamera direkt zur Online-Karte oder zu einem PDF. Du fügst die Adresse ein, lädst den Code herunter und druckst ihn auf Tischaufsteller, Platzdeckchen oder Aufkleber.',
    schritte: [
      'Lege deine Speisekarte online ab, zum Beispiel als Seite auf deiner Website oder als PDF-Datei, und kopiere die vollständige Adresse.',
      'Füge die Adresse im Feld „URL / Link“ ein, am besten mit https:// am Anfang.',
      'Scanne die Vorschau mit deinem Handy und prüfe, ob die Karte sich gut lesen lässt.',
      'Stelle Farbe und Druckgröße ein und lade den Code als PNG oder SVG herunter.',
      'Drucke einen Probeausdruck, teste ihn mit mehreren Handys und erst dann die ganze Auflage.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Wie funktioniert der QR-Code für die Speisekarte?',
        absaetze: [
          'Der Code enthält nichts anderes als die Webadresse deiner Speisekarte. Scannt ein Gast ihn mit der Kamera-App, öffnet das Handy diese Adresse im Browser. Die Speisekarte selbst liegt also nicht im Code, sondern auf einem Server, den du bestimmst, etwa deiner eigenen Website oder einem Speicherplatz, der Dateien per Link anzeigen kann.',
          'Der Generator hier erstellt einen statischen Code. Die Adresse steckt fest im Bild, es gibt keinen Zwischendienst und damit auch nichts, was abgeschaltet oder kostenpflichtig werden könnte. Der Code funktioniert so lange, wie die verlinkte Seite erreichbar ist.',
        ],
      },
      {
        ueberschrift: 'Speisekarte aktualisieren, ohne neu zu drucken',
        absaetze: [
          'Ein gedruckter statischer Code lässt sich nicht ändern. Trotzdem musst du ihn nicht neu drucken, wenn sich die Karte ändert: Solange die verlinkte Adresse gleich bleibt, kannst du den Inhalt dahinter jederzeit austauschen. Ersetze bei einem PDF einfach die Datei unter demselben Namen, bei einer Website-Seite den Text.',
          'Ändert sich dagegen die Adresse selbst, zum Beispiel weil du die Website wechselst oder die Datei umbenennst, führt der alte Code ins Leere. Wähle deshalb von Anfang an eine dauerhafte, kurze Adresse, die du nicht mehr anfassen willst.',
        ],
      },
      {
        ueberschrift: 'Tischaufsteller, Größe und Platzierung',
        absaetze: [
          'Auf einem Tischaufsteller wird der Code aus etwa 30 bis 50 cm Abstand gescannt. Eine Kantenlänge von 3 bis 4 cm genügt dafür meist. Auf Aufklebern am Fenster oder auf Plakaten, die man aus größerer Entfernung liest, muss der Code entsprechend größer sein. Als Faustregel gilt Scanabstand geteilt durch 10.',
          'Halte rund um den Code einen freien Rand von vier Modulbreiten frei und drucke dunkel auf hell. Beschrifte den Code kurz, etwa mit „Speisekarte scannen“, damit Gäste wissen, was sie erwartet. Wische Aufsteller regelmäßig ab, denn Fettflecken und Kratzer verschlechtern die Lesbarkeit.',
        ],
        liste: [
          'Die verlinkte Seite muss am Handy gut lesbar sein, also ohne Zoomen und mit kleiner Dateigröße.',
          'Biete für Gäste ohne Handy zusätzlich eine gedruckte Karte an.',
          'Prüfe regelmäßig, ob der Link noch funktioniert.',
        ],
      },
      {
        ueberschrift: 'Häufige Fehler vermeiden',
        absaetze: [
          'Der häufigste Fehler ist eine Speisekarte, die sich am Handy nicht komfortabel lesen lässt. Ein PDF im A3-Format oder mit winziger Schrift zwingt Gäste zum Zoomen und Wischen. Besser ist eine eigene Seite mit großer Schrift, klaren Kategorien und Preisen, oder ein PDF, das für das Hochformat am Handy gesetzt ist.',
          'Ein zweiter Fehler ist die Wahl einer Adresse, die später wegfällt. Wer die Speisekarte zum Beispiel auf einer Testseite oder in einem zeitlich begrenzten Zugang ablegt, steht nach Wochen mit unbrauchbaren Aufstellern da. Lege die Karte unter einer Adresse ab, die du dauerhaft behältst, und notiere sie dir.',
          'Denke außerdem an Allergen- und Zusatzstoffhinweise: Sie gehören weiterhin in die Karte oder müssen auf andere Weise zugänglich sein. Ein QR-Code ersetzt diese Pflichtangaben nicht, er ist nur der Weg zur Karte. Kläre im Zweifel mit der zuständigen Behörde, was in deinem Betrieb gilt.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Kann ich die Speisekarte hinter dem Code später ändern?',
        antwort: 'Ja, solange die verlinkte Adresse gleich bleibt. Tausche den Inhalt der Seite oder die PDF-Datei unter derselben Adresse aus. Der gedruckte Code bleibt gültig.',
      },
      {
        frage: 'Läuft der Speisekarten-QR-Code ab?',
        antwort: 'Der Code selbst nicht, denn er enthält nur die Adresse. Er funktioniert, solange die verlinkte Seite oder Datei online erreichbar ist.',
      },
      {
        frage: 'Brauche ich eine eigene Website für die Speisekarte?',
        antwort: 'Es braucht eine Adresse, unter der die Karte im Internet abrufbar ist. Das kann deine Website sein oder eine PDF-Datei, die du über einen Speicherdienst per Link freigibst.',
      },
      {
        frage: 'Wie groß muss der Code auf dem Tisch sein?',
        antwort: 'Für einen Scanabstand von 30 bis 50 cm reichen meist 3 bis 4 cm Kantenlänge. Teste den Ausdruck vorab mit mehreren Handys.',
      },
      {
        frage: 'Kann ich ein Logo in den Code setzen?',
        antwort: 'Ja, der Generator erlaubt ein kleines Logo. Halte es klein und teste den Ausdruck, weil ein Logo einen Teil des Codes verdeckt.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
    sprache: 'de',
  },

  '/pdf-qr-code': {
    pfad: '/pdf-qr-code',
    keywords: 'pdf qr code, pdf qr code erstellen, dokument qr code, flyer qr code',
    kategorie: 'qr',
    titel: 'PDF QR-Code erstellen – kostenlos, ohne Abo',
    beschreibung: 'PDF QR-Code kostenlos erstellen: Link zur online liegenden PDF-Datei einfügen und Code als PNG oder SVG laden. Ohne Abo, ohne Anmeldung, direkt im Browser.',
    h1: 'PDF QR-Code erstellen',
    einleitung: 'Ein PDF QR-Code öffnet beim Scannen eine PDF-Datei auf dem Handy, zum Beispiel Prospekt, Preisliste oder Anleitung. Die Datei muss dafür online unter einer festen Adresse liegen, der Generator lädt selbst nichts hoch.',
    schritte: [
      'Lege die PDF-Datei online ab, etwa auf deiner eigenen Website oder in einer Cloud mit Freigabe per Link, und kopiere die Adresse.',
      'Öffne die Adresse zur Kontrolle in einem privaten Browserfenster, um sicherzugehen, dass sie ohne Anmeldung funktioniert.',
      'Füge die Adresse im Feld „URL / Link“ des Generators ein.',
      'Wähle Farbe und Größe und lade den Code als PNG oder SVG herunter.',
      'Scanne den Code mit dem Handy und prüfe, ob die PDF-Datei sich öffnet und lesbar ist.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Was ein PDF-QR-Code wirklich enthält',
        absaetze: [
          'Ein QR-Code kann keine ganze PDF-Datei speichern. Er enthält nur die Internetadresse, unter der die Datei abrufbar ist. Das Handy öffnet diese Adresse, lädt die Datei herunter oder zeigt sie im Browser an. Ohne Internetverbindung kann der Empfänger die PDF-Datei deshalb nicht öffnen.',
          'Der Generator auf dieser Seite arbeitet komplett im Browser und lädt keine Dateien hoch. Du brauchst daher einen Ort, an dem die PDF-Datei öffentlich erreichbar ist.',
        ],
      },
      {
        ueberschrift: 'Wo die PDF-Datei liegen kann',
        absaetze: [
          'Am zuverlässigsten ist die eigene Website: Du kennst die Adresse, kannst die Datei jederzeit ersetzen und bist von keinem fremden Dienst abhängig. Alternativ funktionieren Cloud-Speicher, die einen Freigabelink erzeugen. Stelle die Freigabe so ein, dass jeder mit dem Link die Datei ansehen darf, sonst scheitern Empfänger an einer Anmeldeseite.',
          'Achte darauf, dass der Link dauerhaft bleibt. Wenn du die Datei löschst, umbenennst oder die Freigabe entziehst, läuft der gedruckte Code ins Leere. Ersetzt du dagegen die Datei unter genau demselben Namen und derselben Adresse, kannst du den Inhalt aktualisieren, ohne den Code neu zu drucken.',
        ],
      },
      {
        ueberschrift: 'Dateigröße und Lesbarkeit am Handy',
        absaetze: [
          'Viele Scanner sind unterwegs im mobilen Netz. Halte die PDF-Datei deshalb klein, indem du Bilder komprimierst und nur die nötigen Seiten aufnimmst. Eine Datei, die erst nach langem Warten erscheint, wird oft abgebrochen.',
          'Prüfe außerdem, ob Schrift und Tabellen auf einem kleinen Bildschirm lesbar sind. Ein Prospekt im A4-Querformat mit kleiner Schrift ist am Handy mühsam. Eine einspaltige Fassung ist für Scanner angenehmer.',
        ],
        liste: [
          'Anleitungen, Datenblätter, Preislisten und Speisekarten sind typische Einsatzfälle.',
          'Drucke den Code mit einem kurzen Hinweis, was sich dahinter verbirgt.',
          'Teste den Ausdruck mit mindestens zwei verschiedenen Handys.',
        ],
      },
      {
        ueberschrift: 'Typische Einsatzfälle',
        absaetze: [
          'Ein PDF-QR-Code spart Platz auf Verpackungen und Plakaten, wo für den ganzen Text kein Raum ist. Typisch sind Bedienungsanleitungen auf Geräten, Datenblätter an Produkten, Preislisten im Laden, Programmhefte bei Veranstaltungen oder Formulare für Kunden. Der Empfänger scannt, liest und kann die Datei speichern oder weiterleiten.',
          'Wer viele Dokumente anbietet, legt sie sinnvollerweise auf einer Übersichtsseite ab und verlinkt den Code dorthin. So bleibt der Code derselbe, auch wenn neue Dateien hinzukommen. Das ist praktisch, wenn der Code auf gedrucktem Material steht, das lange im Umlauf bleibt.',
          'Beachte bei vertraulichen Dokumenten, dass jeder mit dem Link die Datei öffnen kann. Ein QR-Code ist kein Passwortschutz. Gib über diesen Weg nur Dateien frei, die auch öffentlich sein dürfen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Kann ich eine PDF-Datei direkt hochladen?',
        antwort: 'Nein. Der Generator lädt keine Dateien hoch. Die PDF-Datei muss bereits online liegen, zum Beispiel auf deiner Website oder in einer Cloud mit Freigabelink.',
      },
      {
        frage: 'Kann ich die PDF-Datei später austauschen?',
        antwort: 'Ja, wenn die Adresse unverändert bleibt. Ersetze die Datei unter demselben Namen und Ort, dann zeigt der alte Code die neue Fassung.',
      },
      {
        frage: 'Funktioniert der Code ohne Internet?',
        antwort: 'Nein. Der Code enthält nur die Adresse der Datei. Zum Öffnen braucht das Handy eine Internetverbindung.',
      },
      {
        frage: 'Läuft der PDF-QR-Code ab?',
        antwort: 'Der Code nicht. Er funktioniert, solange die PDF-Datei unter der Adresse erreichbar ist. Es gibt keinen Weiterleitungsdienst, den jemand abschalten könnte.',
      },
      {
        frage: 'Warum öffnet sich eine Anmeldeseite statt der PDF-Datei?',
        antwort: 'Dann ist die Freigabe zu streng eingestellt. Erlaube bei deinem Speicherdienst den Zugriff für alle mit dem Link und teste in einem privaten Browserfenster.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
    sprache: 'de',
  },

  '/paypal-qr-code': {
    pfad: '/paypal-qr-code',
    keywords: 'paypal qr code, paypal.me qr code, spenden qr code, bezahlen qr code',
    kategorie: 'qr',
    titel: 'PayPal QR-Code erstellen – PayPal.Me-Link als Code',
    beschreibung: 'PayPal QR-Code kostenlos erstellen: Deinen PayPal.Me-Link mit oder ohne Betrag einfügen und als Code herunterladen. Ohne Abo, direkt im Browser, ohne Anmeldung.',
    h1: 'PayPal QR-Code erstellen',
    einleitung: 'Mit einem PayPal QR-Code können andere dich per Handykamera bezahlen: Der Code führt zu deinem PayPal.Me-Link, auf Wunsch mit festem Betrag. Du erzeugst ihn hier kostenlos aus dem Link.',
    schritte: [
      'Richte bei PayPal deinen persönlichen PayPal.Me-Link ein. Er sieht aus wie paypal.me/deinname.',
      'Hänge für einen festen Betrag den Betrag an, zum Beispiel paypal.me/deinname/15, oder lasse den Betrag weg.',
      'Füge den vollständigen Link mit https:// im Feld „URL / Link“ des Generators ein.',
      'Scanne die Vorschau mit dem Handy und kontrolliere, ob deine PayPal.Me-Seite und der Betrag richtig erscheinen.',
      'Lade den Code als PNG oder SVG herunter und drucke ihn auf Rechnung, Flyer oder Theke.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Was ist ein PayPal.Me-Link?',
        absaetze: [
          'PayPal.Me ist eine Funktion von PayPal, mit der du einen persönlichen Link zum Bezahlen erhältst. Er hat die Form paypal.me/name. Wer ihn öffnet, landet auf einer Seite, auf der er dir Geld senden kann. Hängst du einen Betrag an, etwa paypal.me/name/15, ist dieser Betrag vorausgefüllt.',
          'Der QR-Code enthält genau diesen Link und sonst nichts. Der Bezahlvorgang selbst läuft bei PayPal ab. Der Generator speichert keine Daten und erfährt nichts über Zahlungen.',
        ],
      },
      {
        ueberschrift: 'Mit oder ohne festen Betrag',
        absaetze: [
          'Ein Code ohne Betrag eignet sich für Trinkgeld, Spenden oder wechselnde Rechnungen: Der Zahlende trägt die Summe selbst ein. Ein Code mit Betrag passt, wenn immer derselbe Preis anfällt, etwa für einen Kurs, ein Heft oder einen Stand auf dem Markt.',
          'Weil der Code statisch ist, steckt der Betrag fest im Bild. Soll sich der Preis ändern, brauchst du einen neuen Code. Willst du mehrere Preise anbieten, erstelle für jeden Betrag einen eigenen Code und beschrifte ihn deutlich.',
        ],
      },
      {
        ueberschrift: 'Tipps für Druck und Sicherheit',
        absaetze: [
          'Kontrolliere vor dem Druck, dass der Link zu deinem Konto führt und der Name richtig geschrieben ist. Ein Tippfehler im Namen leitet Zahlungen an eine fremde Person. Prüfe das Ergebnis nach dem Scannen auf dem Handy, bevor du den Code verteilst.',
          'Klebe gedruckte Codes nicht über fremde Codes und lasse deinen Code nicht unbeaufsichtigt an öffentlichen Orten hängen, wo ihn jemand überkleben könnte. Beschrifte den Code, damit Kunden wissen, dass sie an dich zahlen. Mindestens 2 × 2 cm Kantenlänge sind für den Nahbereich sinnvoll, ein freier Rand von vier Modulbreiten gehört dazu.',
        ],
      },
      {
        ueberschrift: 'Wofür sich der Code eignet',
        absaetze: [
          'Ein PayPal-Code passt dort, wo kleine Beträge schnell und ohne Bargeld bezahlt werden sollen: am Marktstand, bei Vereinsfesten, für Spenden, bei Nachhilfe oder auf einer privaten Rechnung. Der Zahlende scannt, sieht deinen Namen samt Betrag und bestätigt in seiner PayPal-App oder im Browser.',
          'Für Rechnungen im Geschäftsverkehr kann der Code zusätzlich zur Bankverbindung angegeben werden. Ob und wie du PayPal im Geschäft nutzt, regeln die Bedingungen von PayPal. Lies sie, bevor du den Code an Kunden gibst, und kläre mit deinem Steuerberater, wie du Zahlungen buchst.',
          'Ein Hinweis zur Bedienung: Welche Zahlungsarten der Zahlende auf der PayPal-Seite nutzen kann, bestimmt PayPal. Biete deshalb eine zweite Möglichkeit an, wenn du alle Kunden erreichen willst.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wo finde ich meinen PayPal.Me-Link?',
        antwort: 'In deinem PayPal-Konto unter den Einstellungen für PayPal.Me. Dort legst du den Namen für deinen Link fest.',
      },
      {
        frage: 'Kann ich einen Betrag im Code festlegen?',
        antwort: 'Ja. Hänge den Betrag an den Link an, zum Beispiel paypal.me/deinname/15. Der Betrag ist dann beim Öffnen vorausgefüllt.',
      },
      {
        frage: 'Kann ich den Betrag später ändern?',
        antwort: 'Nein. Der Code ist statisch, der Link steckt fest im Bild. Für einen anderen Betrag erstellst du einen neuen Code.',
      },
      {
        frage: 'Speichert der Generator meine Zahlungsdaten?',
        antwort: 'Nein. Er läuft im Browser, speichert nichts und verarbeitet keine Zahlungen. Der Code enthält nur den Link.',
      },
      {
        frage: 'Läuft der Code ab?',
        antwort: 'Der Code nicht. Er funktioniert, solange dein PayPal.Me-Link bei PayPal aktiv ist.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
    sprache: 'de',
  },

  '/standort-qr-code': {
    pfad: '/standort-qr-code',
    keywords: 'standort qr code, google maps qr code, geo qr code, adresse qr code',
    kategorie: 'qr',
    titel: 'Standort QR-Code erstellen – Koordinaten & Google Maps',
    beschreibung: 'Standort QR-Code kostenlos erstellen: Breiten- und Längengrad eingeben oder aktuellen Standort nutzen, als Google-Maps- oder geo:-Link. Ohne Abo, im Browser.',
    h1: 'Standort QR-Code erstellen',
    einleitung: 'Ein Standort QR-Code öffnet beim Scannen die Karten-App mit einem festen Ort, zum Beispiel deinem Geschäft, einem Treffpunkt oder einem Parkplatz. Du gibst die Koordinaten ein oder nutzt deinen aktuellen Standort.',
    schritte: [
      'Trage im Feld „Breitengrad“ und „Längengrad“ die Koordinaten in Dezimalgrad ein, zum Beispiel 51.2277 und 6.7735.',
      'Alternativ klickst du auf „Meinen Standort verwenden“ und erlaubst dem Browser den Zugriff auf deinen Standort.',
      'Wähle das Format: „Google-Maps-Link (empfohlen)“ oder „geo:-Link“.',
      'Scanne die Vorschau mit dem Handy und prüfe, ob der Ort richtig auf der Karte erscheint.',
      'Lade den Code als PNG oder SVG herunter und drucke ihn.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Koordinaten in Google Maps ablesen',
        absaetze: [
          'Am Computer klickst du in Google Maps mit der rechten Maustaste auf den gewünschten Punkt. Ganz oben im Menü erscheinen die Koordinaten, ein Klick darauf kopiert sie. Am Handy hältst du den Finger auf dem Punkt, bis eine Markierung erscheint, und liest die Zahlen in der Suchleiste oder im Infofenster ab.',
          'Die Zahlen stehen in Dezimalgrad, etwa 51.2277, 6.7735. Die erste Zahl ist der Breitengrad (Nord-Süd), die zweite der Längengrad (Ost-West). In Deutschland sind beide Werte positiv. Als Dezimaltrennzeichen dient ein Punkt, kein Komma.',
        ],
      },
      {
        ueberschrift: 'Google-Maps-Link oder geo:-Link',
        absaetze: [
          'Der Google-Maps-Link ist eine normale Webadresse. Sie öffnet auf fast jedem Gerät den Browser oder die Maps-App und zeigt den Punkt, wird deshalb empfohlen. Der geo:-Link ist ein Standard für Ortsangaben. Er öffnet die Karten-App, die das Gerät als Standard eingestellt hat, etwa Apple Karten oder eine andere Navigations-App.',
          'Nicht jedes Gerät reagiert auf geo:-Links gleich zuverlässig, eine Webadresse funktioniert dagegen fast überall. Entscheide dich im Zweifel für den Google-Maps-Link und teste den Code mit einem iPhone und einem Android-Gerät.',
        ],
      },
      {
        ueberschrift: 'Typische Einsatzfälle und Genauigkeit',
        absaetze: [
          'Standort-Codes eignen sich für Wegbeschreibungen auf Einladungen, Hinweise zu Eingängen und Parkplätzen, Treffpunkte bei Veranstaltungen, Fundorte, Ferienwohnungen oder Baustellen. Bei Wanderungen oder Gelände ohne Adresse ersetzen Koordinaten die fehlende Hausnummer.',
          'Die Funktion „Meinen Standort verwenden“ nutzt die Ortung deines Geräts. Am Computer ohne GPS kann sie ungenau sein. Prüfe das Ergebnis deshalb auf der Karte und korrigiere bei Bedarf die Werte von Hand. Dein Standort wird nur im Browser verwendet und nicht gespeichert.',
        ],
      },
      {
        ueberschrift: 'Hinweise für die Praxis',
        absaetze: [
          'Prüfe vor dem Druck jeden Code einmal auf der Karte, denn ein vertauschter Breiten- und Längengrad setzt den Punkt in einen ganz anderen Teil der Welt. In Deutschland liegt der Breitengrad ungefähr zwischen 47 und 55, der Längengrad zwischen 6 und 15, daran erkennst du eine Verwechslung schnell.',
          'Für Hinweisschilder am Eingang oder Parkplatz lohnt es sich, den Punkt genau dort zu setzen, wo Besucher ankommen, nicht auf das Gebäude in der Mitte. Bei großen Geländen erstelle mehrere Codes für Eingänge und Parkplätze.',
          'Kombiniere den Code mit einer gedruckten Adresse. Wer keine Karten-App hat oder den Code nicht scannen kann, findet so ebenfalls zum Ziel.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie lese ich Koordinaten in Google Maps ab?',
        antwort: 'Am Computer mit der rechten Maustaste auf den Punkt klicken, am Handy den Finger auf dem Punkt halten. Die Zahlen erscheinen im Menü oder in der Suchleiste.',
      },
      {
        frage: 'Welches Format ist besser?',
        antwort: 'Der Google-Maps-Link wird empfohlen, weil er auf fast allen Geräten funktioniert. Der geo:-Link öffnet die vom Gerät bevorzugte Karten-App, reagiert aber nicht überall gleich.',
      },
      {
        frage: 'Wird mein Standort gespeichert?',
        antwort: 'Nein. Der Generator läuft im Browser. Der abgefragte Standort wird nur zum Erzeugen des Codes genutzt.',
      },
      {
        frage: 'Kann ich den Ort später ändern?',
        antwort: 'Nein. Der Code ist statisch, die Koordinaten stecken fest im Bild. Für einen anderen Ort erstellst du einen neuen Code.',
      },
      {
        frage: 'Funktioniert der Code ohne Internet?',
        antwort: 'Der Scan selbst ja, aber die Karte braucht in der Regel Internet, um Kacheln zu laden, außer die Karte ist offline gespeichert.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
    sprache: 'de',
  },

  '/girocode-qr-code': {
    pfad: '/girocode-qr-code',
    keywords: 'girocode erstellen, epc qr code, sepa überweisung qr code, zahlungs qr code',
    kategorie: 'qr',
    titel: 'GiroCode erstellen – EPC-QR-Code für SEPA-Überweisung',
    beschreibung: 'GiroCode kostenlos erstellen: Empfänger, IBAN, Betrag und Verwendungszweck eingeben, EPC-QR-Code laden und per Banking-App scannen. Ohne Abo, im Browser.',
    h1: 'GiroCode (EPC-QR-Code) erstellen',
    einleitung: 'Ein GiroCode ist ein QR-Code, den Banking-Apps als SEPA-Überweisung einlesen: Empfänger, IBAN, Betrag und Verwendungszweck sind schon eingetragen. Du erstellst ihn hier kostenlos und fügst ihn zum Beispiel in Rechnungen ein.',
    schritte: [
      'Trage im Feld „Empfänger (Name)“ den Kontoinhaber ein (höchstens 70 Zeichen) und gib im Feld „IBAN“ die Kontonummer ein. Der Generator prüft die Prüfsumme der IBAN.',
      'Ergänze optional „BIC (optional)“ und „Betrag in EUR (optional)“. Ohne Betrag legt der Zahlende die Summe selbst fest.',
      'Schreibe im Feld „Verwendungszweck (optional)“ den Zahlungsgrund (höchstens 140 Zeichen), zum Beispiel die Rechnungsnummer.',
      'Scanne die Vorschau mit einer Banking-App mit Scan-Funktion und vergleiche alle Felder.',
      'Lade den Code als PNG oder SVG herunter und füge ihn in Rechnung oder Spendenaufruf ein.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Was ist ein GiroCode?',
        absaetze: [
          'Der GiroCode ist ein QR-Code nach dem Standard des European Payments Council (EPC069-12), daher auch EPC-QR-Code genannt. Er legt fest, wie die Daten einer SEPA-Überweisung in einem QR-Code abgelegt werden. Banking-Apps, die eine Scan-Funktion haben, lesen den Code und übernehmen die Daten in ein Überweisungsformular. Der Zahlende muss die Überweisung noch bestätigen.',
          'Der Standard gilt nur für Überweisungen in Euro im SEPA-Raum. Andere Währungen sind nicht vorgesehen. Der Code enthält Empfänger, IBAN, optional BIC, Betrag und Verwendungszweck. Die Zahlung selbst läuft über die Bank des Zahlenden, der Generator sieht davon nichts.',
        ],
      },
      {
        ueberschrift: 'Die Felder im Einzelnen',
        absaetze: [
          'Beim Empfänger sind bis zu 70 Zeichen erlaubt, beim Verwendungszweck bis zu 140. Die IBAN wird auf die Prüfsumme geprüft, sodass Tippfehler auffallen. Die BIC ist bei SEPA-Überweisungen im Inland nicht mehr nötig und kann leer bleiben. Der Betrag ist optional. Lässt du ihn weg, trägt der Zahlende ihn selbst ein, das passt zu Spenden.',
          'Für Rechnungen empfiehlt es sich, Betrag und Rechnungsnummer im Verwendungszweck festzulegen. So ordnest du Zahlungseingänge leichter zu. Prüfe nach dem Scannen jedes Feld, denn der gedruckte Code ist statisch und kann nicht mehr korrigiert werden.',
        ],
      },
      {
        ueberschrift: 'Einsatz auf Rechnungen und Spendenaufrufen',
        absaetze: [
          'GiroCodes stehen häufig auf Rechnungen, Mahnungen, Spendenbriefen und Vereinsbeiträgen. Der Kunde scannt den Code mit der Banking-App am Handy und spart das Abtippen einer langen IBAN. Das senkt Tippfehler bei der Überweisung.',
          'Drucke den Code mindestens 2 × 2 cm groß, besser etwas größer, mit weißem Rand und ohne Farbverlauf. Da der Inhalt Text ist, enthält er mehr Daten als ein kurzer Link, und der Code wird dichter. Teste den Ausdruck mit mehreren Banking-Apps. Nicht jede Bank-App liest GiroCodes, wenn sie keine Scan-Funktion hat.',
        ],
      },
      {
        ueberschrift: 'Sicherheit und Prüfung',
        absaetze: [
          'Prüfe nach dem Erstellen jedes Feld in der Banking-App, besonders die IBAN. Der Generator prüft zwar die Prüfsumme, kann aber nicht feststellen, ob die IBAN dem richtigen Empfänger gehört. Ein falscher Empfänger bei richtiger Prüfsumme bleibt möglich.',
          'Gib einen GiroCode nur an Personen weiter, die ihn auch nutzen sollen. Auf einer Rechnung gehört der Code mit zum Empfänger, der Betrag stimmt mit dem Rechnungsbetrag überein. Bei einer Rechnungskorrektur brauchst du einen neuen Code, denn der alte bleibt unverändert.',
          'Auch beim Scannen fremder GiroCodes gilt: Vergleiche in der App Empfänger und IBAN, bevor du die Überweisung freigibst. Betrüger können Codes überkleben, und die Banking-App zeigt dir die Daten vor der Freigabe an.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Was ist der Unterschied zwischen GiroCode und EPC-QR-Code?',
        antwort: 'Keiner. GiroCode ist die in Deutschland gebräuchliche Bezeichnung für den EPC-QR-Code nach dem Standard des European Payments Council.',
      },
      {
        frage: 'Kann ich andere Währungen als Euro verwenden?',
        antwort: 'Nein. Der Standard ist für SEPA-Überweisungen in Euro gedacht.',
      },
      {
        frage: 'Ist die BIC Pflicht?',
        antwort: 'Nein, sie ist optional. Bei SEPA-Überweisungen genügt in der Regel die IBAN.',
      },
      {
        frage: 'Welche Apps lesen den GiroCode?',
        antwort: 'Banking-Apps mit Scan-Funktion für QR-Codes. Ob deine Bank dazugehört, siehst du in der App im Bereich Überweisung.',
      },
      {
        frage: 'Speichert der Generator meine IBAN?',
        antwort: 'Nein. Der Generator läuft im Browser, die Daten werden nicht gespeichert und nicht übertragen.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
    sprache: 'de',
  },
};
