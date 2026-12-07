import type { SeoSeite } from './typen';

export const SEO_QR_1: Record<string, SeoSeite> = {
  '/visitenkarten-qr-code': {
    pfad: '/visitenkarten-qr-code',
    keywords: 'visitenkarte qr code, vcard qr code, business card qr code, kontakt qr code',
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
    keywords: 'url qr code, link qr code, website qr code, qr code erstellen',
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
    keywords: 'google bewertung qr code, google review qr code, rezension qr code',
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
    keywords: 'wifi qr code, wlan qr code, netzwerk qr code, wifi passwort qr code',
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
    keywords: 'email qr code, mailto qr code, e-mail qr code erstellen',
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
};
