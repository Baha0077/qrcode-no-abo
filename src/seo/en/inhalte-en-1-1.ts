import type { SeoSeite } from '../typen';

export const SEO_EN_1_1: Record<string, SeoSeite> = {
  '/en': {
    pfad: '/en',
    keywords: 'qr code generator, free qr code generator, barcode generator, no subscription, no sign-up, qr code without expiry',
    kategorie: 'start',
    sprache: 'en',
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
    keywords: 'vcard qr code, business card qr code, contact qr code, vcard generator',
    kategorie: 'qr',
    sprache: 'en',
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
    keywords: 'url qr code, link qr code, website qr code, qr code generator for links',
    kategorie: 'qr',
    sprache: 'en',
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
    keywords: 'google review qr code, google reviews qr code, review link qr code, place id qr code',
    kategorie: 'qr',
    sprache: 'en',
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
    keywords: 'wifi qr code, wifi qr code generator, wifi password qr code, guest wifi qr code',
    kategorie: 'qr',
    sprache: 'en',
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
};
