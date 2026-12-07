import type { SeoSeite } from '../typen';

export const SEO_EN_1_2: Record<string, SeoSeite> = {
  '/en/email-qr-code': {
    pfad: '/en/email-qr-code',
    keywords: 'email qr code, mailto qr code, email qr code generator',
    kategorie: 'qr',
    sprache: 'en',
    titel: 'Email QR Code Generator (mailto) – Free',
    beschreibung: 'Create an email QR code that opens a pre-filled message with recipient, subject and text. Free, no subscription, no expiry. Download as PNG, SVG, EPS or JPEG.',
    h1: 'Email QR Code Generator – Pre-Filled Message in One Scan',
    einleitung: 'An email QR code opens the mail app with the recipient, subject and message already filled in. It is ideal for contact requests, feedback and support on flyers, packaging and posters.',
    schritte: [
      'Enter the recipient in the “Email Address” field.',
      'Optionally add a “Subject” and a “Message”.',
      'Check the preview and scan it with your phone.',
      'Download the code as PNG, SVG, EPS or JPEG and place it in your printed material.',
    ],
    abschnitte: [
      {
        ueberschrift: 'How the mailto code works',
        absaetze: [
          'The code follows the mailto scheme. The simplest form is mailto:name@example.com. With a subject and text it becomes mailto:name@example.com?subject=Inquiry&body=Hello. The generator encodes spaces and special characters in the subject and message automatically, so accented letters and punctuation survive as well.',
          'When someone scans the code, the phone opens its default mail app with a new draft. Nothing is sent automatically. The person still has to review the message and tap send, which keeps the process safe and transparent.',
        ],
      },
      {
        ueberschrift: 'Good uses for an email code',
        absaetze: [
          'Use it where typing an address would be a hurdle: on a product box for warranty questions, on a flyer to request a brochure, on a shop window for after-hours inquiries or on a poster for event registration. A pre-filled subject helps you sort incoming mail, for example “Brochure request – spring campaign”.',
          'Keep the pre-filled text short. Long messages make the code dense and harder to scan, and the sender will want to write in their own words anyway.',
        ],
        liste: [
          'Use a subject that tells you where the mail came from.',
          'Keep the message to one or two lines.',
          'Use a role address such as info@ or support@ instead of a personal mailbox.',
          'Test the code on both iPhone and Android.',
        ],
      },
      {
        ueberschrift: 'Privacy and spam',
        absaetze: [
          'An address printed as a QR code can be read by software just like a printed address. If you want to limit spam, use a dedicated address for the campaign that you can switch off later, since the code itself cannot be changed.',
          'Because the code is static, you cannot swap the recipient after printing. Double-check the address letter by letter before you send anything to the printer.',
        ],
      },
      {
        ueberschrift: "Design and size for email codes",
        absaetze: [
          "An email code is short when the address is short, so it stays readable at a small size. Adding a long subject or message enlarges the code, so check the recommended minimum size under the preview and compare it with the space you have on the print.",
          "Keep dark modules on a light background and a clear margin of four module widths. If you place the code on a colored surface, add a white box behind it. Test the printout with the mail app of an iPhone and an Android phone, because some apps handle very long pre-filled text differently.",
        ],
      },
    ],
    faq: [
      {
        frage: 'What happens when someone scans an email QR code?',
        antwort: 'The phone opens its mail app with a new message to your address, with the subject and text you set. The person must tap send themselves.',
      },
      {
        frage: 'Can I pre-fill subject and message?',
        antwort: 'Yes. The fields “Subject” and “Message” are optional and are added to the code.',
      },
      {
        frage: 'Are special characters supported?',
        antwort: 'Yes, the generator encodes special characters automatically in the mailto format.',
      },
      {
        frage: 'Can I change the address after printing?',
        antwort: 'No, the code is static. Create a new code if the address changes, or use an address that you can forward.',
      },
      {
        frage: 'Does the code work without internet?',
        antwort: 'Scanning works offline. Sending the email later needs a connection, like any other email.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/calendar-qr-code': {
    pfad: '/en/calendar-qr-code',
    keywords: 'calendar qr code, event qr code, ical qr code, add to calendar qr code',
    kategorie: 'qr',
    sprache: 'en',
    titel: 'Calendar QR Code Generator – Add Event by Scan',
    beschreibung: 'Create a calendar QR code (iCal event): scanning adds title, place, date and time to the phone calendar. Free, no subscription, no expiry, PNG/SVG/EPS/JPEG.',
    h1: 'Calendar QR Code Generator – Add an Event with One Scan',
    einleitung: 'Scanning a calendar QR code puts the event straight into the phone calendar, with title, location, date and time. Ideal for invitations, flyers, tickets and posters.',
    schritte: [
      'Enter a “Title” for the event.',
      'Tick “All-day” or enter “Start” and optionally “End” with date and time.',
      'Optionally add “Location” and “Description”.',
      'Check the preview and scan it with your phone.',
      'Download the code as PNG, SVG, EPS or JPEG.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What the code contains',
        absaetze: [
          'The code holds an event in the iCalendar format, the standard for calendar entries. The text starts with BEGIN:VCALENDAR and contains a VEVENT with the fields SUMMARY (title), DTSTART (start), DTEND (end), LOCATION and DESCRIPTION. All data is inside the code, so the recipient needs no internet connection to read it.',
          'After scanning, the phone offers to add the event to a calendar. The person chooses the calendar and confirms. If you enter an end time that lies before the start, the generator ignores it and shows a notice.',
        ],
      },
      {
        ueberschrift: 'Time zones and all-day events',
        absaetze: [
          'Times in the code are stored as local time without a time zone, so the event appears at the same clock time on the scanner’s phone. That is what you want for a local event such as a workshop in your town. For an online event across time zones, mention the zone in the title or description.',
          'For events that last the whole day, such as a market or a public holiday, tick “All-day”. Then only the date is stored and no times appear in the calendar entry. For multi-day events add an end date that names the last day of the event; the generator converts it as the all-day format requires. Without an end time, the calendar app applies a default duration that depends on the device, so give the end whenever you can.',
        ],
        liste: [
          'Timed event: start date and time, optional end.',
          'All-day event: date only.',
          'Location and description are optional and add to the size of the code.',
        ],
      },
      {
        ueberschrift: 'Keep it short and test it',
        absaetze: [
          'Every character in the title, location and description enlarges the code. For a poster seen from a distance, use a short title and a short place and leave the long description to your website. Compare the result with the recommended minimum size shown under the preview.',
          'Calendar apps differ slightly in how they read the format, so test the code with one iPhone and one Android phone. Check date, time and location in the draft entry before you print.',
        ],
      },
      {
        ueberschrift: 'Typical places for event codes',
        absaetze: [
          'Event codes work well on invitations, posters for concerts or markets, conference programs, wedding stationery, class schedules and shop windows announcing a sale or tasting. They save people from typing dates, and they reduce no-shows because the event sits in the calendar and sends reminders.',
          'Since a printed code cannot be changed, create a new one if the date moves, and cross out or replace the old material.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Which apps can read a calendar QR code?',
        antwort: 'The camera apps of current iPhones and most Android phones recognize the iCalendar format and offer to add the event to the calendar.',
      },
      {
        frage: 'Can I create an all-day event?',
        antwort: 'Yes. Tick “All-day” and enter the date. No times are stored then.',
      },
      {
        frage: 'Can I change the date later?',
        antwort: 'No, the code is static. If the date changes, create and print a new code.',
      },
      {
        frage: 'What happens if the end is before the start?',
        antwort: 'The generator ignores the end time and shows a notice, so the event is created with the start time only.',
      },
      {
        frage: 'Does the code expire?',
        antwort: 'No. The code itself never expires, although an event in the past is of course not useful any more.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/sms-qr-code': {
    pfad: '/en/sms-qr-code',
    keywords: 'sms qr code, text message qr code, sms qr code generator',
    kategorie: 'qr',
    sprache: 'en',
    titel: 'SMS QR Code Generator – Text Message by Scan',
    beschreibung: 'Create an SMS QR code that opens a text message with number and message pre-filled. Free, no subscription, no sign-up, never expires. PNG, SVG, EPS, JPEG.',
    h1: 'SMS QR Code Generator – Pre-Filled Text Message',
    einleitung: 'An SMS QR code opens the messaging app with a new text to your number, already filled in. Good for orders, callback requests, coupons and opt-in keywords.',
    schritte: [
      'Enter the “Phone Number”, preferably with country code, for example +1 555 123 4567.',
      'Optionally write the “Message” that should be pre-filled.',
      'Check the preview and scan the code with your phone.',
      'Download the code as PNG, SVG, EPS or JPEG.',
    ],
    abschnitte: [
      {
        ueberschrift: 'How the SMS code works',
        absaetze: [
          'The generator uses the scheme smsto:number:text, for example smsto:+15551234567:Please call me back. When scanned, the phone opens the messaging app with a new draft to that number. The SMS is only sent when the person taps “Send”.',
          'Support for this scheme is broad but not perfectly uniform. Most Android phones and current iPhones handle it, while some phones take over only the number and ignore the text. Test the code with one iPhone and one Android phone before printing.',
        ],
      },
      {
        ueberschrift: 'Use the international number format',
        absaetze: [
          'Write the number with a plus sign and the country code, such as +44 for the United Kingdom or +1 for the USA and Canada, followed by the number without the leading zero of the area or mobile prefix (+44 7700 900123, not +44 07700 900123). That way the code also works for someone scanning it abroad or on a phone with a foreign SIM.',
          'Keep the pre-filled message short, for example a keyword such as “JOIN” or “CALLBACK”. Long texts make the code dense and the recipient may want to write their own words anyway.',
        ],
        liste: [
          'Use the international format with +country code.',
          'Keep the message to a short keyword or sentence.',
          'Remember that the sender’s mobile plan decides the SMS price.',
          'Do not put secrets in the message, because the code is readable by anyone.',
        ],
      },
      {
        ueberschrift: 'Ideas for SMS codes',
        absaetze: [
          'Typical uses are table or pickup orders, requests for a callback, appointment confirmations, voting and competitions by keyword, and donation or sign-up numbers. A flyer for a delivery service can carry a code with the text “Order” so customers only need to tap send.',
          'If you collect numbers from customers this way, check the rules on consent and marketing messages that apply in your country before you start sending anything back.',
        ],
      },
      {
        ueberschrift: "Size, contrast and testing",
        absaetze: [
          "An SMS code with just a number and a short keyword is small and scans easily. Each additional word adds modules, so compare the result with the recommended minimum size shown under the preview before you decide on the print format.",
          "Use dark modules on a light background and keep a clear margin around the code. Test the final printout, not only the screen preview, with an iPhone and an Android phone. If the message is missing after the scan on one of them, shorten the text or tell people to type the keyword themselves.",
        ],
      },
    ],
    faq: [
      {
        frage: 'Is the SMS sent automatically after scanning?',
        antwort: 'No. The messaging app opens with a draft and the person has to tap “Send”.',
      },
      {
        frage: 'Should I include a country code?',
        antwort: 'Yes, use the international format, for example +1 555 123 4567. It works from any country.',
      },
      {
        frage: 'Does the QR code cost anything per scan?',
        antwort: 'No. The code is free. Sending the SMS is charged according to the sender’s mobile plan.',
      },
      {
        frage: 'Can I change the number later?',
        antwort: 'No, the code is static. Create a new code if the number or text changes.',
      },
      {
        frage: 'Does it work on iPhone and Android?',
        antwort: 'Generally yes, but behaviour can differ between camera apps, so test the code on both before printing.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/phone-qr-code': {
    pfad: '/en/phone-qr-code',
    keywords: 'phone qr code, call qr code, phone number qr code',
    kategorie: 'qr',
    sprache: 'en',
    titel: 'Phone Number QR Code Generator – Call by Scan',
    beschreibung: 'Create a phone QR code that dials your number after one scan. Free, no subscription, no sign-up, no expiry. Download as PNG, SVG, EPS or JPEG.',
    h1: 'Phone Number QR Code Generator – Call with One Scan',
    einleitung: 'A phone QR code lets people call you with a single scan instead of typing the number. It suits emergency contacts, service hotlines, shop windows and vehicles.',
    schritte: [
      'Enter the “Phone Number” with country code, for example +1 555 123 4567.',
      'Check the preview and scan the code with your phone.',
      'Choose color, frame and size to suit the place of use.',
      'Download the code as PNG, SVG, EPS or JPEG.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What happens after the scan',
        absaetze: [
          'The code contains the tel: scheme followed by the number, for example tel:+15551234567. After the scan the phone shows the number and asks whether to call. In most cases the person then confirms with a tap. The call does not start on its own.',
          'Because the code only holds a short number, it is small and simple, and it scans reliably even at a small size or from some distance.',
        ],
      },
      {
        ueberschrift: 'Number format and common mistakes',
        absaetze: [
          'Always use the international format with a plus sign and country code. Without it, the number may be dialed as a local number and fail for people abroad. Spaces in the number only make it easier for people to read in the preview.',
          'A frequent mistake is a code that points to a personal mobile number which later changes or is switched off. For printed material that stays in use for years, prefer a central line or a number you will keep.',
        ],
        liste: [
          'Use +country code, no leading zero after it.',
          'Prefer a central or service number over a private one.',
          'Check the number digit by digit before printing.',
          'Test the code with two phones.',
        ],
      },
      {
        ueberschrift: 'Where phone codes make sense',
        absaetze: [
          'Typical places are the door of a closed shop with the emergency number, delivery vehicles, construction site signs, lost-and-found tags for pets or luggage, rental bikes and equipment, and posters for helplines. In all these cases a person is outside, in a hurry and holding a phone.',
          'Add the number as plain text next to the code. Not everyone scans codes, and a printed number is a fallback that also works when the code is damaged or dirty.',
        ],
      },
      {
        ueberschrift: "Design, size and testing",
        absaetze: [
          "A phone code is among the smallest codes you can make, because a number has very few characters. That makes it easy to place on narrow items such as key tags, stickers or the side of a vehicle. Even so, keep a clear margin around it and print it at least about 2 cm wide.",
          "Use strong contrast and avoid glossy surfaces that reflect light. Test the printed code from the distance at which people will actually scan it, with an iPhone and an Android phone, and confirm that the correct number appears in the dial prompt.",
        ],
      },
    ],
    faq: [
      {
        frage: 'Does the phone call automatically after scanning?',
        antwort: 'No. The phone shows the number and asks for confirmation, so nobody is called by accident.',
      },
      {
        frage: 'Which number format should I use?',
        antwort: 'The international format with plus sign and country code, for example +44 20 7946 0000.',
      },
      {
        frage: 'Can I change the number after printing?',
        antwort: 'No, the code is static. Create a new code if the number changes.',
      },
      {
        frage: 'Does the code work for landlines?',
        antwort: 'Yes. Any number that can be dialed can be encoded, landline or mobile.',
      },
      {
        frage: 'Should I print the number next to the code?',
        antwort: 'Yes, it is a good fallback for people who do not scan and for damaged codes.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/whatsapp-qr-code': {
    pfad: '/en/whatsapp-qr-code',
    keywords: 'whatsapp qr code, whatsapp link qr code, whatsapp chat qr code',
    kategorie: 'qr',
    sprache: 'en',
    titel: 'WhatsApp QR Code Generator – Chat Link, Free',
    beschreibung: 'Create a WhatsApp QR code that opens a chat with your number and an optional pre-filled message. Free, no subscription, no sign-up, never expires.',
    h1: 'WhatsApp QR Code Generator – Open a Chat with One Scan',
    einleitung: 'A WhatsApp QR code opens a chat with your number, optionally with a message already typed in. It is a simple way to offer customer service, bookings or orders from a poster, a shop window or a product.',
    schritte: [
      'Enter your “Phone Number (with country code)”, for example +1 555 123 4567.',
      'Optionally write a “Message” that appears in the chat input field.',
      'Check the preview and scan the code with a phone that has WhatsApp installed.',
      'Download the code as PNG, SVG, EPS or JPEG.',
    ],
    abschnitte: [
      {
        ueberschrift: 'The wa.me link inside the code',
        absaetze: [
          'The code contains a link following the pattern https://wa.me/15551234567?text=Hello. The part after wa.me is your number in international format, digits only. The generator removes plus signs, spaces and hyphens automatically. The part after text= is the pre-filled message, encoded for the web so that spaces and special characters work.',
          'When scanned, the phone opens the link. If WhatsApp is installed, the chat with your number starts, otherwise the person lands on a WhatsApp web page. The message is only sent after the person taps “Send”.',
        ],
      },
      {
        ueberschrift: 'Entering number and message correctly',
        absaetze: [
          'What matters is the country code without leading zeros or plus sign in the link: 1 for the USA and Canada, 44 for the United Kingdom, 49 for Germany. After it comes the number without the zero of the area or mobile prefix. A UK mobile number 07700 900123 therefore becomes 44 7700 900123. If you keep an extra zero after the country code, WhatsApp may not find the chat.',
          'Keep the pre-filled message short and clear, for example “Hi, I would like to book a table for 2”. It saves your customer the typing and gives you the context you need to reply quickly.',
        ],
        liste: [
          'Use the country code, no 00 and no extra zero after it.',
          'Use a number that is registered with WhatsApp.',
          'Keep the message short, one or two sentences.',
          'Test with a phone that is not saved in your own contacts.',
        ],
      },
      {
        ueberschrift: 'Personal number or business number?',
        absaetze: [
          'The code opens a chat with whichever number you enter. If you scan with a private number, the other side sees your number and profile name. For a business, consider a separate number or the WhatsApp Business app, which supports a business profile, opening hours and quick replies. The generator works the same way with either.',
          'Think about who will answer. A code on a poster promises a quick reply, so only publish it if somebody actually monitors the chat during the hours your customers expect.',
        ],
      },
      {
        ueberschrift: 'Placement ideas',
        absaetze: [
          'WhatsApp codes work well on shop windows for after-hours questions, delivery vehicles, handyman and trade flyers, real estate signs, restaurant tables for reservations, and packaging for support. Add a line such as “Questions? Chat with us” so people know what happens after the scan.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Does the message get sent automatically?',
        antwort: 'No. The chat opens with your pre-filled text, and the person has to tap “Send”.',
      },
      {
        frage: 'Which number format do I need?',
        antwort: 'The international format with country code, for example +1 555 123 4567. The generator turns it into digits only for the wa.me link.',
      },
      {
        frage: 'What if the person does not have WhatsApp?',
        antwort: 'They land on a WhatsApp page in the browser, where they can see how to install the app. A chat cannot be started without it.',
      },
      {
        frage: 'Can I change the number or message later?',
        antwort: 'No, the code is static. Create a new code if either changes.',
      },
      {
        frage: 'Does the WhatsApp QR code expire?',
        antwort: 'No. It works for as long as the number is registered with WhatsApp.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },
};
