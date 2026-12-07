import type { SeoSeite } from '../typen';
import { DE_ZU_EN } from '../sprachpfade';

// Gegenstück-Pfad (deutsch) aus der einzigen Quelle sprachpfade.ts ableiten.
const de = (en: string): string => {
  const treffer = Object.entries(DE_ZU_EN).find(([, e]) => e === en);
  if (!treffer) throw new Error('Kein deutsches Gegenstück für ' + en);
  return treffer[0];
};

export const SEO_EN_1: Record<string, SeoSeite> = {
  '/en': {
    pfad: '/en',
    kategorie: 'start',
    sprache: 'en',
    gegenstueck: de('/en'),
    titel: 'Free QR Code Generator – No Subscription, No Sign-Up',
    beschreibung: 'Create QR codes and barcodes free: no subscription, no sign-up, no expiry. Static codes made in your browser, exported as PNG, SVG, EPS or JPEG.',
    h1: 'Free QR Code Generator – No Subscription, No Sign-Up',
    einleitung: "Create QR codes and barcodes right in your browser: no account, no subscription and no expiry date. What you type never leaves your device, because the code is generated locally on your computer or phone.",
    schritte: [
      'Pick the type you need on the start page, for example Link / URL, WiFi, Business Card (vCard) or EAN-13.',
      'Fill in the form. The preview updates as you type.',
      'Adjust the color, frame, logo and print size. For barcodes you can set bar width, height and text.',
      'Download the code: QR codes as PNG, SVG, EPS or JPEG, barcodes as PNG or SVG.',
      'Scan the finished code with at least one phone, ideally two different ones, before you print it.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What this generator can do',
        absaetze: [
          'The site covers two families of codes. With QR codes you can encode 15 different kinds of content, from a plain web address to WiFi credentials, business cards, calendar events, WhatsApp chats and social media profiles. For barcodes there are six formats that are common in retail and logistics.',
          'Every QR code created here is static. The content is stored directly in the image, so it never expires. There is no redirect service in between that could be shut down or turned into a paid plan one day. The trade-off is that whatever is in the code cannot be edited afterwards. If the destination should be changeable later, encode an address that you control yourself and forward it to the current target.',
        ],
        liste: [
          'QR code types: Link / URL, business card (vCard), Google review, WiFi, email, calendar event, SMS, phone, WhatsApp, Instagram, TikTok, Facebook, YouTube, LinkedIn and X (Twitter).',
          'Barcode formats: EAN-13, EAN-8, UPC-A, Code 128, Code 39 and ITF-14.',
        ],
      },
      {
        ueberschrift: 'Which code fits which purpose?',
        absaetze: [
          'QR codes are two-dimensional and hold text, links and structured data. Use them wherever a person should open something with a phone: a menu, a business card, a poster, product packaging, guest WiFi. A QR code can store far more data than a barcode, up to a few thousand characters in its largest version.',
          'Barcodes are one-dimensional stripe codes meant for machines that only need to read a short identifier. EAN-13 is the standard for products at the checkout in most of the world, and UPC-A is the equivalent in the United States and Canada. ITF-14 is used on outer cartons and pallets, and Code 128 is the usual choice for warehouses, shipping and inventory.',
          'One important note: the generator only draws the barcode image. To sell a product in retail you need a number licensed to you by GS1, the standards organization behind EAN and UPC numbers. A number you make up yourself may collide with another company\'s product.',
        ],
      },
      {
        ueberschrift: 'Free and private: how it works',
        absaetze: [
          'Codes are calculated in your browser. The text you enter, such as a WiFi password or a phone number, is not sent to a server in order to generate the code. The site uses no cookies and no trackers. There is no sign-up and no subscription, so there is no trial period after which your codes stop working.',
        ],
      },
      {
        ueberschrift: 'Printing and testing: making a code scan reliably',
        absaetze: [
          'Three things decide whether a code works in everyday use: contrast, size and a clear margin. Dark modules on a light background scan best. Inverted codes (light on dark) are not read by every scanner. For QR codes the page shows a recommended minimum size that depends on the amount of data. Leave an empty border of at least four module widths around the code.',
          'Test every code before printing, from the final printout or from the screen at real size. For print shops, SVG or EPS is usually better than PNG, because vector graphics scale without loss.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Is this QR code generator really free?',
        antwort: 'Yes. There is no sign-up, no subscription and no hidden cost. You can create and download as many codes as you like, including for commercial use.',
      },
      {
        frage: 'Does a QR code made here expire?',
        antwort: 'No. The codes are static and the content is stored directly in the image. They work for as long as the destination is reachable, which for a link means as long as the website exists.',
      },
      {
        frage: 'Can I change the content of a QR code later?',
        antwort: 'No, a static QR code cannot be edited. If the target may change, encode an address of your own and forward it to the current destination.',
      },
      {
        frage: 'Is my data stored or transmitted?',
        antwort: 'Codes are generated locally in your browser. The content you enter is not sent to a server to create the code. The site sets no cookies and uses no tracking.',
      },
      {
        frage: 'Which file format should I choose?',
        antwort: 'For print and enlargements use SVG or EPS, for websites and documents use PNG, and for photos and presentations JPEG is often enough. Barcodes are available as PNG and SVG.',
      },
      {
        frage: 'Can I sell products with an EAN created here?',
        antwort: 'Only with a number that belongs to you. For retail, numbers are issued by GS1. The generator creates the image, it does not issue valid article numbers.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/vcard-qr-code': {
    pfad: '/en/vcard-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/vcard-qr-code'),
    titel: 'vCard QR Code Generator – Free Business Card QR',
    beschreibung: 'Create a vCard QR code for your business card: name, phone, email and address saved to the contacts app in one scan. Free, no subscription, never expires.',
    h1: 'vCard QR Code Generator for Business Cards',
    einleitung: 'A vCard QR code lets a phone save your contact details to its address book with one scan, so nobody has to type anything. Enter your details, download the code and print it on a business card, email signature or conference flyer.',
    schritte: [
      'Enter First Name, Last Name, Company, Position, Email, Phone, Mobile, Website, Address and optionally LinkedIn and Notes.',
      'If space is tight, switch on “Compact mode (for business cards)”. It reduces the data to name, phone, email and company.',
      'Choose a color and frame, add a logo if you like, and set the print size.',
      'Download the code as PNG, SVG, EPS or JPEG. Alternatively use “Export VCF” to save the contact as a .vcf file.',
      'Scan the code with your phone camera and check that the contact is created completely.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What is inside a vCard QR code?',
        absaetze: [
          'A vCard QR code contains a digital business card in the vCard format, a long-established standard for contact data. The text starts with BEGIN:VCARD and ends with END:VCARD. In between are fields such as N and FN (name), ORG (company), TITLE (position), TEL (phone), EMAIL, URL, ADR (address) and NOTE. This generator writes vCard 3.0, which both Android and iPhone offer to save as a new contact when scanned.',
          'The camera app recognizes the content and suggests saving the contact. The recipient does not need to install anything and does not need an internet connection, because all the data is inside the code itself.',
        ],
      },
      {
        ueberschrift: 'Compact mode and the amount of data',
        absaetze: [
          'The more text a code holds, the more and the smaller squares (modules) it has. A full vCard with address, website and notes produces a dense code that is hard to read on a business card of 85 × 55 mm (the common size in Europe) or 3.5 × 2 inches (the US size). Compact mode leaves out position, address, website and notes and keeps the code easy to read.',
          'As a rule of thumb, put in the code what the recipient needs right away: name, phone number and email. Everything else is already printed on the card or available on your website. Below the code the page shows a recommended minimum size, which grows with the amount of data.',
        ],
        liste: [
          'Compact mode: name, phone (otherwise mobile), email, company.',
          'Full: additionally position, mobile, website, address, LinkedIn and notes.',
          'Also possible: “Save JSON” and “Load JSON” to reuse your data later.',
        ],
      },
      {
        ueberschrift: 'Printing on a business card',
        absaetze: [
          'Plan for a code of at least about 2 × 2 cm (roughly 0.8 inches) and test it in print. Keep a clear margin of four module widths all around, even if the card is colored. Place the code on a light area and pick dark colors, because light-on-dark and very pale colors scan worse.',
          'If you add a logo, the page automatically uses the higher error correction level Q so the covered area can be tolerated. Keep the logo small and test the printout with several phones.',
          'Typical mistakes are a code that is too small, a frame or background pattern touching the code, and typos in the phone number or email address. After printing these mistakes cannot be fixed, because the code is static.',
        ],
      },
      {
        ueberschrift: 'Sharing the code beyond paper',
        absaetze: [
          'A vCard code is not limited to printed cards. Put it on your email signature, a conference badge, a presentation slide, a shop window or a trade-fair banner. Because the data lives in the code, it works offline, which helps at events with poor mobile reception.',
          'If you only want to hand over a file, the VCF export gives you the same contact as a .vcf document that you can attach to an email. It imports into the contacts apps of iPhone, Android, Outlook and most other address books.',
        ],
      },
    ],
    faq: [
      {
        frage: 'What data can I put into a vCard QR code?',
        antwort: 'First name, last name, company, position, email, phone, mobile number, website, address (street, postal code, city), LinkedIn address and notes. In compact mode only name, phone, email and company are used.',
      },
      {
        frage: 'Can I change my contact details later?',
        antwort: 'No. The code is static and the data is fixed in the image. If your number changes, create a new code and print it again.',
      },
      {
        frage: 'Does the code ever expire?',
        antwort: 'No. There is no expiry date and no service that could be switched off, because all the data is inside the code.',
      },
      {
        frage: 'How big must the QR code be on a business card?',
        antwort: 'As a guideline about 2 × 2 cm (0.8 inches), more for a full vCard. The page shows a recommended minimum size. Always test the printout with a real phone.',
      },
      {
        frage: 'Does it work with iPhone and Android?',
        antwort: 'Yes. The camera apps of both systems recognize vCard codes and offer to create a new contact. No extra scanner app is needed.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/url-qr-code': {
    pfad: '/en/url-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/url-qr-code'),
    titel: 'URL QR Code Generator – Free Link to QR Code',
    beschreibung: 'Turn any link or website into a QR code. Scans instantly, free, no subscription, no expiry. Download as PNG, SVG, EPS or JPEG, made in your browser.',
    h1: 'URL QR Code Generator – Turn a Link into a QR Code',
    einleitung: 'Paste a web address and get a scannable QR code immediately. It never expires, because the address is stored directly in the image instead of going through a redirect service.',
    schritte: [
      'Enter the complete address in the “URL / Link” field, ideally starting with https://.',
      'Check the preview and scan it once with your phone.',
      'Set the color, optionally a frame and logo, and the print size.',
      'Download the QR code as PNG, SVG, EPS or JPEG.',
    ],
    abschnitte: [
      {
        ueberschrift: 'How a URL QR code works',
        absaetze: [
          'The code contains nothing but the text of the address. When someone scans it with a phone camera, the device recognizes a web address and offers to open it in the browser. There is no step through our server or a third-party server, so there are no redirects and no dependence on a provider.',
          'The flip side is that the code points to exactly this address forever. If the page is moved or deleted, the code leads nowhere. If you want printed codes to last, encode an address under your own control, such as www.your-company.com/menu, and set up a redirect there to the current target whenever you need one.',
        ],
      },
      {
        ueberschrift: 'Short addresses make better codes',
        absaetze: [
          'Every extra character means more squares in the code. A long address with tracking parameters produces a dense code that needs more space in print. A short, readable address stays reliably scannable even at a small size.',
          'Use https rather than http and write the address in full, including the protocol. Before printing, check that the page works on a phone, without a login and without needing the desktop view.',
        ],
        liste: [
          'Choose a short, clean address without unnecessary parameters.',
          'Check the target page on a mobile device.',
          'Test the code at its real size and with two phones.',
          'Use dark modules on a light background.',
        ],
      },
      {
        ueberschrift: 'Statistics, tracking and where to use it',
        absaetze: [
          'Because the code points straight to the target, it does not count scans. If you want to measure how often it is used, add a campaign parameter to the address (for example utm_source=flyer) and read it in your web analytics. Alternatively, use a separate landing page for each placement.',
          'Typical places are flyers, posters, packaging, shop windows, invoices and presentation slides. For posters that are read from a distance, the code must be large enough: as a rule of thumb the scanning distance should be about ten times the edge length of the code.',
        ],
      },
      {
        ueberschrift: 'Static versus dynamic link codes',
        absaetze: [
          'Many online tools create dynamic codes that route every scan through their own short link. That is how they offer scan counts and editable targets, and it is also why they ask for a subscription: once you stop paying, the short link is switched off and printed codes die.',
          'A static code like the ones created here has no such dependency. If you need both permanence and flexibility, the safest setup is a static code that points to a page on your own domain.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Does a URL QR code expire?',
        antwort: 'No. The code contains the address directly and has no expiry date. It works as long as the target page is reachable.',
      },
      {
        frage: 'Can I change the destination of the QR code later?',
        antwort: 'No, the code is static. You can, however, encode an address of your own and forward it to whatever the current target is.',
      },
      {
        frage: 'Can I see how often the code was scanned?',
        antwort: 'The generator does not count scans. Use parameters in the address, such as utm_source, and evaluate them in your web analytics.',
      },
      {
        frage: 'How big does a QR code have to be at minimum?',
        antwort: 'The page shows a recommended minimum size depending on the length of the address. Short links need less space. Always test the printout with a phone.',
      },
      {
        frage: 'Can I use the code commercially?',
        antwort: 'Yes, you may use the generated codes for private and commercial purposes.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/google-review-qr-code': {
    pfad: '/en/google-review-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/google-review-qr-code'),
    titel: 'Google Review QR Code Generator – Free',
    beschreibung: 'Create a Google review QR code: customers scan and land on the review form of your business. Free, no subscription, works with a Place ID or Maps link.',
    h1: 'Google Review QR Code Generator',
    einleitung: 'With this QR code customers reach the Google review form of your business in one scan. All you need is the Maps link or the Place ID of your listing.',
    schritte: [
      'Open Google Maps, search for your business and click “Share”.',
      'Copy the link and paste it into the “Google Maps Link or Place ID” field, or enter the Place ID directly.',
      'The page tells you whether a Place ID or a link was detected.',
      'Adjust color, frame and print size, then download the code.',
      'Scan it and check that the review form of your listing appears.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What the code is good for',
        absaetze: [
          'Reviews on Google influence whether customers click on your business in search and in Maps. Many happy customers never write one because the way there is awkward. The QR code removes that hurdle: one scan opens the form for your listing, with no searching and no typing.',
          'Popular places for the code are the counter, the receipt, the menu, the sign at a practice or salon, the packaging and the business card. A short line next to it, such as “How was your visit?”, explains what the code is for.',
        ],
      },
      {
        ueberschrift: 'Place ID or Maps link',
        absaetze: [
          'The Place ID is the unique identifier of your listing at Google. From it the generator builds the address https://search.google.com/local/writereview?placeid=… which opens the review window directly. If you cannot find your Place ID, Google offers a “Place ID Finder” tool where you search for your business.',
          'If the automatic detection cannot extract a Place ID from a pasted Maps link, the page uses the link itself as the content of the code. The code then opens your Maps profile, from which customers can leave a review. The direct route via the Place ID is more convenient for customers.',
        ],
      },
      {
        ueberschrift: 'Guidelines and common mistakes',
        absaetze: [
          'Google does not allow you to ask for reviews in exchange for a reward or discount, and it filters suspicious patterns. Ask openly and without any incentive for an honest opinion. Only people with a Google account who are signed in can post a review.',
          'Common mistakes: a link to the wrong location when you have several branches (create one code per location), a code that is too small on a receipt, and a listing that is not yet verified. Before you hand the code out, test it with a phone that is not signed in to your business account.',
        ],
      },
      {
        ueberschrift: 'Where to place the code for the most scans',
        absaetze: [
          'A code gets scanned when the moment is right. In a restaurant that is when the bill arrives, in a salon or practice at the checkout desk, for an online shop on the package insert or the thank-you card. Print it at a comfortable size, at least 3 × 3 cm for a handheld item, and bigger for a wall or a window.',
          'Give people a reason in one line of text and keep the surrounding design calm. A code on a busy background or covered by a sticker is the most frequent cause of “it does not work”.',
        ],
      },
    ],
    faq: [
      {
        frage: 'How do I find the Place ID of my business?',
        antwort: 'Use Google’s Place ID Finder, search for your business and you get the identifier. Alternatively, copy the Share link from Google Maps and paste it into the field.',
      },
      {
        frage: 'Does the code open the review window directly?',
        antwort: 'With a Place ID, yes: the code points to the review page of your listing. With a pasted Maps link it opens the address of that link, usually your profile.',
      },
      {
        frage: 'Do customers need a Google account?',
        antwort: 'Yes, a review can only be posted with a signed-in Google account.',
      },
      {
        frage: 'May I reward customers for a review?',
        antwort: 'No, Google’s policies prohibit reviews in exchange for incentives. Ask for honest feedback without offering anything in return.',
      },
      {
        frage: 'Does the Google review QR code expire?',
        antwort: 'No, the code is static. It works as long as the listing and its Place ID exist.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/wifi-qr-code': {
    pfad: '/en/wifi-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/wifi-qr-code'),
    titel: 'WiFi QR Code Generator – Share Your Password',
    beschreibung: 'Create a WiFi QR code so guests join your network with one scan, no password typing. Free, no subscription, data stays in your browser. PNG, SVG, EPS, JPEG.',
    h1: 'WiFi QR Code Generator – Share Your Password with a Scan',
    einleitung: 'With a WiFi QR code your guests connect to your network by scanning, without typing a long password. Your credentials are processed locally in the browser and are not transmitted.',
    schritte: [
      'Enter the network name (SSID) in the “WiFi Network” field exactly as it appears on your phone.',
      'Type the password in the “Password” field.',
      'Choose the “Encryption”: WPA/WPA2, WEP, or “None” for an open network.',
      'Adjust color and print size, then download the code.',
      'Scan it with a phone that is not yet on the network and check that the connection works.',
    ],
    abschnitte: [
      {
        ueberschrift: 'How a WiFi QR code is built',
        absaetze: [
          'The code holds a text following the pattern WIFI:T:WPA;S:NetworkName;P:Password;;. T is the encryption type, S is the SSID and P is the password. The phone reads this scheme when scanning and offers to join the network. Current iPhones and Android devices do this straight from the camera app.',
          'Keep in mind that the network name and password are stored in plain text inside the code. Anyone who photographs the code can read the password. For a guest network that is the point, but for your internal company or home network you should not put the code on display.',
        ],
      },
      {
        ueberschrift: 'Special characters and typical mistakes',
        absaetze: [
          'The format treats some characters specially: semicolon, comma, colon, quotation mark and backslash have a meaning of their own and must be escaped with a leading backslash in the standard. The generator takes your input as typed. If your password contains such characters, scan the finished code very carefully and, if in doubt, change the password of the guest network.',
          'Other sources of error are upper and lower case in the SSID, a wrongly chosen encryption type and a trailing space in the password. If you choose “None” for an open network, no password is needed.',
        ],
        liste: [
          'WPA/WPA2: suitable for nearly all current routers.',
          'WEP: outdated and insecure, only for very old devices.',
          'None: open network without a password.',
        ],
      },
      {
        ueberschrift: 'Where the code should hang',
        absaetze: [
          'Good places are the reception desk, the waiting area, the guest room, the café or the holiday home. Print the code at least at postcard size so it scans quickly even in poor light, and laminate it matte, because glossy film causes reflections.',
          'For guest WiFi a separate network is a good idea, kept apart from your business or home network. That way you can change the password and create a new code without reconfiguring your own devices.',
        ],
      },
      {
        ueberschrift: 'Why a QR code beats a printed password',
        absaetze: [
          'Long passwords with mixed characters are error-prone to type on a phone keyboard, and visitors often give up or ask staff. A code takes a second and removes the typing mistakes completely. It also means you can use a strong random password for the guest network instead of an easy one.',
          'The code works fully offline, since all the information is inside the image. It does not matter whether the phone has mobile data at that moment.',
        ],
      },
    ],
    faq: [
      {
        frage: 'How does a WiFi QR code work?',
        antwort: 'The code contains the network name, encryption type and password. The phone camera recognizes the format and offers to join the network.',
      },
      {
        frage: 'Is it safe?',
        antwort: 'The password is stored in plain text in the code, so anyone who sees the code can use the network. Use it for a separate guest network.',
      },
      {
        frage: 'What if the connection does not work?',
        antwort: 'Check the exact spelling of the SSID, the password and the encryption type. Special characters in the password can cause problems.',
      },
      {
        frage: 'Does the WiFi code expire?',
        antwort: 'No, it stays valid until you change the network or the password. After that, create a new code.',
      },
      {
        frage: 'Does it work on an iPhone too?',
        antwort: 'Yes, the camera app of current iPhones recognizes WiFi codes and offers to join the network.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/email-qr-code': {
    pfad: '/en/email-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/email-qr-code'),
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
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/calendar-qr-code'),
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
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/sms-qr-code'),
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
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/phone-qr-code'),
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
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/whatsapp-qr-code'),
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

  '/en/instagram-qr-code': {
    pfad: '/en/instagram-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/instagram-qr-code'),
    titel: 'Instagram QR Code Generator – Profile Link Free',
    beschreibung: 'Create an Instagram QR code for your profile: enter your username and download the code. Free, no subscription, no sign-up, no expiry. PNG, SVG, EPS, JPEG.',
    h1: 'Instagram QR Code Generator – Link to Your Profile',
    einleitung: 'An Instagram QR code takes people straight to your profile with one scan, so they can follow you without searching for your name. Enter your username and the generator builds the address for you.',
    schritte: [
      'Enter your Instagram “Username”, with or without the @.',
      'Check the profile address shown below the field.',
      'Adjust color, frame and size.',
      'Download the code as PNG, SVG, EPS or JPEG and scan it as a test.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What the code contains',
        absaetze: [
          'The code contains the address of your profile in the form https://instagram.com/yourname. Scanning it opens Instagram, in the app if it is installed and otherwise in the browser. The person lands on your profile page and can follow you from there.',
          'Your username is the part after the @ and is unique. If you change your username later, the printed code will no longer lead to your profile, so settle on a name you intend to keep before you print.',
        ],
      },
      {
        ueberschrift: 'Who benefits from an Instagram code',
        absaetze: [
          'It works for creators, shops, cafés, hair stylists, photographers, artists and anyone who shows their work on Instagram. In a store, on packaging or in a shop window the code connects the offline world with your feed. A short hint about what visitors will find, such as “Daily specials and behind the scenes”, makes people more likely to scan.',
          'Event organizers use it on badges and banners, and freelancers on business cards and portfolios next to their contact details.',
        ],
        liste: [
          'Check that your profile is public if you want strangers to see your posts.',
          'Keep the username short and consistent with your other channels.',
          'Place the code where people wait or browse, not on a busy design.',
          'Test with the Instagram app and with the camera app.',
        ],
      },
      {
        ueberschrift: 'Design and printing tips',
        absaetze: [
          'Dark modules on a light background are the safest choice. You can add your logo in the center, which makes the code recognizable, but keep it small and test the printout. Choose a size that suits the scanning distance: a code on a business card can be about 2 cm wide, a poster code should be much larger.',
        ],
      },
      {
        ueberschrift: "Static code, no tracking",
        absaetze: [
          "The code points straight to your Instagram profile, so there is no counter and no middleman. You will not see how often it was scanned, but you will see new followers in your Instagram insights, which is a useful signal when you try different placements.",
          "If you want to compare locations, say a flyer against a window sticker, you can run each placement for a week and watch the follower growth. Keep in mind that a static code can never be redirected, so a clean username is worth deciding on before printing.",
        ],
      },
      {
        ueberschrift: "Design tips",
        absaetze: [
          "Match the code to your brand colors, but keep the contrast strong: a dark color on a light background scans best. For a business card, about 2 cm is enough, a poster or window sticker should be larger. Test the printout with two different phones.",
        ],
      },
    ],
    faq: [
      {
        frage: 'Do I need the @ in front of my username?',
        antwort: 'No, you can enter the name with or without @. The generator builds the correct address.',
      },
      {
        frage: 'Does the code open the Instagram app?',
        antwort: 'On most phones with Instagram installed, yes. Otherwise the profile opens in the browser.',
      },
      {
        frage: 'What happens if I change my username?',
        antwort: 'The old address stops working, so the printed code no longer leads to your profile. Create a new code in that case.',
      },
      {
        frage: 'Does the code work for private accounts?',
        antwort: 'The code opens the profile, but people can only see the posts after you approve their follow request.',
      },
      {
        frage: 'Does the Instagram QR code expire?',
        antwort: 'No, the code is static and has no expiry date. It works as long as the profile exists under that username.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/tiktok-qr-code': {
    pfad: '/en/tiktok-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/tiktok-qr-code'),
    titel: 'TikTok QR Code Generator – Profile Link, Free',
    beschreibung: 'Create a TikTok QR code for your profile: enter your username and download. Free, no subscription, no sign-up, no expiry. Export as PNG, SVG, EPS or JPEG.',
    h1: 'TikTok QR Code Generator – Link to Your Profile',
    einleitung: 'A TikTok QR code sends people to your profile with one scan. Enter your username and the generator creates the address, ready for print or screen.',
    schritte: [
      'Enter your TikTok “Username”, with or without the @.',
      'Check the profile address shown in the preview.',
      'Choose color, frame and size.',
      'Download the code and test it with your phone camera.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What the code contains',
        absaetze: [
          'The code holds the address https://tiktok.com/@yourname. Scanning it opens TikTok in the app or the browser and shows your profile with your videos. The @ is part of the TikTok address, and the generator adds it for you if you leave it out.',
          'As with every social network, the code points to the username. If you rename your account, the old address stops working and printed codes must be replaced.',
        ],
      },
      {
        ueberschrift: 'Where a TikTok code helps',
        absaetze: [
          'For creators, brands and local businesses that show content on TikTok: restaurants, hair stylists, tradespeople and retailers. In the store, on packaging or in the shop window the code links the offline world to your channel. A short hint about what visitors can expect (“Recipes behind the scenes”) raises the chance that somebody scans.',
          'Creators also add the code to merchandise, stickers, business cards and live-event slides, and show it on screen at the end of a video so viewers on another device can follow quickly.',
        ],
        liste: [
          'Use the exact username shown on your profile.',
          'Give a reason to scan in one short line.',
          'Do not place the code on a moving or patterned background.',
          'Test on both iPhone and Android.',
        ],
      },
      {
        ueberschrift: 'Using the code on screens',
        absaetze: [
          'If you show the code inside a video or livestream, keep it on screen long enough and large enough, since viewers have to aim a second device at it. Use strong contrast and the PNG export. For print, prefer SVG or EPS so that the code stays sharp at any size.',
        ],
      },
      {
        ueberschrift: "Static code, no tracking",
        absaetze: [
          "The code points directly to your TikTok profile, so there is no scan counter and no redirect in between. You cannot see how often it was scanned, but you can compare follower growth in TikTok’s own analytics after you start using a new placement.",
          "Because the code is static, it cannot be repointed later. If you plan to rebrand your account, wait until the new username is final before you print stickers, packaging or banners.",
        ],
      },
      {
        ueberschrift: "Design tips",
        absaetze: [
          "Because TikTok audiences are mostly on phones, many scans will happen from a screen or a printout seen up close. Use dark modules on a light background, avoid decorative patterns behind the code and test it at its real size. If you add your logo, keep it small.",
        ],
      },
    ],
    faq: [
      {
        frage: 'Do I have to type the @ sign?',
        antwort: 'No. Enter the username with or without @, the generator builds the right address.',
      },
      {
        frage: 'Can I link to a single video instead of my profile?',
        antwort: 'This generator links to the profile. For a single video, copy the video link and use the URL QR code instead.',
      },
      {
        frage: 'What happens if I change my username?',
        antwort: 'The old address stops working. Create a new code with the new username.',
      },
      {
        frage: 'Does the code open the TikTok app?',
        antwort: 'If the app is installed it usually opens there, otherwise the profile opens in the browser.',
      },
      {
        frage: 'Does the code expire?',
        antwort: 'No, it is static and valid as long as the profile exists under that username.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/facebook-qr-code': {
    pfad: '/en/facebook-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/facebook-qr-code'),
    titel: 'Facebook QR Code Generator – Page Link, Free',
    beschreibung: 'Create a Facebook QR code for your page or profile: enter the username or page ID and download. Free, no subscription, no sign-up, no expiry. PNG/SVG/EPS/JPEG.',
    h1: 'Facebook QR Code Generator – Link to Your Page or Profile',
    einleitung: 'A Facebook QR code opens your page or profile with one scan. Enter the username or page ID from your Facebook address and the generator builds the full link.',
    schritte: [
      'Enter the username or page ID from your Facebook address in the “Username / Page ID” field.',
      'Check the address shown in the preview.',
      'Adjust color, frame and print size.',
      'Download the code and scan it as a test.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Where to find the username or page ID',
        absaetze: [
          'Open your page or profile in a browser and look at the address. In https://facebook.com/yourpage the part “yourpage” is the username. Pages without a custom username have an address with a long number, and that number is the page ID. Enter either one, the generator builds https://facebook.com/ followed by your entry.',
          'The code then opens Facebook in the app or in the browser. People who are not logged in see the public part of the page, and they can like or follow once they sign in.',
        ],
      },
      {
        ueberschrift: 'Page or personal profile?',
        absaetze: [
          'For businesses, a Facebook page is the better target: it is public, shows opening hours and reviews, and does not require visitors to be your friend. A personal profile depends on its privacy settings, and visitors may see very little.',
          'If you want customers to leave a rating or message, make sure the page has the relevant features switched on before you print the code.',
        ],
        liste: [
          'Prefer the business page over a personal profile.',
          'Choose a custom username for the page if it does not have one yet.',
          'Check the address in a private browser window.',
          'Test the code with the Facebook app and the camera app.',
        ],
      },
      {
        ueberschrift: 'Printing and placement',
        absaetze: [
          'Typical places are shop windows, tables, menus, delivery bags, flyers and event posters. Use dark modules on a light background and keep a clear margin around the code. A short call to action such as “Follow us for offers” explains the purpose.',
          'If you change the username of the page later, the old address may stop working, so decide on a stable name before printing a large run.',
        ],
      },
      {
        ueberschrift: "Static code, no tracking",
        absaetze: [
          "The code points straight to your Facebook page, so it does not count scans and does not rely on any redirect service. To see what a placement brings in, check the page insights for new likes and visits after you start using it.",
          "Since the code is static, make sure the address is final. A page that is renamed, merged or deleted makes the printed code useless, and the only fix is a new code and new print material.",
        ],
      },
      {
        ueberschrift: "Design tips",
        absaetze: [
          "Use dark modules on a light background and avoid decorative backgrounds behind the code. For a flyer, about 2.5 cm is enough, while a window sticker should be larger. Test the result at real size with two different phones before printing.",
        ],
      },
    ],
    faq: [
      {
        frage: 'What do I enter in the field?',
        antwort: 'The username or the numeric page ID from your Facebook address, for example “yourpage” from facebook.com/yourpage.',
      },
      {
        frage: 'Can the code link to a personal profile?',
        antwort: 'Yes, but visitors only see what the privacy settings allow. For businesses a page is the better choice.',
      },
      {
        frage: 'Do visitors need a Facebook account?',
        antwort: 'The public part of a page can be viewed without an account. To like, follow or message, they must log in.',
      },
      {
        frage: 'Can I change the target later?',
        antwort: 'No, the code is static. Create a new code if the address changes.',
      },
      {
        frage: 'Does the Facebook QR code expire?',
        antwort: 'No, it has no expiry date and works as long as the page exists at that address.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/youtube-qr-code': {
    pfad: '/en/youtube-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/youtube-qr-code'),
    titel: 'YouTube QR Code Generator – Channel Link, Free',
    beschreibung: 'Create a YouTube QR code for your channel: enter your handle and download. Free, no subscription, no sign-up, no expiry. Export as PNG, SVG, EPS or JPEG.',
    h1: 'YouTube QR Code Generator – Link to Your Channel',
    einleitung: 'A YouTube QR code opens your channel with one scan. Enter your channel handle (the name starting with @) and the generator completes the address.',
    schritte: [
      'Enter your YouTube handle in the “Channel Name” field, for example @mychannel.',
      'Check the channel address in the preview.',
      'Choose color, frame and size.',
      'Download the code and test it with your phone.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Handle instead of a long channel ID',
        absaetze: [
          'YouTube channels have a handle that starts with @. The generator builds the address https://youtube.com/@mychannel from it. You find your handle in YouTube Studio or on your channel page below the channel name. You do not have to type the @ yourself, the generator adds it.',
          'The code opens the channel. If the YouTube app is installed it usually starts there, otherwise the page opens in the browser. The code points to the channel page, not to a single video. To link a specific video, use the URL QR code with the video address.',
        ],
      },
      {
        ueberschrift: 'Channel or single video?',
        absaetze: [
          'A channel code is the right choice for business cards, merchandise, shop windows and live events where you want people to subscribe and browse. For a product tutorial on packaging, a manual or a poster, a direct video link is better, because people reach the answer immediately.',
          'You can create several codes, for example one for the channel on your business card and one per video on the matching product pages.',
        ],
        liste: [
          'Channel: use this generator with your handle.',
          'Single video: use the URL QR code with the video link.',
          'Playlist: also possible through the URL QR code.',
          'Test every code on a phone before printing.',
        ],
      },
      {
        ueberschrift: 'Tips for good results',
        absaetze: [
          'Add a short line that tells people what they get, such as “Watch the how-to videos”. Keep the code on a calm, light background, and print it large enough for the viewing distance. If you show the code on screen at the end of a video, leave it up long enough for viewers to scan it with a second device.',
        ],
      },
      {
        ueberschrift: "Static code, no tracking",
        absaetze: [
          "The code points straight to your channel, so there is no scan counter and no redirect service. To learn which placements work, look at the traffic sources and new subscribers in YouTube Studio after you introduce a new code.",
          "Because the code is static and cannot be repointed, choose a handle you intend to keep. If you rename the channel, create a new code and replace the printed material.",
        ],
      },
      {
        ueberschrift: "Print and screen sizes",
        absaetze: [
          "For a business card, about 2 cm is enough. For a poster, scale the code to the distance: roughly one tenth of the scanning distance is a good start. On screens, show the code in high contrast and avoid moving backgrounds.",
        ],
      },
    ],
    faq: [
      {
        frage: 'Where do I find my YouTube handle?',
        antwort: 'In YouTube Studio or on your channel page, directly below the channel name. It starts with @.',
      },
      {
        frage: 'Do I have to type the @?',
        antwort: 'No, the generator adds it if it is missing.',
      },
      {
        frage: 'Can I link a single video with this tool?',
        antwort: 'This generator links to the channel. For one video, copy the video address and use the URL QR code.',
      },
      {
        frage: 'What happens if I change my handle?',
        antwort: 'The old address stops working, so the printed code would no longer lead to your channel. Create a new code in that case.',
      },
      {
        frage: 'Does the code expire?',
        antwort: 'No, it is static and works as long as the channel exists under that handle.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/linkedin-qr-code': {
    pfad: '/en/linkedin-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/linkedin-qr-code'),
    titel: 'LinkedIn QR Code Generator – Profile Link, Free',
    beschreibung: 'Create a LinkedIn QR code for your profile: paste the part of your profile URL and download. Free, no subscription, no sign-up, no expiry. PNG/SVG/EPS/JPEG.',
    h1: 'LinkedIn QR Code Generator – Link to Your Profile',
    einleitung: 'A LinkedIn QR code lets contacts open your profile with one scan, perfect for networking events, conferences and business cards. You only need the last part of your profile address.',
    schritte: [
      'Open your LinkedIn profile and copy the part after linkedin.com/in/.',
      'Paste it into the “Profile name (from URL)” field.',
      'Check the profile address shown in the preview.',
      'Set color and size, download the code and test it.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Finding your profile name',
        absaetze: [
          'On LinkedIn your public profile address looks like https://linkedin.com/in/jane-doe-123abc. The part after /in/ is your profile name. You can edit it in your LinkedIn profile settings under the public profile URL, and a short, readable name makes a better code than a string of digits.',
          'The generator builds the full address from your entry. The code opens LinkedIn in the app if it is installed, otherwise in the browser. Visitors who are not signed in may see a limited view of your profile, depending on your visibility settings.',
        ],
      },
      {
        ueberschrift: 'Best uses at events and on paper',
        absaetze: [
          'At conferences and fairs a LinkedIn code on a badge, a slide or a roll-up banner replaces the awkward exchange of names and spellings. On a business card it gives people a way to connect that costs you no space for long URLs. In an email signature or a CV the code saves recruiters from searching.',
          'If you want to hand over contact details as well, combine this with the vCard QR code on the other side of the card: one code for your contact data, one for your professional profile.',
        ],
        liste: [
          'Shorten your profile URL before creating the code.',
          'Check your visibility settings for people outside your network.',
          'Add a short line, such as “Let’s connect”.',
          'Test the code with the LinkedIn app and the camera app.',
        ],
      },
      {
        ueberschrift: 'Printing advice',
        absaetze: [
          'A short profile name gives a code with fewer modules, which stays readable even at about 2 cm width. Use dark modules on a light background and leave a clear margin. If you change your profile name later, the old address stops working and printed codes become useless, so decide on your final name first.',
        ],
      },
      {
        ueberschrift: "Static code, no tracking",
        absaetze: [
          "The code points straight to your LinkedIn profile, so there is no scan counter and no redirect service in between. You will notice the effect in the number of new connection requests and profile views after an event.",
          "Since the code is static, finalize your profile address first. If you later change the custom part of your URL, the printed code leads to an error page, and the only fix is a new code.",
        ],
      },
      {
        ueberschrift: "Design tips",
        absaetze: [
          "Keep the design plain and professional: dark modules on white, a thin frame at most, and no busy background. If you use a logo in the center, keep it small and test the result with two phones. For a business card, about 2 cm is enough.",
        ],
      },
    ],
    faq: [
      {
        frage: 'What exactly do I enter?',
        antwort: 'Only the part after linkedin.com/in/ in your profile address, for example jane-doe-123abc.',
      },
      {
        frage: 'Can I link to a company page?',
        antwort: 'This generator is built for personal profiles. For a company page, copy its address and use the URL QR code.',
      },
      {
        frage: 'Can visitors see my profile without an account?',
        antwort: 'That depends on your public profile settings. Many visitors who are not signed in see a limited view.',
      },
      {
        frage: 'What if I change my profile name?',
        antwort: 'The old address stops working. Create a new code with the new name.',
      },
      {
        frage: 'Does the code expire?',
        antwort: 'No, it is static and valid as long as the profile exists under that address.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/x-twitter-qr-code': {
    pfad: '/en/x-twitter-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: de('/en/x-twitter-qr-code'),
    titel: 'X (Twitter) QR Code Generator – Profile Link Free',
    beschreibung: 'Create a QR code for your X (Twitter) profile: enter your username and download. Free, no subscription, no sign-up, no expiry. Export as PNG, SVG, EPS or JPEG.',
    h1: 'X (Twitter) QR Code Generator – Link to Your Profile',
    einleitung: 'An X QR code opens your profile with one scan, so people can follow you without searching. Enter your username and the generator creates the address.',
    schritte: [
      'Enter your X “Username”, with or without the @.',
      'Check the profile address shown in the preview.',
      'Choose color, frame and size.',
      'Download the code and test it with your phone camera.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What the code contains',
        absaetze: [
          'The code holds the address https://x.com/yourname. Scanning it opens X (formerly Twitter) in the app or in the browser and shows your profile. The @ is not part of the address, so the generator removes it if you type it.',
          'The code points to the username, not to the display name. If you change your username later, the old address stops working, and printed codes must be replaced.',
        ],
      },
      {
        ueberschrift: 'Use cases',
        absaetze: [
          'Journalists, speakers, developers, event organizers and brands use X codes on slides, badges, posters and business cards to grow their audience at live events. A code on the last slide of a talk is the quickest way for listeners to find you.',
          'For a specific post, thread or list, copy its address and use the URL QR code instead, since this generator links to the profile.',
        ],
        liste: [
          'Use the username exactly as shown on your profile.',
          'Mention the handle in text next to the code as a fallback.',
          'Use strong contrast and a clear margin.',
          'Test the code on iPhone and Android.',
        ],
      },
      {
        ueberschrift: 'Print and screen tips',
        absaetze: [
          'On slides, show the code large and for long enough, because people have to aim a phone at it from a distance. For print use SVG or EPS for sharp edges at any size. A short username makes a simpler code that scans reliably even when small.',
        ],
      },
      {
        ueberschrift: "Static code, no tracking",
        absaetze: [
          "The code points directly to your X profile, so there is no scan counter and no redirect in between. To see what a placement brings in, compare follower numbers and profile visits in your account analytics before and after an event.",
          "Because the code is static and cannot be repointed, settle on your final username before you print. If you rename the account, create a new code and replace the printed material. Printing the handle as text next to the code is a helpful fallback.",
          "Test the code with a phone that is not logged in to X, because that is what a new follower will experience: the public profile opens, and the follow button asks them to sign in.",
        ],
      },
      {
        ueberschrift: "Design for slides and print",
        absaetze: [
          "On a slide, give the code about a quarter of the slide height, with a white margin around it. People scan from a seat at the back of a room, so test it from several meters away before you present. On paper, a code of 2 to 3 cm is enough for a business card.",
        ],
      },
    ],
    faq: [
      {
        frage: 'Does the QR code work for the old twitter.com address?',
        antwort: 'The generator uses x.com. Old twitter.com addresses are redirected by the service, but new codes use the current domain.',
      },
      {
        frage: 'Do I need to type the @?',
        antwort: 'No. Enter the username with or without @.',
      },
      {
        frage: 'Can I link to a single post?',
        antwort: 'Not with this generator. Copy the post address and use the URL QR code.',
      },
      {
        frage: 'What if I change my username?',
        antwort: 'The old address no longer works. Create a new code with the new username.',
      },
      {
        frage: 'Does the code expire?',
        antwort: 'No, it is static and works as long as the profile exists under that username.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },
};
