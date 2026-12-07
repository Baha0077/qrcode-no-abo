import type { SeoSeite } from './typen';

export const SEO_QR: Record<string, SeoSeite> = {
  '/visitenkarten-qr-code': {
    pfad: '/visitenkarten-qr-code',
    kategorie: 'qr',
    titel: 'Visitenkarten QR-Code Generator (vCard)',
    beschreibung: 'Visitenkarten-QR-Code als vCard erstellen: Name, Telefon, E-Mail und Adresse in einem Scan ins Adressbuch. Kostenlos, ohne Abo, ohne Ablaufdatum.',
    h1: 'Visitenkarten QR-Code Generator (vCard)',
    einleitung: 'Mit einem vCard-QR-Code übernimmt das Handy deine Kontaktdaten per Scan ins Adressbuch, ohne dass jemand etwas abtippen muss. Du trägst die Daten ein, lädst den Code herunter und druckst ihn auf Visitenkarte, E-Mail-Signatur oder Messeflyer.',
    schritte: [
      'Gib Vorname, Nachname, Firma, Position, E-Mail, Telefon, Mobil, Website, Adresse und optional LinkedIn und Notizen ein.',
      'Aktiviere bei wenig Platz den Kompakt-Modus: Er reduziert die Daten auf Name, Telefon, E-Mail und Firma.',
      'Wähle Farbe, Rahmen und bei Bedarf ein Logo und stelle die Druckgröße ein.',
      'Lade den Code als PNG, SVG, EPS oder JPEG herunter. Alternativ exportierst du die Kontaktdaten als VCF-Datei.',
      'Scanne den Code mit der Handykamera und prüfe, ob der Kontakt vollständig angelegt wird.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Was steckt in einem vCard-QR-Code?',
        absaetze: [
          'Ein vCard-QR-Code enthält eine digitale Visitenkarte im vCard-Format, einem Standard für Kontaktdaten. Der Text beginnt mit BEGIN:VCARD und endet mit END:VCARD. Dazwischen stehen Felder wie N (Name), FN (vollständiger Name), ORG (Firma), TITLE (Position), TEL (Telefon), EMAIL, URL, ADR (Adresse) und NOTE. Der Generator erzeugt vCard 3.0, das Android und iPhone beim Scannen als neuen Kontakt anbieten.',
          'Die Kamera-App erkennt den Inhalt und schlägt vor, den Kontakt zu speichern. Der Empfänger muss nichts installieren und braucht kein Internet, denn alle Daten stecken im Code selbst.',
        ],
      },
      {
        ueberschrift: 'Kompakt-Modus und Datenmenge',
        absaetze: [
          'Je mehr Text im Code steckt, desto mehr und desto kleinere Quadrate (Module) hat er. Eine vollständige vCard mit Adresse, Website und Notiz erzeugt einen dichten Code, der auf einer Visitenkarte von 85 × 55 mm schwer lesbar wird. Der Kompakt-Modus lässt Position, Adresse, Website und Notizen weg und hält den Code übersichtlich.',
          'Als Faustregel gilt: Was der Empfänger sofort braucht, gehört in den Code, also Name, Telefonnummer, E-Mail. Alles andere steht ohnehin auf der Karte oder auf deiner Website. Die Seite zeigt unter dem Code eine empfohlene Mindestgröße, die mit der Datenmenge wächst.',
        ],
        liste: [
          'Kompakt-Modus: Name, Telefon (sonst Mobil), E-Mail, Firma.',
          'Voll: zusätzlich Position, Mobil, Website, Adresse, LinkedIn und Notizen.',
          'Zusätzlich möglich: JSON speichern und laden, um Daten wiederzuverwenden.',
        ],
      },
      {
        ueberschrift: 'Druck auf der Visitenkarte',
        absaetze: [
          'Plane für den Code mindestens etwa 2 × 2 cm ein und teste ihn im Druck. Lass rundherum einen freien Rand von vier Modulbreiten, auch wenn die Karte farbig ist. Setze den Code auf eine helle Fläche und wähle dunkle Farben, denn Hell-auf-Dunkel und sehr blasse Farben scannen schlechter.',
          'Wenn du ein Logo einsetzt, verwendet die Seite automatisch die höhere Fehlerkorrektur Q, damit der überdeckte Bereich im Code verkraftet wird. Halte das Logo klein und teste den Ausdruck mit mehreren Handys.',
          'Typische Fehler sind ein zu kleiner Code, ein Rahmen oder Hintergrundmuster direkt am Code und Tippfehler in Telefonnummer oder E-Mail. Nach dem Druck lassen sich diese Fehler nicht mehr korrigieren, weil der Code statisch ist.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Welche Daten kann ich in einen Visitenkarten-QR-Code packen?',
        antwort: 'Vorname, Nachname, Firma, Position, E-Mail, Telefon, Mobilnummer, Website, Adresse (Straße, PLZ, Ort), LinkedIn-Adresse und Notizen. Im Kompakt-Modus sind es nur Name, Telefon, E-Mail und Firma.',
      },
      {
        frage: 'Kann ich meine Kontaktdaten später ändern?',
        antwort: 'Nein. Der Code ist statisch, die Daten stecken fest im Bild. Ändert sich zum Beispiel deine Nummer, erstellst du einen neuen Code und druckst ihn neu.',
      },
      {
        frage: 'Läuft der Code irgendwann ab?',
        antwort: 'Nein. Es gibt kein Ablaufdatum und keinen Dienst, der abgeschaltet werden könnte, weil alle Daten im Code selbst stehen.',
      },
      {
        frage: 'Wie groß muss der QR-Code auf der Visitenkarte sein?',
        antwort: 'Als Richtwert etwa 2 × 2 cm, bei vollständiger vCard eher mehr. Die Seite blendet eine empfohlene Mindestgröße ein. Teste den Druck immer mit einem echten Handy.',
      },
      {
        frage: 'Funktioniert der Code mit iPhone und Android?',
        antwort: 'Ja. Die Kamera-Apps beider Systeme erkennen vCard-Codes und bieten an, einen neuen Kontakt anzulegen. Ein extra Scanner ist nicht nötig.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/link-qr-code': {
    pfad: '/link-qr-code',
    kategorie: 'qr',
    titel: 'Link QR-Code erstellen – URL-Generator kostenlos',
    beschreibung: 'QR-Code für jeden Link oder jede Website erstellen. Sofort scanbar, kostenlos, ohne Abo und ohne Ablaufdatum. Download als PNG, SVG, EPS oder JPEG.',
    h1: 'Link QR-Code erstellen – URL in QR-Code umwandeln',
    einleitung: 'Füge eine Webadresse ein und erhalte sofort einen scanbaren QR-Code. Er läuft nie ab, weil die Adresse direkt im Bild steckt und nicht über einen Weiterleitungsdienst geführt wird.',
    schritte: [
      'Gib im Feld „URL / Link“ die vollständige Adresse ein, am besten mit https://.',
      'Kontrolliere die Vorschau und scanne sie einmal mit dem Handy.',
      'Stelle Farbe, optional Rahmen und Logo sowie die Druckgröße ein.',
      'Lade den QR-Code als PNG, SVG, EPS oder JPEG herunter.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Wie ein Link-QR-Code funktioniert',
        absaetze: [
          'Der Code enthält ausschließlich den Text der Adresse. Scannt jemand ihn mit der Handykamera, erkennt das Gerät eine Webadresse und bietet an, sie im Browser zu öffnen. Es gibt keinen Zwischenschritt über unseren oder einen fremden Server, deshalb entstehen keine Weiterleitungen und keine Abhängigkeit von einem Anbieter.',
          'Die Kehrseite: Der Code zeigt für immer auf genau diese Adresse. Wird die Seite umgezogen oder gelöscht, führt der Code ins Leere. Wer gedruckte Codes lange nutzen will, kodiert besser eine Adresse unter eigener Kontrolle, etwa www.deine-firma.de/speisekarte, und legt dort bei Bedarf eine Weiterleitung auf das aktuelle Ziel an.',
        ],
      },
      {
        ueberschrift: 'Kurze Adressen machen den Code besser lesbar',
        absaetze: [
          'Jedes Zeichen mehr bedeutet mehr Quadrate im Code. Eine lange Adresse mit Tracking-Parametern erzeugt einen dichten Code, der im Druck eine größere Fläche braucht. Eine kurze, lesbare Adresse bleibt auch in kleiner Größe zuverlässig scannbar.',
          'Verwende nach Möglichkeit https statt http und schreibe die Adresse vollständig inklusive Protokoll. Prüfe vor dem Druck, dass die Seite auf dem Handy funktioniert, ohne Login und ohne Desktop-Ansicht.',
        ],
        liste: [
          'Kurze, saubere Adresse ohne unnötige Parameter wählen.',
          'Zielseite für Mobilgeräte prüfen.',
          'Code in realer Größe und mit zwei Handys testen.',
          'Dunkle Module auf hellem Hintergrund verwenden.',
        ],
      },
      {
        ueberschrift: 'Statistik, Tracking und Einsatzorte',
        absaetze: [
          'Da der Code direkt auf das Ziel verweist, zählt er keine Scans. Willst du auswerten, wie oft er genutzt wird, hänge an die Adresse einen Kampagnen-Parameter (zum Beispiel utm_source=flyer) und lies ihn in deiner Webanalyse aus. Alternativ nutzt du für jede Auslage eine eigene Unterseite.',
          'Typische Einsatzorte sind Flyer, Plakate, Verpackungen, Schaufenster, Rechnungen und Präsentationen. Bei Plakaten, die aus der Entfernung gelesen werden, muss der Code groß genug sein: Als Daumenregel sollte die Scan-Entfernung etwa das Zehnfache der Codekante betragen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Läuft ein Link-QR-Code ab?',
        antwort: 'Nein. Der Code enthält die Adresse direkt und hat kein Ablaufdatum. Er funktioniert, solange die Zielseite erreichbar ist.',
      },
      {
        frage: 'Kann ich das Ziel des QR-Codes später ändern?',
        antwort: 'Nein, der Code ist statisch. Du kannst aber eine eigene Adresse kodieren und dort auf das jeweils aktuelle Ziel weiterleiten.',
      },
      {
        frage: 'Kann ich sehen, wie oft der Code gescannt wurde?',
        antwort: 'Der Generator zählt keine Scans. Nutze Parameter in der Adresse, etwa utm_source, und werte sie in deiner Webanalyse aus.',
      },
      {
        frage: 'Wie groß muss ein QR-Code mindestens sein?',
        antwort: 'Die Seite zeigt eine empfohlene Mindestgröße abhängig von der Länge der Adresse an. Kurze Links brauchen weniger Platz. Teste den Ausdruck immer mit einem Handy.',
      },
      {
        frage: 'Ist der Code auch für den kommerziellen Einsatz erlaubt?',
        antwort: 'Ja, die erzeugten Codes darfst du privat und gewerblich nutzen.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/google-bewertung-qr-code': {
    pfad: '/google-bewertung-qr-code',
    kategorie: 'qr',
    titel: 'Google Bewertung QR-Code erstellen – kostenlos',
    beschreibung: 'QR-Code für Google-Bewertungen erstellen: Kunden scannen und landen direkt im Bewertungsformular. Kostenlos, ohne Abo, mit Place ID oder Maps-Link.',
    h1: 'Google Bewertung QR-Code erstellen',
    einleitung: 'Mit diesem QR-Code gelangen Kunden mit einem Scan direkt zum Bewertungsformular deines Unternehmens bei Google. Du brauchst dafür nur den Maps-Link oder die Place ID deines Eintrags.',
    schritte: [
      'Öffne Google Maps, suche dein Unternehmen und klicke auf „Teilen“.',
      'Kopiere den Link und füge ihn im Feld „Google Maps Link oder Place ID“ ein, alternativ trägst du direkt die Place ID ein.',
      'Die Seite meldet, ob eine Place ID oder ein Link erkannt wurde.',
      'Passe Farbe, Rahmen und Druckgröße an und lade den Code herunter.',
      'Scanne ihn und prüfe, ob das Bewertungsformular deines Eintrags erscheint.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Wofür der Code gut ist',
        absaetze: [
          'Bewertungen bei Google beeinflussen, ob Kunden dein Unternehmen in Suche und Maps anklicken. Viele zufriedene Kunden schreiben aber keine, weil der Weg dorthin umständlich ist. Der QR-Code entfernt diese Hürde: Ein Scan öffnet das Formular für deinen Eintrag, ohne Suchen und ohne Tippen.',
          'Beliebte Orte für den Code sind der Tresen, die Rechnung oder der Kassenbon, die Speisekarte, das Praxisschild, die Verpackung und die Visitenkarte. Ein kurzer Satz daneben, etwa „Wie war dein Besuch?“, erklärt, wofür der Code da ist.',
        ],
      },
      {
        ueberschrift: 'Place ID oder Maps-Link',
        absaetze: [
          'Die Place ID ist die eindeutige Kennung deines Eintrags bei Google. Mit ihr baut der Generator die Adresse https://search.google.com/local/writereview?placeid=… zusammen, die direkt das Bewertungsfenster öffnet. Findest du die Place ID nicht, hilft das „Place ID Finder“-Werkzeug von Google, in dem du dein Unternehmen suchst.',
          'Wenn die automatische Erkennung aus einem eingefügten Maps-Link keine Place ID liefert, verwendet die Seite den Link selbst als Inhalt des Codes. Der Code öffnet dann dein Maps-Profil, von dem aus Kunden die Bewertung abgeben. Der direkte Weg über die Place ID ist für Kunden bequemer.',
        ],
      },
      {
        ueberschrift: 'Richtlinien und typische Fehler',
        absaetze: [
          'Google erlaubt es nicht, Bewertungen gegen Belohnung oder Rabatt zu erbitten, und filtert auffällige Muster. Bitte deshalb offen und ohne Gegenleistung um eine ehrliche Meinung. Die Bewertung selbst kann nur abgeben, wer ein Google-Konto hat und angemeldet ist.',
          'Häufige Fehler: ein Link zu einem falschen Standort bei mehreren Filialen (ein Code pro Standort erstellen), ein zu kleiner Code auf dem Bon und ein Eintrag, der noch nicht verifiziert ist. Teste den Code, bevor du ihn verteilst, mit einem Handy, das nicht mit deinem Unternehmenskonto angemeldet ist.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie finde ich die Place ID meines Unternehmens?',
        antwort: 'Mit dem Place ID Finder von Google suchst du dein Unternehmen und erhältst die Kennung. Alternativ kopierst du den Teilen-Link aus Google Maps und fügst ihn im Feld ein.',
      },
      {
        frage: 'Öffnet der Code direkt das Bewertungsfenster?',
        antwort: 'Mit einer Place ID ja: Der Code verweist auf die Bewertungsseite deines Eintrags. Bei einem eingefügten Maps-Link öffnet er die Adresse dieses Links, meist dein Profil.',
      },
      {
        frage: 'Brauchen Kunden ein Google-Konto?',
        antwort: 'Ja, eine Bewertung kann nur mit angemeldetem Google-Konto abgegeben werden.',
      },
      {
        frage: 'Darf ich Kunden für eine Bewertung belohnen?',
        antwort: 'Nein, Google untersagt in seinen Richtlinien Bewertungen gegen Anreize. Bitte ehrlich und ohne Gegenleistung um Feedback.',
      },
      {
        frage: 'Läuft der Google-Bewertungs-QR-Code ab?',
        antwort: 'Nein, der Code ist statisch. Er funktioniert, solange der Eintrag und die Place ID bestehen.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/wifi-qr-code': {
    pfad: '/wifi-qr-code',
    kategorie: 'qr',
    titel: 'WLAN QR-Code erstellen – WiFi-Zugang per Scan',
    beschreibung: 'WLAN-QR-Code erstellen: Gäste scannen und verbinden sich ohne Passwort-Tippen. Kostenlos, ohne Abo, Daten bleiben im Browser. Als PNG, SVG, EPS oder JPEG.',
    h1: 'WLAN QR-Code erstellen – WiFi-Passwort per Scan teilen',
    einleitung: 'Mit einem WLAN-QR-Code verbinden sich Gäste durch Scannen mit deinem Netzwerk, ohne ein langes Passwort abzutippen. Deine Zugangsdaten werden lokal im Browser verarbeitet und nicht übertragen.',
    schritte: [
      'Trage den Netzwerknamen (SSID) exakt so ein, wie er auf dem Handy angezeigt wird.',
      'Gib das Passwort ein.',
      'Wähle die Verschlüsselung: WPA/WPA2, WEP oder „Keine“ für ein offenes Netz.',
      'Passe Farbe und Druckgröße an und lade den Code herunter.',
      'Scanne ihn mit einem Handy, das noch nicht im Netz ist, und prüfe, ob die Verbindung zustande kommt.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Aufbau des WLAN-Codes',
        absaetze: [
          'Der Code enthält einen Text nach dem Schema WIFI:T:WPA;S:Netzwerkname;P:Passwort;;. T steht für den Verschlüsselungstyp, S für die SSID und P für das Passwort. Das Handy liest das Schema beim Scannen und bietet an, dem Netz beizutreten. Moderne iPhones und Android-Geräte erledigen das direkt über die Kamera.',
          'Beachte: Netzwerkname und Passwort stehen im Klartext im Code. Wer den Code fotografiert, kann das Passwort auslesen. Für ein Gäste-WLAN ist das gewollt, für dein internes Firmennetz solltest du den Code nicht aufhängen.',
        ],
      },
      {
        ueberschrift: 'Sonderzeichen und typische Fehler',
        absaetze: [
          'Die Schreibweise des Formats kennt Sonderzeichen: Semikolon, Komma, Doppelpunkt, Anführungszeichen und Backslash haben eine eigene Bedeutung und müssen im Standard mit einem vorangestellten Backslash maskiert werden. Der Generator übernimmt deine Eingabe unverändert. Enthält dein Passwort solche Zeichen, scanne den Code besonders gründlich und ändere im Zweifel das Passwort des Gäste-Netzes.',
          'Weitere Fehlerquellen sind Groß- und Kleinschreibung in der SSID, ein falsch gewählter Verschlüsselungstyp und Leerzeichen am Ende des Passworts. Wählst du „Keine“ für ein offenes Netz, wird kein Passwort benötigt.',
        ],
        liste: [
          'WPA/WPA2: für nahezu alle aktuellen Router.',
          'WEP: veraltet und unsicher, nur für alte Geräte.',
          'Keine: offenes Netz ohne Passwort.',
        ],
      },
      {
        ueberschrift: 'Wo der Code hängen sollte',
        absaetze: [
          'Sinnvolle Orte sind die Rezeption, der Wartebereich, das Gästezimmer, das Café oder das Ferienhaus. Drucke den Code mindestens in der Größe einer Postkarte, damit auch in schlechtem Licht schnell gescannt wird, und laminiere ihn matt, denn glänzende Folie spiegelt.',
          'Für ein Gäste-WLAN empfiehlt sich ein eigenes Netz, getrennt vom Firmen- oder Heimnetz. So kannst du das Passwort wechseln und einen neuen Code erstellen, ohne eigene Geräte neu einrichten zu müssen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie funktioniert ein WLAN-QR-Code?',
        antwort: 'Der Code enthält Netzwerkname, Verschlüsselungstyp und Passwort. Die Handykamera erkennt das Format und bietet an, dem Netz beizutreten.',
      },
      {
        frage: 'Ist das sicher?',
        antwort: 'Das Passwort steht im Klartext im Code. Jeder, der den Code sieht, kann das Netz nutzen. Verwende ihn daher für ein separates Gäste-WLAN.',
      },
      {
        frage: 'Was tun, wenn die Verbindung nicht klappt?',
        antwort: 'Prüfe die genaue Schreibweise der SSID, das Passwort und den Verschlüsselungstyp. Sonderzeichen im Passwort können Probleme machen.',
      },
      {
        frage: 'Läuft der WLAN-Code ab?',
        antwort: 'Nein, er ist gültig, bis du das Netz oder das Passwort änderst. Danach erstellst du einen neuen Code.',
      },
      {
        frage: 'Funktioniert das auch auf dem iPhone?',
        antwort: 'Ja, die Kamera-App aktueller iPhones erkennt WLAN-Codes und bietet den Beitritt an.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/email-qr-code': {
    pfad: '/email-qr-code',
    kategorie: 'qr',
    titel: 'E-Mail QR-Code Generator (mailto) kostenlos',
    beschreibung: 'E-Mail-QR-Code erstellen: Ein Scan öffnet eine vorausgefüllte Mail mit Empfänger, Betreff und Text. Kostenlos, ohne Abo, ohne Ablaufdatum, als PNG oder SVG.',
    h1: 'E-Mail QR-Code Generator',
    einleitung: 'Ein E-Mail-QR-Code öffnet beim Scannen das Mailprogramm mit Empfänger, Betreff und Nachricht schon ausgefüllt. Das spart deinen Kunden das Abtippen und dir Rückfragen wegen Tippfehlern.',
    schritte: [
      'Trage die E-Mail-Adresse des Empfängers ein.',
      'Ergänze optional Betreff und Nachricht.',
      'Prüfe die Vorschau und scanne sie mit dem Handy.',
      'Lade den Code als PNG, SVG, EPS oder JPEG herunter und platziere ihn in deinem Druckmaterial.',
    ],
    abschnitte: [
      {
        ueberschrift: 'So ist der Code aufgebaut',
        absaetze: [
          'Der Code folgt dem mailto-Schema. Die einfachste Form ist mailto:name@beispiel.de. Mit Betreff und Text wird daraus mailto:name@beispiel.de?subject=Anfrage&body=Hallo. Der Generator kodiert Leerzeichen und Sonderzeichen in Betreff und Text automatisch, sodass auch Umlaute und Satzzeichen funktionieren.',
          'Beim Scannen öffnet das Handy das Standard-Mailprogramm mit einem neuen, vorbereiteten Entwurf. Abgeschickt wird erst, wenn die Person selbst auf „Senden“ tippt.',
        ],
      },
      {
        ueberschrift: 'Sinnvolle Einsatzfälle',
        absaetze: [
          'E-Mail-Codes lohnen sich dort, wo eine bestimmte Anfrage immer gleich aussieht: Kontakt zum Support, Rückfrage zu einem Produkt, Anmeldung für einen Newsletter, Reklamation oder Terminwunsch. Ein vorbelegter Betreff wie „Anfrage zu Produkt X“ hilft dir, eingehende Mails gleich zuzuordnen.',
          'Auf Verpackungen, Plakaten und Anzeigen ist der Code eine Alternative zur Webadresse, wenn du kein Kontaktformular hast. Vermeide es, mehrere private Adressen öffentlich zu platzieren: Adressen in gedruckten Codes lassen sich nicht mehr zurückziehen und können automatisch ausgelesen werden.',
        ],
        liste: [
          'Eine Funktionsadresse wie kontakt@ statt persönlicher Adresse verwenden.',
          'Betreff kurz halten.',
          'Text nur als Vorschlag formulieren, die Person kann ihn ändern.',
        ],
      },
      {
        ueberschrift: 'Grenzen und Fehler',
        absaetze: [
          'Je mehr Text du vorgibst, desto größer und dichter wird der Code. Eine lange Nachricht macht ihn schwer lesbar. Beschränke dich auf zwei, drei Sätze, und teste den Ausdruck.',
          'Auf Geräten ohne eingerichtetes Mailprogramm kann das Öffnen scheitern. Webmail-Nutzer ohne Standard-App sehen dann unter Umständen nur eine Fehlermeldung. Für diese Fälle hilft ein zusätzlicher Hinweis mit der Adresse in Klartext neben dem Code.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wird die E-Mail automatisch gesendet?',
        antwort: 'Nein. Der Scan öffnet nur einen vorbereiteten Entwurf. Gesendet wird erst, wenn die Person selbst auf Senden tippt.',
      },
      {
        frage: 'Kann ich Betreff und Text vorgeben?',
        antwort: 'Ja. Beide Felder sind optional und werden beim Scannen in den Entwurf übernommen.',
      },
      {
        frage: 'Funktionieren Umlaute im Betreff?',
        antwort: 'Ja, der Generator kodiert Sonderzeichen automatisch passend für das mailto-Format.',
      },
      {
        frage: 'Kann ich die Adresse später ändern?',
        antwort: 'Nein, der Code ist statisch. Bei einer neuen Adresse erstellst du einen neuen Code.',
      },
      {
        frage: 'Läuft der Code ab?',
        antwort: 'Nein, er hat kein Ablaufdatum und funktioniert, solange die Adresse existiert.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/kalender-qr-code': {
    pfad: '/kalender-qr-code',
    kategorie: 'qr',
    titel: 'Kalender QR-Code erstellen – Termin per Scan',
    beschreibung: 'QR-Code für Termine erstellen: Ein Scan trägt Titel, Ort, Datum und Uhrzeit in den Handy-Kalender ein (iOS und Android). Kostenlos, ohne Abo, ohne Ablaufdatum.',
    h1: 'Kalender QR-Code erstellen – Termin zum Scannen',
    einleitung: 'Auf Einladungen, Plakaten oder Flyern spart ein Kalender-QR-Code das Abtippen von Datum und Ort: Ein Scan legt den Termin direkt im Handy-Kalender an. Das funktioniert auf iPhone und Android.',
    schritte: [
      'Gib einen Titel für den Termin ein.',
      'Wähle „Ganztägig“ oder trage Beginn und optional Ende mit Datum und Uhrzeit ein.',
      'Ergänze optional Ort und Beschreibung.',
      'Prüfe die Vorschau und scanne sie mit dem Handy.',
      'Lade den Code als PNG, SVG, EPS oder JPEG herunter.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Was im Code steckt',
        absaetze: [
          'Der Code enthält einen Termin im iCalendar-Format, dem Standard für Kalendereinträge. Der Text beginnt mit BEGIN:VCALENDAR und enthält ein VEVENT mit den Feldern SUMMARY (Titel), DTSTART (Beginn), DTEND (Ende), LOCATION (Ort) und DESCRIPTION (Beschreibung). Alle Daten stecken im Bild, die Kalender-App braucht kein Internet.',
          'Die Uhrzeiten werden ohne Zeitzone gespeichert und gelten damit in der Zeitzone des Geräts, das den Code scannt. Für eine Veranstaltung am selben Ort ist das passend. Bei Online-Terminen mit Teilnehmern in verschiedenen Zeitzonen solltest du die Zeitzone in Titel oder Beschreibung nennen.',
        ],
      },
      {
        ueberschrift: 'Ganztägige und mehrtägige Termine',
        absaetze: [
          'Bei „Ganztägig“ trägst du nur das Datum ein. Für mehrtägige Veranstaltungen gibst du zusätzlich ein Enddatum an, das den letzten Veranstaltungstag meint. Der Generator rechnet intern auf den Folgetag um, wie es das Format für ganztägige Termine verlangt. Liegt das Ende vor dem Beginn, weist dich die Seite darauf hin, und das Ende wird ignoriert.',
          'Ohne Endzeit legt die Kalender-App den Termin je nach Gerät mit einer Standarddauer an. Gib das Ende daher möglichst an.',
        ],
      },
      {
        ueberschrift: 'Einsatz und Tipps',
        absaetze: [
          'Beliebt ist der Code auf Einladungen zu Hochzeiten, Vereinsfesten, Messen, Elternabenden, Schulungen und Terminerinnerungen in Arztpraxen. Er ersetzt keine Zusage: Wer den Termin speichert, hat sich damit nicht angemeldet. Nenne die Anmeldung daher separat, zum Beispiel mit einem zweiten Code zu einer E-Mail oder einem Formular.',
          'Halte Titel und Beschreibung kurz. Sehr lange Beschreibungen vergrößern den Code und erschweren das Scannen. Und teste den fertigen Ausdruck mit einem iPhone und einem Android-Gerät, denn die Kalender-Apps reagieren leicht unterschiedlich auf einzelne Felder.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Welche Angaben kann ich in den Termin-QR-Code packen?',
        antwort: 'Titel, Beginn, Ende, Ort und Beschreibung, wahlweise als ganztägigen Termin. Nur der Titel und das Startdatum sind Pflicht.',
      },
      {
        frage: 'Funktioniert der Code auf iPhone und Android?',
        antwort: 'Ja, beide Systeme erkennen Kalender-Codes über die Kamera und bieten das Hinzufügen zum Kalender an.',
      },
      {
        frage: 'Gilt die Uhrzeit in jeder Zeitzone gleich?',
        antwort: 'Die Zeiten werden ohne Zeitzone gespeichert und gelten in der Zeitzone des Geräts. Nenne bei überregionalen Terminen die Zeitzone im Text.',
      },
      {
        frage: 'Kann ich den Termin später ändern?',
        antwort: 'Nein. Der Code ist statisch. Bei einer Verschiebung erstellst du einen neuen Code. Bereits gespeicherte Termine werden nicht automatisch aktualisiert.',
      },
      {
        frage: 'Läuft der Code ab?',
        antwort: 'Der Code selbst nicht. Der Termin darin liegt aber irgendwann in der Vergangenheit, danach ist der Code nur noch von historischem Wert.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/sms-qr-code': {
    pfad: '/sms-qr-code',
    kategorie: 'qr',
    titel: 'SMS QR-Code Generator – Nachricht per Scan',
    beschreibung: 'SMS-QR-Code erstellen: Ein Scan öffnet die Nachrichten-App mit Nummer und vorgegebenem Text. Kostenlos, ohne Abo, ohne Ablaufdatum, als PNG oder SVG.',
    h1: 'SMS QR-Code Generator',
    einleitung: 'Ein SMS-QR-Code öffnet beim Scannen die Nachrichten-App mit der Zielnummer und, wenn du willst, einem vorbereiteten Text. Praktisch für Rückrufbitten, Gewinnspiele, Bestellungen oder Terminbestätigungen.',
    schritte: [
      'Gib die Telefonnummer ein, am besten mit Landesvorwahl, zum Beispiel +49 170 1234567.',
      'Schreibe optional die Nachricht, die vorausgefüllt werden soll.',
      'Prüfe die Vorschau und scanne den Code mit dem Handy.',
      'Lade den Code als PNG, SVG, EPS oder JPEG herunter.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Aufbau des SMS-Codes',
        absaetze: [
          'Der Generator verwendet das Schema smsto:Nummer:Text, zum Beispiel smsto:+491701234567:Bitte um Rückruf. Beim Scannen öffnet das Handy die Nachrichten-App mit einem neuen Entwurf an diese Nummer. Verschickt wird die SMS erst, wenn die Person auf „Senden“ tippt.',
          'Wie genau ein Gerät das Schema behandelt, kann abweichen: Manche Handys übernehmen Nummer und Text, andere nur die Nummer. Teste den Code deshalb mit einem iPhone und einem Android-Handy, bevor du ihn druckst.',
        ],
      },
      {
        ueberschrift: 'Schreibweise der Nummer und Text',
        absaetze: [
          'Mit Landesvorwahl (+49 für Deutschland) funktioniert die Nummer auch dann, wenn die Person im Ausland unterwegs ist. Lass die Null der Ortsvorwahl hinter der Landesvorwahl weg: +49 170 statt +49 0170. Leerzeichen sind für Menschen lesbarer, in der Vorschau aber nicht nötig.',
          'Halte den Text kurz. Ein Stichwort wie „ANGEBOT“ oder „TERMIN“ genügt, wenn deine Seite eingehende Nachrichten automatisch auswertet. Lange Texte machen den Code dicht und erschweren das Scannen.',
        ],
        liste: [
          'Nummer international schreiben: +49 …',
          'Keine Null nach der Landesvorwahl.',
          'Text nur als Vorschlag verstehen, die Person kann ihn ändern.',
        ],
      },
      {
        ueberschrift: 'Kosten und Einsatzbereiche',
        absaetze: [
          'Die Kosten der SMS trägt die Person, die sie sendet, nach ihrem Tarif. Bei Kurzwahl- oder Sondernummern können höhere Gebühren anfallen, auf die du im Druckmaterial hinweisen solltest.',
          'Typische Einsätze sind Rückrufbitten an der Haustür oder im Schaufenster, Anmeldungen für Warteschlangen, Abstimmungen, Kundenservice-Hotlines und Hausverwaltungen. Weil viele Menschen inzwischen Messenger nutzen, lohnt sich für diese Zielgruppe zusätzlich ein WhatsApp-Code.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wird die SMS automatisch verschickt?',
        antwort: 'Nein, es öffnet sich nur ein vorbereiteter Entwurf. Die Person muss selbst auf Senden tippen.',
      },
      {
        frage: 'Wie schreibe ich die Nummer richtig?',
        antwort: 'Mit Landesvorwahl, zum Beispiel +49 170 1234567, und ohne zusätzliche Null nach der Vorwahl.',
      },
      {
        frage: 'Funktioniert der Code auf allen Handys?',
        antwort: 'Die gängigen Kamera-Apps erkennen SMS-Codes. Wie Nummer und Text übernommen werden, kann je nach Gerät abweichen. Teste den Code vor dem Druck.',
      },
      {
        frage: 'Kann ich Nummer oder Text später ändern?',
        antwort: 'Nein, der Code ist statisch. Bei Änderungen erstellst du einen neuen Code.',
      },
      {
        frage: 'Entstehen Kosten beim Scannen?',
        antwort: 'Der Scan ist kostenlos. Für das Senden der SMS gilt der Tarif der absendenden Person.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/telefon-qr-code': {
    pfad: '/telefon-qr-code',
    kategorie: 'qr',
    titel: 'Telefon QR-Code erstellen – Anruf per Scan',
    beschreibung: 'Telefonnummer als QR-Code erstellen: Ein Scan startet den Anruf, ohne Abtippen. Kostenlos, ohne Abo, ohne Ablaufdatum. Download als PNG, SVG, EPS und JPEG.',
    h1: 'Telefon QR-Code erstellen – Anruf per Scan',
    einleitung: 'Ein Telefon-QR-Code wählt beim Scannen die hinterlegte Nummer vor. So erreichen dich Kunden auch von Schildern, Plakaten und Fahrzeugen aus, ohne eine Nummer abzuschreiben.',
    schritte: [
      'Gib die Telefonnummer mit Landesvorwahl ein, zum Beispiel +49 211 1234567.',
      'Kontrolliere die Vorschau und scanne den Code mit dem Handy.',
      'Wähle Farbe, Rahmen und Größe passend zum Einsatzort.',
      'Lade den Code als PNG, SVG, EPS oder JPEG herunter.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Wie der Telefon-Code arbeitet',
        absaetze: [
          'Der Code enthält das Schema tel: gefolgt von der Nummer, zum Beispiel tel:+492111234567. Nach dem Scan zeigt das Handy die Nummer an und fragt nach, ob angerufen werden soll. In der Regel wählt die Person dann mit einem Tipp. Der Anruf startet nicht von allein.',
          'Weil keine Daten abgefragt werden müssen, funktioniert der Code ohne Internetverbindung. Er braucht nur ein Gerät, das telefonieren kann. Auf Tablets und Laptops ohne Telefonfunktion passiert beim Scannen unter Umständen nichts.',
        ],
      },
      {
        ueberschrift: 'Die Nummer richtig schreiben',
        absaetze: [
          'Verwende das internationale Format mit Pluszeichen: +49 für Deutschland, +43 für Österreich, +41 für die Schweiz. Die führende Null der Ortsvorwahl entfällt, aus 0211 wird also +49 211. So bleibt der Code auch außerhalb des Heimatlandes brauchbar.',
          'Sinnvoll ist eine Zentrale oder Servicenummer, die über Jahre bestehen bleibt, denn gedruckte Codes lassen sich nicht ändern. Nutze auf Fahrzeugen und Bauschildern lieber die Firmennummer statt der privaten Mobilnummer.',
        ],
        liste: [
          'Internationale Schreibweise mit +49 …',
          'Nummer ohne führende Null der Vorwahl.',
          'Möglichst eine dauerhaft gültige Servicenummer.',
        ],
      },
      {
        ueberschrift: 'Einsatzorte und Druck',
        absaetze: [
          'Gute Plätze sind Schaufenster, Praxisschilder, Notrufaushänge, Fahrzeugbeschriftungen, Baustellenschilder, Haustürschilder und Verpackungen. Auf Fahrzeugen und Plakaten richtet sich die Größe nach der Scan-Entfernung: Je weiter weg, desto größer der Code.',
          'Ein Hinweis im Klartext neben dem Code, etwa „Jetzt anrufen“ mit der Nummer, hilft Menschen ohne QR-Scanner. Wer möchte, ergänzt zusätzlich eine Visitenkarte mit allen Kontaktdaten.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Ruft das Handy beim Scannen automatisch an?',
        antwort: 'Nein, es zeigt die Nummer an und die Person bestätigt den Anruf mit einem Tipp.',
      },
      {
        frage: 'Wie schreibe ich die Nummer im Code?',
        antwort: 'Im internationalen Format, zum Beispiel +49 211 1234567, ohne die Null der Ortsvorwahl.',
      },
      {
        frage: 'Kann ich die Nummer später ändern?',
        antwort: 'Nein, der Code ist statisch. Bei einer neuen Nummer brauchst du einen neuen Code.',
      },
      {
        frage: 'Läuft der Code ab?',
        antwort: 'Nein. Es gibt kein Ablaufdatum. Er funktioniert, solange die Nummer vergeben ist.',
      },
      {
        frage: 'Kann ich mehrere Nummern in einen Code packen?',
        antwort: 'Für mehrere Kontaktdaten eignet sich der Visitenkarten-QR-Code (vCard). Der Telefon-Code enthält genau eine Nummer.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/whatsapp-qr-code': {
    pfad: '/whatsapp-qr-code',
    kategorie: 'qr',
    titel: 'WhatsApp QR-Code erstellen – Chat per Scan öffnen',
    beschreibung: 'WhatsApp-QR-Code erstellen: Ein Scan öffnet den Chat mit deiner Nummer und optionaler Nachricht. Kostenlos, ohne Abo, ohne Ablaufdatum, als PNG oder SVG.',
    h1: 'WhatsApp QR-Code erstellen – Chat-Link zum Scannen',
    einleitung: 'Ein WhatsApp-QR-Code öffnet beim Scannen direkt einen Chat mit deiner Nummer, auf Wunsch mit einer vorgefertigten ersten Nachricht. Kunden müssen deine Nummer weder speichern noch abtippen.',
    schritte: [
      'Gib deine Telefonnummer mit Landesvorwahl ein, zum Beispiel +49 170 1234567.',
      'Schreibe optional eine Nachricht, die im Chat schon eingetragen ist.',
      'Prüfe die Vorschau und scanne den Code mit einem Handy, auf dem WhatsApp installiert ist.',
      'Lade den Code als PNG, SVG, EPS oder JPEG herunter.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Der wa.me-Link im Code',
        absaetze: [
          'Der Code enthält einen Link nach dem Muster https://wa.me/491701234567?text=Hallo. Der Teil nach wa.me ist deine Nummer im internationalen Format, nur aus Ziffern. Der Generator entfernt dafür Pluszeichen, Leerzeichen und Bindestriche automatisch. Der Teil hinter text= ist die vorbelegte Nachricht, die für das Web kodiert wird, sodass auch Umlaute und Leerzeichen funktionieren.',
          'Beim Scannen öffnet das Handy den Link. Ist WhatsApp installiert, startet der Chat mit deiner Nummer, andernfalls landet die Person auf einer Seite von WhatsApp. Abgeschickt wird die Nachricht erst nach dem Tippen auf „Senden“.',
        ],
      },
      {
        ueberschrift: 'Nummer und Nachricht richtig angeben',
        absaetze: [
          'Wichtig ist die Landesvorwahl ohne führende Nullen: für Deutschland 49 statt 0049 oder +49, und danach die Nummer ohne die Null der Vorwahl. Aus 0170 1234567 wird also 49 170 1234567. Schreibst du dagegen eine Nummer mit zusätzlicher Null nach der Landesvorwahl, kann WhatsApp den Chat nicht finden.',
          'Nutze eine Nummer, die bei WhatsApp registriert ist. Für Unternehmen gibt es die WhatsApp-Business-App, in der du Antworten und Öffnungszeiten verwalten kannst. Mit dem Code gibst du deine Nummer allerdings an alle weiter, die ihn scannen, und bei gedruckten Codes lässt sich das nicht rückgängig machen.',
        ],
        liste: [
          'Landesvorwahl ohne führende Nullen verwenden.',
          'Keine Null nach der Landesvorwahl.',
          'Vorbelegte Nachricht kurz halten, zum Beispiel „Hallo, ich habe eine Frage zu …“.',
        ],
      },
      {
        ueberschrift: 'Einsatz, Datenschutz und typische Fehler',
        absaetze: [
          'Beliebt ist der Code auf Visitenkarten, Plakaten, Lieferwagen, Schaufenstern und Rechnungen, überall dort, wo du schnelle Rückfragen per Chat erreichen willst. Für Unternehmen gilt: Schreibst du Kunden über WhatsApp an, brauchst du dafür deren Einwilligung. Der Code allein, bei dem die Person den Chat selbst startet, ist unkritischer, ersetzt aber keine rechtliche Prüfung.',
          'Häufige Fehler: eine Nummer mit doppelter Landesvorwahl, ein Festnetzanschluss ohne WhatsApp und eine sehr lange vorbelegte Nachricht, die den Code unnötig verdichtet. Teste den Code vor dem Druck auf iPhone und Android.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie schreibe ich die Nummer für den WhatsApp-Code?',
        antwort: 'Mit Landesvorwahl und ohne die erste Null, zum Beispiel +49 170 1234567. Der Generator entfernt Plus und Leerzeichen selbst.',
      },
      {
        frage: 'Wird die Nachricht automatisch gesendet?',
        antwort: 'Nein. Die Nachricht erscheint im Eingabefeld des Chats. Die Person sendet sie selbst.',
      },
      {
        frage: 'Brauchen Kunden WhatsApp?',
        antwort: 'Ja, zum Chatten muss WhatsApp installiert sein. Ohne App öffnet sich eine Informationsseite von WhatsApp.',
      },
      {
        frage: 'Kann ich Nummer oder Text später ändern?',
        antwort: 'Nein, der Code ist statisch. Änderungen erfordern einen neuen Code.',
      },
      {
        frage: 'Läuft der Code ab?',
        antwort: 'Nein, er hat kein Ablaufdatum. Er funktioniert, solange die Nummer bei WhatsApp registriert ist.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/instagram-qr-code': {
    pfad: '/instagram-qr-code',
    kategorie: 'qr',
    titel: 'Instagram QR-Code erstellen – Profil verlinken',
    beschreibung: 'Instagram-QR-Code für dein Profil erstellen: Ein Scan öffnet dein Konto. Kostenlos, ohne Abo, ohne Ablaufdatum. Download als PNG, SVG, EPS oder JPEG.',
    h1: 'Instagram QR-Code erstellen',
    einleitung: 'Mit einem Instagram-QR-Code führst du Kunden und Gäste per Scan direkt auf dein Profil. Du gibst nur den Benutzernamen ein, den Rest ergänzt der Generator zur Profil-Adresse.',
    schritte: [
      'Trage deinen Instagram-Benutzernamen ein, mit oder ohne @.',
      'Kontrolliere die darunter angezeigte Profil-Adresse.',
      'Passe Farbe, Rahmen und Größe an.',
      'Lade den Code als PNG, SVG, EPS oder JPEG herunter und scanne ihn zum Test.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Was im Code steht',
        absaetze: [
          'Der Code enthält die Adresse https://instagram.com/dein-name. Das @ wird automatisch entfernt. Beim Scannen öffnet das Handy die Adresse. Ist die Instagram-App installiert, wird in der Regel das Profil in der App geöffnet, sonst im Browser.',
          'Der Code führt auf dein öffentliches Profil. Ist das Konto privat, sehen Fremde nur den Profilkopf und müssen eine Folgeanfrage stellen. Der Benutzername muss exakt stimmen. Er ändert sich, wenn du dein Konto umbenennst, und dann führt ein alter Code ins Leere.',
        ],
      },
      {
        ueberschrift: 'Wo der Code wirkt',
        absaetze: [
          'Wirksam ist er überall, wo Menschen Zeit haben, ihn zu scannen: am Tresen, auf der Speisekarte, an der Kasse, auf Verpackungen, Flyern, Messeständen und Visitenkarten. Eine klare Botschaft daneben („Folge uns für Neuigkeiten“) erhöht die Scanrate spürbar mehr als ein weiteres Logo.',
          'Wer mehrere Plattformen betreibt, kann je Plattform einen eigenen Code erstellen oder eine eigene Seite mit allen Links anlegen und diese Adresse kodieren. So bleibt ein einzelner Code auf dem Druckmaterial.',
        ],
        liste: [
          'Benutzername prüfen, bevor du druckst.',
          'Code mit einem kurzen Satz erklären.',
          'Genug Kontrast: dunkle Farben auf hellem Grund.',
        ],
      },
      {
        ueberschrift: 'Gestaltung und Fehler',
        absaetze: [
          'Du darfst Farbe und Rahmen anpassen und ein eigenes Logo in die Mitte setzen. Dann wählt die Seite automatisch die höhere Fehlerkorrektur. Halte das Logo klein und teste, denn zu helle Farben und zu große Logos sind die häufigste Ursache für Scanprobleme.',
          'Beachte die Markenrichtlinien, wenn du das Instagram-Logo selbst verwendest, denn der Generator liefert kein offizielles Instagram-Logo. Der Code ist ein neutraler QR-Code, der auf eine Adresse zeigt.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Muss ich das @ eingeben?',
        antwort: 'Nein, du kannst den Namen mit oder ohne @ eintragen. Der Generator entfernt es für die Adresse.',
      },
      {
        frage: 'Öffnet der Code die Instagram-App?',
        antwort: 'Meist ja, wenn die App installiert ist. Sonst öffnet sich das Profil im Browser.',
      },
      {
        frage: 'Was passiert, wenn ich meinen Benutzernamen ändere?',
        antwort: 'Dann führt der alte Code nicht mehr zu deinem Profil. Erstelle einen neuen Code und ersetze die Drucksachen.',
      },
      {
        frage: 'Läuft der Code ab?',
        antwort: 'Nein, der Code hat kein Ablaufdatum. Er funktioniert, solange das Profil unter diesem Namen existiert.',
      },
      {
        frage: 'Kann ich eigene Farben und ein Logo nutzen?',
        antwort: 'Ja. Achte auf genug Kontrast und auf ein kleines Logo, damit der Code zuverlässig scannt.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/tiktok-qr-code': {
    pfad: '/tiktok-qr-code',
    kategorie: 'qr',
    titel: 'TikTok QR-Code erstellen – Profil per Scan',
    beschreibung: 'TikTok-QR-Code für dein Profil erstellen: Benutzername eingeben, Code laden, Follower gewinnen. Kostenlos, ohne Abo, ohne Ablaufdatum. PNG, SVG, EPS, JPEG.',
    h1: 'TikTok QR-Code erstellen',
    einleitung: 'Mit einem TikTok-QR-Code führst du Zuschauer vom Plakat, Verpackungskarton oder Messestand direkt auf dein Profil. Du brauchst nur deinen Benutzernamen.',
    schritte: [
      'Gib deinen TikTok-Benutzernamen ein, mit oder ohne @.',
      'Prüfe die angezeigte Profil-Adresse.',
      'Wähle Farbe, Rahmen und Größe.',
      'Lade den Code herunter und teste ihn mit der Handykamera.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Adresse und Aufbau',
        absaetze: [
          'Der Generator bildet die Profil-Adresse https://tiktok.com/@dein-name. Das @ gehört bei TikTok zur Adresse dazu und wird vom Generator selbst ergänzt, du musst es nicht doppelt tippen. Beim Scannen öffnet das Handy die Adresse im Browser oder, falls installiert, in der TikTok-App.',
          'Der Name muss exakt dem Benutzernamen entsprechen. Das ist der Name, nicht der angezeigte Profilname, der Leerzeichen und Emojis enthalten kann. Du findest ihn im Profil unter deinem Anzeigenamen.',
        ],
      },
      {
        ueberschrift: 'Für wen sich der Code lohnt',
        absaetze: [
          'Für Creator, Marken und lokale Betriebe, die auf TikTok Inhalte zeigen: Gastronomie, Friseure, Handwerker, Händler. Im Laden, auf der Verpackung oder im Schaufenster verbindet der Code die Offline-Welt mit deinem Kanal. Ein kurzer Hinweis, was Besucher auf dem Profil erwartet („Rezepte hinter den Kulissen“), erhöht die Chance, dass jemand scannt.',
          'Im Unterschied zu einem Link zu einem einzelnen Video bleibt ein Profil-Code dauerhaft aktuell, denn neue Videos erscheinen automatisch auf deinem Profil.',
        ],
        liste: [
          'Profil statt Einzelvideo verlinken, wenn der Code lange hängen soll.',
          'Benutzernamen vor dem Druck gegenprüfen.',
          'Ausreichend große Fläche und genügend Rand einplanen.',
        ],
      },
      {
        ueberschrift: 'Druck-Tipps und Fehler',
        absaetze: [
          'Platziere den Code auf ruhigem Untergrund, nie auf Fotos oder Mustern, und lass vier Modulbreiten Rand. Dunkle Module auf hellem Hintergrund funktionieren am sichersten. Auf farbigen Verpackungen setzt du den Code auf eine helle Fläche.',
          'Ändert sich dein Benutzername, ist der Code nicht mehr gültig. Der Generator speichert nichts: Hebe dir deshalb die Datei auf, falls du den Code später nachdrucken willst.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Brauche ich das @ im Benutzernamen?',
        antwort: 'Du kannst es weglassen. Der Generator setzt das @ in der Adresse selbst.',
      },
      {
        frage: 'Wo finde ich meinen Benutzernamen?',
        antwort: 'In der TikTok-App in deinem Profil, direkt unter dem Anzeigenamen mit einem @ davor.',
      },
      {
        frage: 'Öffnet der Code die TikTok-App?',
        antwort: 'Das hängt vom Gerät ab. Ist die App installiert, wird sie meist geöffnet, sonst das Profil im Browser.',
      },
      {
        frage: 'Läuft der Code ab?',
        antwort: 'Nein, er hat kein Ablaufdatum. Er gilt, solange der Benutzername existiert.',
      },
      {
        frage: 'Kann ich das Ziel nachträglich ändern?',
        antwort: 'Nein, der Code ist statisch. Bei einem neuen Benutzernamen erstellst du einen neuen Code.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/facebook-qr-code': {
    pfad: '/facebook-qr-code',
    kategorie: 'qr',
    titel: 'Facebook QR-Code erstellen – Seite oder Profil',
    beschreibung: 'Facebook-QR-Code für deine Seite oder dein Profil erstellen: Seiten-Name eingeben, Code laden. Kostenlos, ohne Abo, ohne Ablaufdatum. Als PNG, SVG, EPS, JPEG.',
    h1: 'Facebook QR-Code erstellen',
    einleitung: 'Mit einem Facebook-QR-Code gelangen Besucher von Flyer, Schaufenster oder Verpackung direkt auf deine Facebook-Seite oder dein Profil. Du gibst nur die Seiten-ID oder den Benutzernamen ein.',
    schritte: [
      'Trage den Benutzernamen oder die Seiten-ID aus deiner Facebook-Adresse ein.',
      'Kontrolliere die angezeigte Adresse in der Vorschau.',
      'Passe Farbe, Rahmen und Druckgröße an.',
      'Lade den Code herunter und scanne ihn zum Test.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Den richtigen Namen finden',
        absaetze: [
          'Der Code enthält die Adresse https://facebook.com/dein-name. Bei einer Seite ist der Name der Teil nach facebook.com/ in der Adresszeile deines Browsers, wenn du deine Seite aufrufst. Hast du einen eigenen Seitennamen („Vanity-URL“) vergeben, trägst du diesen ein, sonst die Zahl, die in der Adresse steht.',
          'Prüfe die Vorschau, bevor du druckst: Rufe die Adresse aus der Anzeige im Browser auf und kontrolliere, ob die richtige Seite erscheint. Das gilt besonders, wenn es mehrere ähnlich benannte Seiten gibt.',
        ],
      },
      {
        ueberschrift: 'Seite oder Profil: der Unterschied',
        absaetze: [
          'Für Unternehmen ist eine Facebook-Seite sinnvoll, weil sie öffentlich ist und jeder sie ohne Freundschaftsanfrage sehen kann. Ein privates Profil ist nur eingeschränkt sichtbar. Wer es als Ziel wählt, sollte vorher die Privatsphäre-Einstellungen prüfen.',
          'Auf Drucksachen mit langer Lebensdauer ist die Seite die stabilere Wahl, weil du sie unabhängig von Personen weiterführen kannst. Ändert sich der Seitenname, funktioniert die alte Adresse unter Umständen weiter, verlässlich ist das aber nicht.',
        ],
        liste: [
          'Seite statt Privatprofil für geschäftliche Zwecke.',
          'Vanity-URL festlegen, damit die Adresse kurz und lesbar bleibt.',
          'Nach Namenswechsel den Code neu erstellen und testen.',
        ],
      },
      {
        ueberschrift: 'Druck und typische Fehler',
        absaetze: [
          'Eine kurze Adresse ergibt einen übersichtlichen Code mit wenigen Modulen, der sich auch klein drucken lässt. Teste den Ausdruck in der Originalgröße mit mehr als einem Handy. Dunkle Farben auf hellem Hintergrund sind am sichersten, ein breiter heller Rand um den Code hilft zusätzlich.',
          'Häufige Fehler sind Tippfehler im Namen, ein Link auf ein privates Profil, das Fremde nicht sehen können, und Code-Größen unter etwa 2 cm bei langen Adressen. Gedruckte Codes lassen sich nicht korrigieren, deshalb vorher gründlich testen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Was trage ich in das Feld ein?',
        antwort: 'Den Benutzernamen oder die Seiten-ID, also den Teil deiner Facebook-Adresse hinter facebook.com/.',
      },
      {
        frage: 'Funktioniert der Code auch für ein privates Profil?',
        antwort: 'Der Code öffnet die Adresse. Was Fremde dort sehen, richtet sich nach den Privatsphäre-Einstellungen des Profils. Für Unternehmen ist eine Seite besser.',
      },
      {
        frage: 'Öffnet sich die Facebook-App?',
        antwort: 'Meist ja, wenn sie installiert ist, sonst der Browser.',
      },
      {
        frage: 'Läuft der Code ab?',
        antwort: 'Nein, er hat kein Ablaufdatum. Er funktioniert, solange die Adresse existiert.',
      },
      {
        frage: 'Kann ich das Ziel später ändern?',
        antwort: 'Nein, der Code ist statisch. Bei einer neuen Adresse erstellst du einen neuen Code.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/youtube-qr-code': {
    pfad: '/youtube-qr-code',
    kategorie: 'qr',
    titel: 'YouTube QR-Code erstellen – Kanal oder Video',
    beschreibung: 'YouTube-QR-Code für deinen Kanal erstellen: Handle eingeben, Code laden. Kostenlos, ohne Abo, ohne Ablaufdatum. Download als PNG, SVG, EPS oder JPEG.',
    h1: 'YouTube QR-Code erstellen',
    einleitung: 'Mit einem YouTube-QR-Code öffnest du per Scan deinen Kanal. Du gibst den Kanalnamen (das @-Handle) ein, den Rest ergänzt der Generator.',
    schritte: [
      'Trage dein YouTube-Handle ein, zum Beispiel @meinkanal.',
      'Kontrolliere die Kanal-Adresse in der Vorschau.',
      'Wähle Farbe, Rahmen und Größe.',
      'Lade den Code herunter und teste ihn mit dem Handy.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Handle statt langer Kanal-ID',
        absaetze: [
          'YouTube-Kanäle haben ein Handle, das mit @ beginnt. Der Generator bildet daraus die Adresse https://youtube.com/@meinkanal. Dein Handle findest du in YouTube Studio oder auf deiner Kanalseite unter dem Kanalnamen. Das @ musst du nicht selbst eintippen, der Generator übernimmt es.',
          'Der Code öffnet den Kanal. Ist die YouTube-App installiert, startet sie meist, sonst öffnet sich die Seite im Browser. Der Code zeigt auf die Kanalseite, nicht auf ein einzelnes Video. Willst du ein bestimmtes Video verlinken, nutzt du den Link-QR-Code mit der Video-Adresse.',
        ],
      },
      {
        ueberschrift: 'Kanal oder einzelnes Video?',
        absaetze: [
          'Ein Kanal-Code bleibt aktuell, auch wenn neue Videos erscheinen. Er eignet sich für Visitenkarten, Merchandise, Ausstattung und Verpackungen. Ein Video-Code passt zu konkreten Anlässen: eine Anleitung auf der Verpackung, ein Rezept auf der Speisekarte, ein Trailer auf dem Plakat.',
          'Bei Videos beachte: Wird das Video gelöscht oder auf privat gestellt, führt der gedruckte Code ins Leere. Für Anleitungen auf Produkten ist es sinnvoll, eine Playlist oder eine eigene Webseite zu verlinken.',
        ],
        liste: [
          'Kanal-Handle für dauerhaft gültige Codes.',
          'Video-Link über den Link-QR-Code für gezielte Anlässe.',
          'Playlists für ganze Reihen von Anleitungen.',
        ],
      },
      {
        ueberschrift: 'Fehler vermeiden',
        absaetze: [
          'Prüfe das Handle auf Tippfehler, denn ein falscher Buchstabe führt zu einem fremden oder nicht existierenden Kanal. Teste den fertigen Code mit mindestens zwei Handys und in der gedruckten Größe. Auf Plakaten richtet sich die Mindestgröße nach der Scan-Entfernung.',
          'Verwende ruhigen Hintergrund, genug Kontrast und einen freien Rand rund um den Code. Ein Hinweis wie „Zum Kanal“ gibt dem Code einen Zweck und verhindert, dass er als Dekoration überlesen wird.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Was ist mit Kanalname gemeint?',
        antwort: 'Das Handle deines Kanals, zum Beispiel @meinkanal. Mit oder ohne @, der Generator bildet daraus die Adresse.',
      },
      {
        frage: 'Kann ich auch ein einzelnes Video verlinken?',
        antwort: 'Dafür nimmst du den Link-QR-Code und trägst die Adresse des Videos ein.',
      },
      {
        frage: 'Öffnet sich die YouTube-App?',
        antwort: 'Meist ja, wenn sie installiert ist, sonst der Browser.',
      },
      {
        frage: 'Läuft der Code ab?',
        antwort: 'Nein. Er funktioniert, solange der Kanal unter diesem Handle erreichbar ist.',
      },
      {
        frage: 'Kann ich das Handle später ändern?',
        antwort: 'Du kannst das Handle ändern, aber der gedruckte Code zeigt weiter auf das alte. Dann erstellst du einen neuen Code.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/linkedin-qr-code': {
    pfad: '/linkedin-qr-code',
    kategorie: 'qr',
    titel: 'LinkedIn QR-Code erstellen – Profil per Scan',
    beschreibung: 'LinkedIn-QR-Code für dein Profil erstellen: Profilnamen eingeben, Code laden, Kontakte knüpfen. Kostenlos, ohne Abo, ohne Ablaufdatum. PNG, SVG, EPS, JPEG.',
    h1: 'LinkedIn QR-Code erstellen',
    einleitung: 'Auf Messen, Konferenzen und Visitenkarten verbindet ein LinkedIn-QR-Code Menschen schneller als ein Abtippen der Adresse. Du trägst nur den Namen aus deiner Profil-Adresse ein.',
    schritte: [
      'Öffne dein LinkedIn-Profil und kopiere den Teil nach linkedin.com/in/.',
      'Füge ihn im Feld „Profil-Name (aus der URL)“ ein.',
      'Prüfe die angezeigte Profil-Adresse.',
      'Stelle Farbe und Größe ein, lade den Code herunter und teste ihn.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Den Profilnamen finden',
        absaetze: [
          'Dein LinkedIn-Profil hat eine Adresse nach dem Muster linkedin.com/in/max-mustermann-123abc. Der Generator ergänzt https://linkedin.com/in/ und setzt deinen Namen dahinter. Du kopierst also nur den letzten Teil. In den LinkedIn-Einstellungen kannst du die Adresse zu einer kürzeren, lesbaren Form ändern. Das macht den Code übersichtlicher.',
          'Der Code führt auf dein öffentliches Profil. Wie viel Fremde dort sehen, hängt von deinen Sichtbarkeits-Einstellungen ab. Prüfe vor dem Druck, wie dein Profil für nicht angemeldete Besucher aussieht.',
        ],
      },
      {
        ueberschrift: 'Einsatz bei Messen und Bewerbungen',
        absaetze: [
          'Auf Namensschildern, Rollups, Visitenkarten und Präsentationsfolien spart der Code den Austausch von Kontaktdaten. Wer auf einer Veranstaltung viele Kontakte trifft, tauscht ohne Notizen die Profile. Auf Bewerbungsunterlagen gehört der Code in die Kopfzeile neben die Kontaktdaten.',
          'Wer die gesamte Kontaktinformation auf einmal weitergeben will, nutzt zusätzlich den Visitenkarten-Code (vCard). Der LinkedIn-Code ist dann die ergänzende Möglichkeit, sich zu vernetzen.',
        ],
        liste: [
          'Eigene, kurze Profil-Adresse in LinkedIn festlegen.',
          'Profil auf Aktualität prüfen, bevor du den Code verteilst.',
          'Auf Namensschildern genug Größe einplanen.',
        ],
      },
      {
        ueberschrift: 'Technische Hinweise',
        absaetze: [
          'Je kürzer die Adresse, desto weniger Module hat der Code und desto zuverlässiger liest er sich auch in kleinen Größen. Plane auf Visitenkarten etwa 2 cm Kantenlänge ein und teste den Ausdruck. Dunkle Farben auf hellem Grund funktionieren am besten, auch das LinkedIn-Blau ist dafür geeignet, solange der Kontrast stark genug bleibt.',
          'Ändert sich deine Profil-Adresse, verliert der alte Code seine Gültigkeit. Hebe die Datei auf und erstelle bei Bedarf einen neuen Code. Das LinkedIn-Logo in der Mitte ist nicht nötig und nicht vorgegeben, ein eigenes Logo kannst du hochladen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Was gehört ins Feld „Profil-Name“?',
        antwort: 'Der Teil deiner LinkedIn-Adresse hinter linkedin.com/in/, zum Beispiel max-mustermann-123abc.',
      },
      {
        frage: 'Kann ich die Adresse kürzen?',
        antwort: 'Ja, in den LinkedIn-Einstellungen kannst du deine öffentliche Profil-Adresse anpassen. Mit einer kürzeren Adresse wird der Code übersichtlicher.',
      },
      {
        frage: 'Öffnet der Code die LinkedIn-App?',
        antwort: 'Meist ja, wenn sie installiert ist, sonst der Browser.',
      },
      {
        frage: 'Läuft der Code ab?',
        antwort: 'Nein. Er gilt, solange die Profil-Adresse existiert.',
      },
      {
        frage: 'Kann ich Name und Telefonnummer statt nur des Profils weitergeben?',
        antwort: 'Dafür ist der Visitenkarten-QR-Code (vCard) gedacht. Er überträgt Kontaktdaten direkt ins Adressbuch.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/x-twitter-qr-code': {
    pfad: '/x-twitter-qr-code',
    kategorie: 'qr',
    titel: 'X (Twitter) QR-Code erstellen – Profil per Scan',
    beschreibung: 'QR-Code für dein X-Profil (früher Twitter) erstellen: Benutzername eingeben, Code laden. Kostenlos, ohne Abo, ohne Ablaufdatum. PNG, SVG, EPS und JPEG.',
    h1: 'X (Twitter) QR-Code erstellen',
    einleitung: 'Mit einem X-QR-Code verlinkst du dein Profil auf der Plattform, die früher Twitter hieß, per Scan. Du gibst nur deinen Benutzernamen ein, die Adresse bildet der Generator.',
    schritte: [
      'Trage deinen X-Benutzernamen ein, mit oder ohne @.',
      'Prüfe die angezeigte Profil-Adresse.',
      'Wähle Farbe, Rahmen und Größe.',
      'Lade den Code herunter und teste ihn mit der Handykamera.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Aufbau der Adresse',
        absaetze: [
          'Der Code enthält die Adresse https://x.com/dein-name. Das @ vor deinem Benutzernamen entfernt der Generator. X ist der neue Name von Twitter, die Adresse x.com führt auf das gleiche Profil, das früher unter twitter.com erreichbar war. Auf Geräten mit installierter App öffnet sich meist die App, sonst der Browser.',
          'Der Benutzername ist der Name nach dem @, nicht der Anzeigename. Du findest ihn auf deinem Profil unter dem Anzeigenamen. Er darf Buchstaben, Ziffern und Unterstriche enthalten.',
        ],
      },
      {
        ueberschrift: 'Wofür sich der Code eignet',
        absaetze: [
          'Der Code passt zu Veranstaltungen, Vorträgen und Präsentationen, bei denen das Publikum deinem Profil folgen soll, ebenso zu Visitenkarten, Pressematerial und Messeständen. Auf einer Präsentationsfolie sollte er groß genug sein, dass auch die letzte Reihe ihn scannen kann.',
          'Auf Drucksachen mit langer Lebensdauer bedenke, dass Plattformen sich ändern. Willst du von einer Plattform unabhängig bleiben, verlinke eine eigene Seite, die auf alle deine Profile verweist, und kodiere diese Adresse.',
        ],
        liste: [
          'Benutzername statt Anzeigename eintragen.',
          'Auf Folien: großer Code, viel Kontrast, freier Rand.',
          'Für dauerhafte Drucksachen eine eigene Zielseite in Betracht ziehen.',
        ],
      },
      {
        ueberschrift: 'Fehler und Druck',
        absaetze: [
          'Typische Fehler sind ein Tippfehler im Benutzernamen, die Verwechslung mit dem Anzeigenamen und ein zu kleiner Code. Prüfe die in der Vorschau gezeigte Adresse im Browser, bevor du druckst.',
          'Teste den Ausdruck in der Originalgröße. Ein zu heller Code, ein Muster dahinter oder ein zu knapper Rand sind die häufigsten Gründe, dass ein Scan nicht gelingt.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Ist ein X-QR-Code dasselbe wie ein Twitter-QR-Code?',
        antwort: 'Ja. X ist der neue Name von Twitter. Der Code verweist auf dein Profil unter x.com.',
      },
      {
        frage: 'Brauche ich das @?',
        antwort: 'Nein, du kannst den Benutzernamen mit oder ohne @ eingeben.',
      },
      {
        frage: 'Öffnet sich die App?',
        antwort: 'Meist ja, wenn sie installiert ist, sonst der Browser.',
      },
      {
        frage: 'Läuft der Code ab?',
        antwort: 'Nein, er hat kein Ablaufdatum. Er gilt, solange der Benutzername existiert.',
      },
      {
        frage: 'Was passiert, wenn ich meinen Namen ändere?',
        antwort: 'Dann führt der alte Code nicht mehr zu deinem Profil. Erstelle einen neuen Code.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },
};
