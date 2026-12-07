import type { SeoSeite } from './typen';

export const SEO_QR_2: Record<string, SeoSeite> = {
  '/kalender-qr-code': {
    pfad: '/kalender-qr-code',
    keywords: 'kalender qr code, termin qr code, event qr code, ical qr code, kalendereintrag qr code, calendar qr code',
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
    keywords: 'sms qr code, textnachricht qr code, sms qr code erstellen',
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
    keywords: 'telefon qr code, anruf qr code, phone qr code',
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
    keywords: 'whatsapp qr code, wa qr code, whatsapp link qr code',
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
    keywords: 'instagram qr code, insta qr code, instagram profil qr code',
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
};
