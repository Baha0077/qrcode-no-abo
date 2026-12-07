import type { SeoSeite } from '../typen';

export const SEO_EN_2: Record<string, SeoSeite> = {
  '/en/menu-qr-code': {
    pfad: '/en/menu-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: '/speisekarte-qr-code',
    titel: 'Menu QR Code Generator – Free, No Sign-Up',
    beschreibung: 'Create a free QR code for your restaurant menu: link to an online menu or a PDF. No subscription, no sign-up, runs in your browser. Download PNG or SVG.',
    h1: 'Free Menu QR Code Generator for Restaurants and Cafés',
    einleitung: 'Put a QR code on your tables, windows or flyers and guests open your menu on their phone in one scan. Paste the link to your online menu or menu PDF, and download the finished code for free.',
    schritte: [
      'Open the “Link / URL” generator and paste the web address of your menu into the “Enter Link” field. This can be a menu page on your website or a link to a menu PDF.',
      'Check the QR code preview and choose colors, a frame with a short call to action such as “Scan for our menu”, and optionally your logo.',
      'Click “Download PNG” for documents and screens or “Download SVG (Vector)” for print shops and large formats.',
      'Print a test, scan it with two or three different phones, and only then print the full run for tables, menus and window stickers.',
    ],
    abschnitte: [
      {
        ueberschrift: 'How a menu QR code works',
        absaetze: [
          'A menu QR code is simply a web address in a scannable form. When a guest points the phone camera at it, the phone offers to open that address in the browser. The code does not contain the menu itself, only the link, which is why even a small code can lead to a long menu with photos.',
          'The generator on this page creates a static QR code. The link is written directly into the pattern of squares. There is no redirect through our servers, no account, no tracking and no expiry date. The code keeps working for as long as the page or file behind the link stays online.',
        ],
      },
      {
        ueberschrift: 'Link to a web page or to a PDF',
        absaetze: [
          'You have two common options. The first is a menu page on your own website. It is easy to update, works well on small screens and can show allergens, daily specials and several languages. The second is a PDF of your printed menu. That is quick to set up, but the PDF has to be hosted online first, because the generator does not upload files. See our PDF QR code page for details.',
          'Whichever you choose, use a stable address. Because the code is static, the printed QR code cannot be changed later. If you replace the menu, update the page or overwrite the PDF at the same address instead of creating a new link. Then every code already printed continues to show the current menu.',
        ],
        liste: [
          'Prefer a short address, because short links produce a simpler, easier to scan code.',
          'Make sure the page loads quickly on mobile data and is readable without zooming.',
          'Do not link to a file in a private cloud folder unless it is shared with anyone who has the link.',
        ],
      },
      {
        ueberschrift: 'Where to place the code',
        absaetze: [
          'The best spots are the ones guests already look at: table stands, a sticker on the table, the menu board at the entrance, the window and takeaway bags. Add a few words such as “Scan for the menu” next to the code. A text frame is built into the generator.',
          'Keep the code large enough. As a rule of thumb, a code on a table should be at least 2 to 3 cm wide, and codes meant to be scanned from further away need to be bigger. Leave an empty margin around the code and use dark squares on a light background. Low contrast, glossy reflections and heavy decoration around the code are the most common reasons for failed scans.',
        ],
      },
      {
        ueberschrift: 'Tips for a reliable scan',
        absaetze: [
          'Always test the final print, not just the screen preview, in the lighting of your dining room. If scanning is slow, enlarge the code or shorten the link.',
          'If you add a logo, keep it small. A logo covers part of the pattern, and the code relies on built-in error correction to fill the gap. A small logo is fine, a large one can make the code unreadable.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Is the menu QR code really free?',
        antwort: 'Yes. You do not need an account, and there is no subscription, trial or watermark. The code is created in your browser and you can download it as PNG or SVG.',
      },
      {
        frage: 'Can I change the menu later without printing a new code?',
        antwort: 'Yes, as long as the link stays the same. Update the page or replace the PDF at the same web address. The QR code itself is static and cannot be edited after printing.',
      },
      {
        frage: 'Do I need a PDF or a website?',
        antwort: 'Either works. You need a web address that is publicly reachable. A website page is easier to update, a PDF is quicker to prepare. The generator does not host files for you.',
      },
      {
        frage: 'How big should the QR code be on a table?',
        antwort: 'A width of about 2 to 3 cm is a practical minimum for scanning from a normal reading distance. Print a test and check it with several phones.',
      },
      {
        frage: 'Will the code stop working after some time?',
        antwort: 'No. A static QR code has no expiry date. It only stops being useful if the page or file it points to is removed or moved.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/pdf-qr-code': {
    pfad: '/en/pdf-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: '/pdf-qr-code',
    titel: 'PDF QR Code Generator – Free, No Sign-Up',
    beschreibung: 'Create a free QR code that opens a PDF: paste the PDF link, download PNG or SVG. No subscription, no sign-up, runs in your browser. The PDF must be online.',
    h1: 'Free PDF QR Code Generator',
    einleitung: 'Turn the web address of a PDF into a QR code for brochures, manuals, flyers or menus. The PDF has to be available online first, because this generator creates the code but does not upload or store files.',
    schritte: [
      'Upload your PDF to a place with a public web address, for example your website, a file hosting service or a cloud drive set to “anyone with the link can view”.',
      'Copy the direct link and paste it into the “Enter Link” field of the “Link / URL” generator.',
      'Adjust colors, frame and logo if you like, and check the preview.',
      'Download the code with “Download PNG” or “Download SVG (Vector)”, then scan it with your phone to confirm the PDF opens.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What a PDF QR code does',
        absaetze: [
          'A PDF QR code does not contain the document. It contains the web address where the document is stored. When someone scans the code, the phone opens that address and shows or downloads the PDF. That is why the size of your PDF has no effect on the size or complexity of the QR code.',
          'This approach suits everything that is longer than a few lines: product data sheets, assembly instructions, price lists, event programmes, menus, forms and brochures. Printing the code next to a short description saves paper and keeps the content current.',
        ],
      },
      {
        ueberschrift: 'Hosting the PDF first',
        absaetze: [
          'This generator runs entirely in your browser and does not upload files. You therefore need a link to a PDF that is already online. The simplest option is your own website: upload the PDF to your media library and copy its address. Cloud storage also works, provided the sharing setting allows anyone with the link to open the file without logging in.',
          'Test the link in a private browser window or on a phone that is not signed in to your account. If it asks for a login, your visitors will see the same wall and the QR code will be useless to them.',
        ],
        liste: [
          'Use a direct link that ends in .pdf when your host offers one.',
          'Keep the file size reasonable, as many people will open it on mobile data.',
          'Choose a file name without spaces or special characters.',
        ],
      },
      {
        ueberschrift: 'Updating the PDF later',
        absaetze: [
          'The code created here is static: the address is fixed in the pattern and cannot be changed after printing. If the document changes, replace the file but keep the same address, so every printed code still leads to the latest version. Do not rename or move the file.',
          'If you know the document will move to a different address in the future, consider linking the QR code to a small page on your own website that in turn links to the PDF. You can then change the link on that page at any time without reprinting.',
        ],
      },
      {
        ueberschrift: 'Printing and scanning tips',
        absaetze: [
          'Print the code at least about 2 cm wide, larger for posters and for codes that will be scanned from a distance. Keep a clear margin around it and use dark squares on a light background. Always test the printed result with a couple of different phones before you print the whole batch.',
          'Add a short text such as “Scan to download the manual” next to the code. People scan more readily when they know what they will get. The generator offers a frame with your own text for exactly this purpose.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Can I upload my PDF here?',
        antwort: 'No. The generator only creates the QR code. Your PDF must already be online at a public web address, for example on your website or in a shared cloud folder.',
      },
      {
        frage: 'Does the PDF size matter for the QR code?',
        antwort: 'No. The code contains only the link, so the QR code looks the same for a one-page flyer and a 100-page manual. Large files simply take longer to open on a phone.',
      },
      {
        frage: 'Can I replace the PDF after printing the code?',
        antwort: 'Yes, if you overwrite the file at the same address. The QR code itself is static and cannot be edited, but the content behind the link can change.',
      },
      {
        frage: 'Why does my QR code ask for a login?',
        antwort: 'Your PDF is stored somewhere that is not public. Change the sharing setting so that anyone with the link can view it, then test again in a private browser window.',
      },
      {
        frage: 'Is the QR code free and without watermark?',
        antwort: 'Yes. No sign-up, no subscription and no watermark. Everything is created in your browser.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/paypal-qr-code': {
    pfad: '/en/paypal-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: '/paypal-qr-code',
    titel: 'PayPal QR Code Generator (PayPal.Me) – Free',
    beschreibung: 'Create a free PayPal QR code from your PayPal.Me link: get paid or collect donations with one scan. No subscription, no sign-up, download PNG or SVG.',
    h1: 'Free PayPal QR Code Generator for PayPal.Me Links',
    einleitung: 'Turn your PayPal.Me link into a QR code, so customers or supporters can open your payment page by scanning it. Paste the link, style the code and download it, with no account needed on this site.',
    schritte: [
      'Create your PayPal.Me link in your PayPal account, or copy it if you already have one. It looks like paypal.me/yourname.',
      'Open the “Link / URL” generator and paste the full link into the “Enter Link” field. Optionally add an amount at the end, for example paypal.me/yourname/10.',
      'Adjust colors and frame, for example with the text “Pay with PayPal”, and check the preview.',
      'Download the PNG or SVG, print it, and scan it yourself to make sure the right PayPal page opens before you use it.',
    ],
    abschnitte: [
      {
        ueberschrift: 'How a PayPal QR code works',
        absaetze: [
          'A PayPal.Me link is a personal web address that leads to a PayPal page where someone can send money to you. The QR code simply contains that address. When a payer scans it, the phone opens the link, and the payer continues in the browser or the PayPal app and confirms the payment there.',
          'This generator does not connect to PayPal and never sees your account. It only turns a web address into a picture. Everything happens in your browser, and nothing is stored on our side.',
        ],
      },
      {
        ueberschrift: 'Getting your PayPal.Me link',
        absaetze: [
          'PayPal.Me links are created in your PayPal account, in the section for PayPal.Me, where you choose your own link name. Availability of PayPal.Me and the exact steps depend on your country and account type, so check PayPal for the current setup. Once you have the link, paste it into the generator.',
          'You can append an amount to the link, for example paypal.me/yourname/25 for 25 units of your default currency, or add a currency code such as paypal.me/yourname/25EUR. A fixed amount suits a single product or an invoice. Without an amount, the payer types in the sum, which fits donations and tips.',
        ],
        liste: [
          'Fixed price items: add the amount to the link.',
          'Donations and tips: leave the amount out.',
          'Different amounts for different products: create one code per amount.',
        ],
      },
      {
        ueberschrift: 'Typical uses',
        absaetze: [
          'PayPal QR codes work well at market stalls, in small shops, on invoices, on posters for fundraisers and club events, and on business cards of freelancers. A short line such as “Scan to pay” or “Support us” tells people what the code is for.',
          'Because the code is static, it cannot be changed after printing. If you later change your PayPal.Me name, old codes will stop working, so choose a link name you plan to keep.',
        ],
      },
      {
        ueberschrift: 'Safety tips',
        absaetze: [
          'Only publish a code that you created yourself and have tested. Never place a sticker with your code over somebody else, and check public codes in your premises regularly, because swapped stickers are a known trick. When you scan a code from someone else, look at the address your phone shows before you confirm a payment.',
          'Print the code large enough, at least about 2 cm wide, on a light background with dark squares, and test it with a few phones. Keep the surrounding margin free of text and decoration.',
        ],
      },
    ],
    faq: [
      {
        frage: 'What do I need to create a PayPal QR code here?',
        antwort: 'Only your PayPal.Me link. Paste it into the link generator and download the code. You do not log in to PayPal on this site.',
      },
      {
        frage: 'Can I include an amount in the QR code?',
        antwort: 'Yes. Add the amount to the end of your PayPal.Me link, for example paypal.me/yourname/10, before you create the code. Each different amount needs its own code.',
      },
      {
        frage: 'Does this site process payments?',
        antwort: 'No. The generator only creates an image of your link. The payment itself is handled by PayPal after the payer scans the code and opens the page.',
      },
      {
        frage: 'Can I change the link after printing?',
        antwort: 'No, the QR code is static. If your PayPal.Me address stays the same, the code keeps working. If it changes, you need to print a new one.',
      },
      {
        frage: 'Is it free and without a subscription?',
        antwort: 'Yes. The generator is free, needs no sign-up and adds no watermark.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/location-qr-code': {
    pfad: '/en/location-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: '/standort-qr-code',
    titel: 'Location QR Code Generator – Maps Link or geo:',
    beschreibung: 'Create a free location QR code from latitude and longitude: opens the place in Google Maps or as a geo: link. No subscription, no sign-up, PNG or SVG.',
    h1: 'Free Location QR Code Generator',
    einleitung: 'Enter the latitude and longitude of a place, or use your current position, and get a QR code that opens that spot in a maps app. Ideal for shop entrances, meeting points, event venues and parking spaces.',
    schritte: [
      'Enter the coordinates in the “Latitude” and “Longitude” fields in decimal degrees, for example 51.2277 and 6.7735, or click “Use my location” and allow your browser to share your position.',
      'Choose the “Format”: “Google Maps link (recommended)” or “geo: link”.',
      'Check the preview, adjust colors, frame text and logo if you wish.',
      'Download the PNG or SVG and scan it with a phone to confirm that the correct place opens.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Two formats: Google Maps link or geo:',
        absaetze: [
          "The recommended option, “Google Maps link”, encodes a normal web address that points to the coordinates on Google Maps. Almost every smartphone can open it: it starts the Maps app if installed, otherwise the browser. This is the safest choice for the general public.",
          "The second option, “geo: link”, uses the geo URI scheme (RFC 5870), a standardised way to describe a position, for example geo:51.2277,6.7735. Phones with a maps app that handles this scheme open it in their default map application, which can be useful if your audience prefers another app. Support differs between devices and scanner apps, though, and some phones do nothing with it. If in doubt, use the Google Maps link.",
        ],
      },
      {
        ueberschrift: 'How to find coordinates in Google Maps',
        absaetze: [
          'On a computer, open Google Maps and right-click the exact spot on the map. The first entry of the menu that appears shows the coordinates, for example 51.2277, 6.7735. Click it to copy the numbers. The first number is the latitude, the second the longitude.',
          'On a phone, touch and hold a spot on the map until a pin appears. The coordinates are shown in the search box at the top, and tapping them lets you copy the values. Use a dot as the decimal separator and a minus sign for locations south of the equator or west of the prime meridian, such as -33.8688 for Sydney latitude.',
        ],
        liste: [
          'Latitude ranges from -90 to 90, longitude from -180 to 180.',
          'Decimal degrees with four to five decimals are accurate to roughly 10 metres or better.',
          'Zoom in and place the pin on the entrance, not just the building, if people need to find the door.',
        ],
      },
      {
        ueberschrift: 'Using your current position',
        absaetze: [
          'The button “Use my location” asks your browser for permission and then fills in latitude and longitude from your device. It works best on a phone with GPS and outdoors. The position is only used to fill the two fields in your browser and is not sent to us.',
          'If the result is slightly off, correct it by hand with coordinates picked in Google Maps. Browser positioning on laptops without GPS can be inaccurate by several hundred metres.',
        ],
      },
      {
        ueberschrift: 'Good places for a location code',
        absaetze: [
          'A location QR code helps wherever an address is hard to describe: a hidden courtyard entrance, a market stall, a trailhead, an event hall with several car parks, a construction site, a pickup point. Print it on invitations, flyers, signs or confirmation emails.',
          'The code is static. If the place moves, the old code still leads to the old spot, so use it only for fixed locations. Test the printed code with several phones before printing in volume.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Which format should I choose?',
        antwort: 'Use “Google Maps link (recommended)” for the widest compatibility. Choose “geo: link” only if you know that your audience uses map apps that handle geo: links.',
      },
      {
        frage: 'Where do I find latitude and longitude?',
        antwort: 'In Google Maps, right-click a spot on a computer, or touch and hold on a phone. The coordinates appear in the menu or in the search box and can be copied.',
      },
      {
        frage: 'What does “Use my location” do?',
        antwort: 'It asks your browser for your current position and fills in the latitude and longitude fields. You must allow location access, and the position stays in your browser.',
      },
      {
        frage: 'Can I use degrees, minutes and seconds?',
        antwort: 'The fields expect decimal degrees such as 51.2277. If you have degrees, minutes and seconds, convert them first: degrees plus minutes divided by 60 plus seconds divided by 3600.',
      },
      {
        frage: 'Does the QR code show a street address?',
        antwort: 'No. It contains coordinates only, so the map opens on that exact point. Add the address as printed text next to the code if you like.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/epc-qr-code': {
    pfad: '/en/epc-qr-code',
    kategorie: 'qr',
    sprache: 'en',
    gegenstueck: '/girocode-qr-code',
    titel: 'EPC QR Code Generator (GiroCode / SEPA QR) – Free',
    beschreibung: 'Create a free EPC QR code (GiroCode, SEPA QR) for euro bank transfers: name, IBAN, amount, reference. No subscription, no sign-up, runs in your browser.',
    h1: 'Free EPC QR Code Generator (GiroCode / SEPA QR Code)',
    einleitung: 'An EPC QR code lets your customers pay by scanning it with their banking app: payee, IBAN, amount and payment reference are filled in automatically. Enter your details, and the code is created in your browser.',
    schritte: [
      'Enter the account holder in the “Payee (name)” field (up to 70 characters) and the account number in the “IBAN” field. The IBAN is checked against its checksum.',
      'Optionally fill in “BIC (optional)”, “Amount in EUR (optional)” and “Payment reference (optional)” (up to 140 characters), such as an invoice number.',
      'Check the preview and, if you like, adjust colors and frame text.',
      'Download the PNG or SVG, then scan the code with your own banking app to confirm that all fields are correct before you print or send it.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What is an EPC QR code?',
        absaetze: [
          'The EPC QR code is a standard from the European Payments Council (EPC069-12) that describes how the data for a SEPA credit transfer is packed into a QR code. It is also called GiroCode (the name used in Germany), SEPA QR code or QR code for SEPA payments. When a customer scans it in a supported banking app, the app opens a pre-filled transfer form. The customer only has to check the details and confirm.',
          'The standard covers payments in euro within the SEPA area. It does not support other currencies. Many banking apps in Europe can read it, but support differs by bank and app, so test with the apps your customers are likely to use.',
        ],
      },
      {
        ueberschrift: 'The fields explained',
        absaetze: [
          'Each field in the generator maps to a field in the standard, and some have strict length limits. The generator enforces them, so the code stays valid.',
        ],
        liste: [
          'Payee (name): required, up to 70 characters. Use the name of the account holder.',
          'IBAN: required. The generator validates the checksum, so typing errors are caught before a code is created.',
          'BIC (optional): within the SEPA area the IBAN is normally sufficient.',
          'Amount in EUR (optional): leave it empty if the payer should enter the sum.',
          'Payment reference (optional): up to 140 characters, for example an invoice number or a purpose such as “Membership 2027”.',
        ],
      },
      {
        ueberschrift: 'Where to use it',
        absaetze: [
          'EPC QR codes are popular on invoices and reminders, for club membership fees, donation appeals, rent and event tickets. Printing the code on an invoice saves the payer from typing a long IBAN, and a prefilled invoice number as reference makes it easier for you to match incoming payments.',
          'If the amount is included, create a separate code for every invoice. For recurring cases such as donations without a fixed sum, a single code without an amount is enough.',
        ],
      },
      {
        ueberschrift: 'Privacy and safety',
        absaetze: [
          'Your bank details are processed only in your browser. Nothing is sent to our servers. An EPC QR code can be read by anyone who sees it, so only publish data you are comfortable sharing, which in practice is the same information that already appears on an invoice.',
          'The code is static and cannot be changed afterwards. If your IBAN changes, create and distribute a new code. Always scan your own code with a banking app before use, and compare the displayed recipient and IBAN with the intended values.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Is an EPC QR code the same as a GiroCode?',
        antwort: 'Yes, in practice. GiroCode is the name used in Germany for the EPC QR code. SEPA QR code is another common term for the same standard.',
      },
      {
        frage: 'Can I use it for currencies other than euro?',
        antwort: 'No. The EPC standard is limited to SEPA credit transfers in euro.',
      },
      {
        frage: 'Do I have to enter a BIC?',
        antwort: 'No, the BIC is optional. Within the SEPA area the IBAN identifies the account, so the field can be left empty.',
      },
      {
        frage: 'Which banking apps can scan it?',
        antwort: 'Many European banking apps support EPC QR codes, but not all of them. Test with the apps that matter to your customers, and mention the bank transfer details as text as a fallback.',
      },
      {
        frage: 'Is my IBAN stored somewhere?',
        antwort: 'No. The code is generated in your browser and the data is not sent to a server.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/ean-13-barcode-generator': {
    pfad: '/en/ean-13-barcode-generator',
    kategorie: 'barcode',
    sprache: 'en',
    gegenstueck: '/ean-13-barcode-generator',
    titel: 'EAN-13 Barcode Generator – Check Digit Calculator',
    beschreibung: 'Create an EAN-13 barcode for free: the check digit is calculated automatically, or validate a full number. No subscription, runs in your browser, PNG or SVG.',
    h1: 'EAN-13 Barcode Generator with Check Digit Calculator',
    einleitung: 'Enter the first 12 digits and the generator adds the 13th, the check digit, and draws the finished EAN-13 barcode. You can also enter a complete number and let it tell you whether it is valid.',
    schritte: [
      'Type the first 12 digits into the “Enter barcode number” field. The generator adds the check digit itself.',
      'To check an existing number, switch on “Validate complete number” and enter all 13 digits.',
      'Set bar width, barcode height, colors and font, and decide whether the digits are shown below the barcode with “Show text below barcode”.',
      'Download the barcode with “Download PNG” or “Download SVG”. The file name contains the number, for example ean13-4006381333931.png.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What is an EAN-13?',
        absaetze: [
          'The EAN-13 (European Article Number, today part of the GS1 system as GTIN-13) is the barcode on almost every retail product around the world. It has 13 digits and identifies a trade item uniquely. A checkout scanner reads the number and looks up price and description in the retailer’s system. The code itself therefore contains only the number, never the price.',
          'The 13 digits consist of a GS1 prefix (the first digits, allocated to the national GS1 member organisation), a company number, an item reference and, at the end, the check digit. The length of company number and item reference depends on the company prefix your GS1 member organisation assigns to you. Books carry the prefix 978 or 979 (ISBN), and numbers starting with 2 are reserved for internal use inside a company.',
        ],
      },
      {
        ueberschrift: 'How the check digit is calculated',
        absaetze: [
          'The check digit catches typing and scanning errors. It uses the modulo 10 method: multiply the 12 digits alternately by 3 and 1, counting from the right, so the rightmost digit gets weight 3. Add the products, round the sum up to the next multiple of 10, and the difference is the check digit.',
          'Example with 400638133393: from the right, 3·3 + 9·1 + 3·3 + 3·1 + 3·3 + 1·1 + 8·3 + 3·1 + 6·3 + 0·1 + 0·3 + 4·1 = 89. Rounded up to 90, the check digit is 1, so the complete number is 4006381333931. The generator displays these calculation steps below the input field.',
        ],
      },
      {
        ueberschrift: 'Getting a real EAN number',
        absaetze: [
          'This tool only creates the picture of the barcode. A number that is valid in retail comes from GS1: you join your national GS1 member organisation, such as GS1 US, GS1 UK or GS1 Germany, and receive a licensed company prefix from which you build your item numbers. Retailers and online marketplaces often require that the number is registered to your company. Single numbers bought from resellers can cause problems because they are not tied to your business.',
          'For internal purposes, for example stock control or the till in your own shop, you can use numbers beginning with 2. They are intended for use within one company and must not be used for products sold across regions.',
        ],
      },
      {
        ueberschrift: 'Size, quiet zone and printing',
        absaetze: [
          'At 100 % size the EAN-13 has a module width of 0.33 mm, and the GS1 specification allows scaling from 80 % to 200 %. Below 80 % checkout scanners read it unreliably. Leave an empty margin, the quiet zone, of about 11 modules on the left and 7 on the right, because the scanner needs that space.',
          'Print dark bars on a light background with strong contrast. Red bars are not read by red-light scanners. Allow enough height so a scanner held at an angle still hits the whole code. Always scan a test print with a real scanner or a scanner app before ordering a print run.',
        ],
      },
    ],
    faq: [
      {
        frage: 'How do I calculate the EAN-13 check digit?',
        antwort: 'Multiply the 12 digits alternately by 3 and 1 starting with 3 on the right, add the products and round the sum up to the next multiple of 10. The difference is the check digit. The generator does this for you.',
      },
      {
        frage: 'Where do I get an EAN number?',
        antwort: 'From your national GS1 member organisation, which assigns a company prefix from which you form your item numbers. This generator does not issue valid numbers.',
      },
      {
        frage: 'Can I sell in shops with a barcode from this generator?',
        antwort: 'Only if the number belongs to you, meaning it is licensed by GS1. The image alone is not enough.',
      },
      {
        frage: 'How do I check whether an EAN is valid?',
        antwort: 'Switch on “Validate complete number” and enter all 13 digits. The generator tells you whether the check digit is correct. It does not check whether the number is registered with GS1.',
      },
      {
        frage: 'What do the first digits of an EAN mean?',
        antwort: 'They are the GS1 prefix, which identifies the GS1 organisation that issued the number. It does not reliably show where the product was made.',
      },
      {
        frage: 'Which file format should I download?',
        antwort: 'SVG for print shops, because it scales without loss. PNG is fine for documents and label software.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/ean-8-barcode-generator': {
    pfad: '/en/ean-8-barcode-generator',
    kategorie: 'barcode',
    sprache: 'en',
    gegenstueck: '/ean-8-barcode-generator',
    titel: 'EAN-8 Barcode Generator – Check Digit Calculator',
    beschreibung: 'Create an EAN-8 barcode for small packages: check digit calculated automatically, validate a number. Free, no subscription, PNG or SVG download.',
    h1: 'EAN-8 Barcode Generator with Check Digit Calculator',
    einleitung: 'The EAN-8 is the short version of the EAN-13 for packages too small for the full-size code. Enter 7 digits, and the generator adds the check digit and creates the barcode.',
    schritte: [
      'Type the first 7 digits into the “Enter barcode number” field.',
      'The check digit (the 8th digit) and the calculation steps appear automatically. To check a finished number, switch on “Validate complete number”.',
      'Adjust bar width, barcode height, colors and font.',
      'Download the barcode as PNG or SVG.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What is the EAN-8 used for?',
        absaetze: [
          'The EAN-8 (GTIN-8) has only 8 digits and is therefore much narrower than the EAN-13. It is meant for small items such as chewing gum, cosmetic samples, pens or small boxes, where an EAN-13 cannot be printed in a readable size. If there is enough space on the package, the EAN-13 is the better choice.',
          'The number consists of 7 digits identifying the item and the check digit. Unlike the EAN-13, there is no split into company number and item reference: the 7 digits are allocated as a whole. This makes EAN-8 numbers scarce, so GS1 organisations generally issue them only on request, when you can show that the package is too small for an EAN-13. The rules differ by country, so ask your GS1 member organisation.',
        ],
      },
      {
        ueberschrift: 'The EAN-8 check digit',
        absaetze: [
          'The method is the same as for the EAN-13. Counting from the right, multiply the digits alternately by 3 and 1, starting with 3. Add the products and round the sum up to the next multiple of 10. The difference is the check digit.',
          'Example with 9638507: 9·3 + 6·1 + 3·3 + 8·1 + 5·3 + 0·1 + 7·3 = 86. Rounded up to 90, the check digit is 4, so the full number is 96385074. When you type a number by hand, a swapped pair of digits is caught because the sum no longer matches.',
        ],
      },
      {
        ueberschrift: 'Printing, size and limits',
        absaetze: [
          'The EAN-8 also has a minimum size. Reducing it below the lower limit in the GS1 specification leads to read errors. Test the print on the real packaging material with the scanner that will be used later. If the code does not fit even at the minimum size, that is exactly the situation in which you should ask GS1 about alternatives, such as printing the EAN-13 on a larger outer surface or on a label.',
          'Keep a clear margin on the left and right and print with strong contrast. Because the bars are few and wide, even small printing errors, such as ink spread on absorbent paper, can make the code unreadable, so prefer smooth label stock. The generator creates only the image. A number that is valid in retail has to come from your national GS1 member organisation.',
        ],
      },
    ],
    faq: [
      {
        frage: 'When should I use an EAN-8 instead of an EAN-13?',
        antwort: 'Only when the package is too small for an EAN-13. Where there is room, use the EAN-13.',
      },
      {
        frage: 'How many digits do I enter?',
        antwort: '7 digits. The generator calculates the 8th digit, the check digit.',
      },
      {
        frage: 'Where do I get an EAN-8 number?',
        antwort: 'From your national GS1 member organisation, usually on request and when space on the package is limited. The generator does not issue valid numbers.',
      },
      {
        frage: 'How do I check an EAN-8 for validity?',
        antwort: 'Switch on “Validate complete number”, enter all 8 digits, and the generator checks the check digit.',
      },
      {
        frage: 'Can I convert an EAN-8 into an EAN-13?',
        antwort: 'No. The two numbers are independent. An EAN-8 has its own number and its own check digit.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/upc-a-barcode-generator': {
    pfad: '/en/upc-a-barcode-generator',
    kategorie: 'barcode',
    sprache: 'en',
    gegenstueck: '/upc-a-barcode-generator',
    titel: 'UPC-A Barcode Generator – Check Digit Calculator',
    beschreibung: 'Create a UPC-A barcode for free: enter 11 digits, the check digit is calculated. For US and Canadian retail, no subscription, PNG or SVG download.',
    h1: 'UPC-A Barcode Generator with Check Digit Calculator',
    einleitung: 'UPC-A is the product barcode used in retail in the United States and Canada. Enter 11 digits, and the generator calculates the 12th and draws the barcode.',
    schritte: [
      'Type the first 11 digits into the “Enter barcode number” field.',
      'The generator calculates the check digit and shows the steps. Check a complete number with “Validate complete number”.',
      'Set bar width, height, colors and font.',
      'Download the barcode as PNG or SVG.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Structure of the UPC-A',
        absaetze: [
          'The UPC-A (Universal Product Code) has 12 digits. The first digit is the number system digit, followed by the manufacturer number, the item number and finally the check digit. The split between manufacturer and item part varies, together they make up 10 digits. UPC-A is the older North American format and is part of the GS1 system as GTIN-12.',
          'Outside North America UPC-A plays a smaller role, because shops there mainly use the EAN-13. Scanners worldwide read UPC-A anyway, since a UPC-A is equivalent to an EAN-13 with a leading zero. If you sell into the US or Canada, retailers may ask for a UPC-A. Ask your trading partner which format they require.',
        ],
      },
      {
        ueberschrift: 'Calculating the check digit',
        absaetze: [
          'The calculation follows the EAN method. Counting from the right, multiply the 11 digits alternately by 3 and 1, starting with 3 on the right. Round the sum up to the next multiple of 10, and the difference is the check digit.',
          'Example with 03600029145: 0·3 + 3·1 + 6·3 + 0·1 + 0·3 + 0·1 + 2·3 + 9·1 + 1·3 + 4·1 + 5·3 = 58. Rounded up to 60, the check digit is 2, so the complete number is 036000291452.',
        ],
      },
      {
        ueberschrift: 'Numbers, printing and use',
        absaetze: [
          'For the US market too, the number must be licensed by the responsible GS1 organisation: GS1 US in the United States, GS1 Canada in Canada, or the GS1 member organisation of your own country. This generator only creates the picture of the barcode. A number you pick at random may already belong to somebody else’s product.',
          'Contrast, size and clear margins matter as with the EAN-13. In the US, many large retailers and marketplaces also check that the number is registered to the seller in the GS1 company database, so use only numbers you have licensed. The UPC-A needs a quiet zone on both sides. Print dark bars on a light background and test with a scanner before you print a full run. Keep the printed digits below the bars readable, because staff may have to type them in when a scan fails.',
        ],
      },
    ],
    faq: [
      {
        frage: 'How many digits does a UPC-A have?',
        antwort: '12 digits. You enter 11, and the generator calculates the 12th, the check digit.',
      },
      {
        frage: 'Do I need a UPC-A or an EAN-13?',
        antwort: 'For goods sold in US and Canadian retail usually UPC-A, in Europe EAN-13. Ask your trading partner which one they require.',
      },
      {
        frage: 'Can a UPC-A be scanned outside the US?',
        antwort: 'As a rule, yes. A UPC-A equals an EAN-13 with a leading zero, and retail scanners process both.',
      },
      {
        frage: 'Where do I get a UPC number?',
        antwort: 'From your GS1 member organisation, for example GS1 US in the United States. The generator does not issue valid numbers.',
      },
      {
        frage: 'How do I check whether a UPC-A is correct?',
        antwort: 'Use “Validate complete number”, enter all 12 digits, and the generator verifies the check digit.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/code-128-barcode-generator': {
    pfad: '/en/code-128-barcode-generator',
    kategorie: 'barcode',
    sprache: 'en',
    gegenstueck: '/code-128-barcode-generator',
    titel: 'Code 128 Barcode Generator – Free Online',
    beschreibung: 'Create Code 128 barcodes for shipping, warehouse and inventory: text and digits, free, no subscription, runs in your browser. Download PNG or SVG.',
    h1: 'Code 128 Barcode Generator',
    einleitung: 'Code 128 is the all-rounder among barcodes: it encodes digits, letters and special characters in a small space. Type your text, and the generator draws the barcode.',
    schritte: [
      'Enter the text or number in the “Enter text” field (up to 128 characters).',
      'Set bar width, barcode height, colors and font, and decide whether the text is shown below the code.',
      'Check the preview.',
      'Download the barcode as PNG or SVG and test it with a scanner.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What is Code 128 used for?',
        absaetze: [
          'Code 128 (ISO/IEC 15417) is one of the most widely used barcodes in logistics, shipping, warehousing and inventory. It suits bin labels, tracking numbers, serial numbers, delivery notes and asset stickers. Unlike Code 39, it covers the full set of 128 ASCII characters: upper and lower case letters, digits and special characters.',
          'A second strength is density. For pure digits Code 128 encodes two digits in a single symbol, which makes the barcode much shorter than other codes.',
        ],
      },
      {
        ueberschrift: 'Character sets A, B and C',
        absaetze: [
          'Code 128 has three character sets. Set A contains upper case letters, digits and control characters. Set B contains upper and lower case letters, digits and punctuation. Set C encodes digit pairs from 00 to 99 and is ideal for long numbers, because it roughly halves the width of the barcode.',
          'The generator picks the character sets itself and switches within a code where that makes it shorter. The check character (modulo 103) and the start and stop characters are added automatically, you only enter your text. You never calculate a check character yourself.',
        ],
        liste: [
          'Set A: upper case letters, digits, control characters.',
          'Set B: upper and lower case letters, digits, punctuation.',
          'Set C: digit pairs 00–99 for compact numbers.',
        ],
      },
      {
        ueberschrift: 'Printing tips and the difference to GS1-128',
        absaetze: [
          'The longer the text, the wider the code. Keep the content as short as possible and plan enough width. Leave an empty margin of at least ten module widths on both sides. Choose a bar width your printer resolves cleanly: with whole-number multiples of the printer pixel size the edges stay sharp, while in-between values blur slightly.',
          'This generator creates standard Code 128. GS1-128, used in trade logistics for pallet labels (SSCC) and batch information with application identifiers, is a separate standard built on Code 128 with function characters. For such labels you need suitable labelling software or the requirements of your trading partner. If you only need to identify your own boxes, shelves or documents, standard Code 128 is the right choice, and numbers such as bin A-12-03 or an order ID work well.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Which characters can Code 128 represent?',
        antwort: 'All 128 ASCII characters: digits, upper and lower case letters and special characters.',
      },
      {
        frage: 'What is the difference between Code 128 and Code 39?',
        antwort: 'Code 128 is more compact and can show lower case letters. Code 39 has only 43 characters, but is very simple and widespread.',
      },
      {
        frage: 'Do I have to calculate a check digit?',
        antwort: 'No. The generator creates the check character automatically. It is encoded in the barcode and not shown as plain text.',
      },
      {
        frage: 'Is Code 128 the same as GS1-128?',
        antwort: 'No. GS1-128 is a standard based on Code 128 with application identifiers. The generator creates standard Code 128.',
      },
      {
        frage: 'Do I need a licence for Code 128?',
        antwort: 'No. For internal purposes such as warehouse, inventory and shipping you can encode any content. Numbers for retail sale (GTIN) are issued by GS1.',
      },
      {
        frage: 'How long can the text be?',
        antwort: 'The generator accepts up to 128 characters. In practice shorter content scans more reliably.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/code-39-barcode-generator': {
    pfad: '/en/code-39-barcode-generator',
    kategorie: 'barcode',
    sprache: 'en',
    gegenstueck: '/code-39-barcode-generator',
    titel: 'Code 39 Barcode Generator – Free Online',
    beschreibung: 'Create Code 39 barcodes for industry, government and ID cards: capital letters, digits and symbols. Free, no subscription, download PNG or SVG.',
    h1: 'Code 39 Barcode Generator',
    einleitung: 'Code 39 is a simple, robust barcode for letters and digits, common in industry, the automotive sector and administration. Type your text, and the generator creates the barcode.',
    schritte: [
      'Enter your text in the “Enter text” field, preferably in capital letters.',
      'Set bar width, height, colors and font.',
      'Check the preview.',
      'Download the barcode as PNG or SVG.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Character set and structure',
        absaetze: [
          'Code 39 can represent 43 characters: the digits 0 to 9, the capital letters A to Z, the space and the symbols minus, period, dollar, slash, plus and percent. Lower case letters are not part of the character set. The generator converts them to capitals. If you need to distinguish upper and lower case, use Code 128 instead.',
          'The name comes from the structure: each character consists of 9 elements (5 bars and 4 spaces), 3 of which are wide. An asterisk (*) marks the start and the end of the code. The generator adds these characters automatically, you do not enter them.',
        ],
      },
      {
        ueberschrift: 'Where Code 39 is common',
        absaetze: [
          'Code 39 dates from the 1970s and is still used in industry, automotive supply, government, libraries and ID cards. Typical uses are supplier labels, asset and serial numbers, staff badges and part marking. Many older scanners and systems read Code 39 reliably.',
          'Because every character needs a lot of room, the code is wider than Code 128. For long content Code 128 is the space-saving alternative. For short identifiers with only a few characters, Code 39 is perfectly adequate and very easy to read.',
        ],
        liste: [
          'Use capital letters, digits and the characters - . $ / + %.',
          'Keep the content short so the code does not become too wide.',
          'If required, add the optional check character (modulo 43) in your own software.',
        ],
      },
      {
        ueberschrift: 'Printing and common mistakes',
        absaetze: [
          'Choose a sufficient bar width, because wide and narrow bars must be clearly distinguishable. On label printers with low resolution, larger bar widths are safer than fine ones. Keep an empty margin of at least ten module widths, and more for very narrow bars.',
          'Typical mistakes are characters outside the 43 supported ones, for example accented letters that cannot be shown, and barcodes printed too small for the scanner. The generator only converts lower case letters. Check texts with accents or special characters with a scanner before printing. Also note that a scanner can be configured to read only certain barcode types. If a scan fails although the print is good, check that Code 39 is enabled on the device, and whether the optional check character is expected.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Which characters can Code 39 represent?',
        antwort: '43 characters: digits 0–9, capital letters A–Z, space and - . $ / + %.',
      },
      {
        frage: 'Can I use lower case letters?',
        antwort: 'Not in the standard character set. The generator converts them to capitals. For upper and lower case use Code 128.',
      },
      {
        frage: 'What are the asterisks at the start and end?',
        antwort: 'They are the start and stop characters of the code. The generator adds them automatically, you do not type them yourself.',
      },
      {
        frage: 'When should I use Code 39 and when Code 128?',
        antwort: 'Code 39 is simple and common for short identifiers and in older systems. Code 128 is more compact and covers more characters.',
      },
      {
        frage: 'Does Code 39 need a check digit?',
        antwort: 'Not necessarily. An optional check character (modulo 43) is possible, but the generator does not add it automatically.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/itf-14-barcode-generator': {
    pfad: '/en/itf-14-barcode-generator',
    kategorie: 'barcode',
    sprache: 'en',
    gegenstueck: '/itf-14-barcode-generator',
    titel: 'ITF-14 Barcode Generator – GTIN-14 for Cartons',
    beschreibung: 'Create an ITF-14 barcode (GTIN-14) for cartons and trade units: enter 13 digits, the check digit is calculated. Free, no subscription, PNG or SVG.',
    h1: 'ITF-14 Barcode Generator (GTIN-14)',
    einleitung: 'The ITF-14 marks outer cartons, multipacks and trade units with a 14-digit GTIN. Enter 13 digits, and the generator adds the check digit and creates the barcode.',
    schritte: [
      'Type the first 13 digits into the “Enter barcode number” field.',
      'The check digit and the calculation steps appear automatically. Check a finished number with “Validate complete number” and 14 digits.',
      'Set bar width, height, colors and font.',
      'Download the barcode as PNG or SVG.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Structure of a GTIN-14',
        absaetze: [
          'The ITF-14 uses the Interleaved 2 of 5 symbology and carries a GTIN-14, the number of a packaging level above the consumer unit. The 14 digits are: an indicator digit, the first 12 digits of the GTIN-13 of the item inside (without its check digit), and a new check digit at the end. The indicator digit (1 to 8) identifies the packaging level, for example a carton of 6 or a carton of 12.',
          'Example: an item with the EAN 4006381333931 is packed in a carton. With indicator digit 1 and without the old check digit, the base is 1400638133393. Its check digit is 8, so the GTIN-14 of the carton is 14006381333938.',
        ],
      },
      {
        ueberschrift: 'Check digit and validity',
        absaetze: [
          'The calculation follows the EAN method. Counting from the right, multiply the 13 digits alternately by 3 and 1, starting with 3. Round the sum up to the next multiple of 10, and the difference is the check digit. The generator shows the steps.',
          'The number has to match the packaging level: if the quantity in the carton changes, the carton needs a new GTIN-14. The underlying company prefix is issued by your national GS1 member organisation. The generator only creates the image and does not check whether the number is registered.',
        ],
      },
      {
        ueberschrift: 'Printing on corrugated board',
        absaetze: [
          'The ITF-14 was designed for printing directly on corrugated cardboard, which has a rough surface and takes ink unevenly. For that reason it uses wider bars than the EAN-13. A frame, called bearer bars, often surrounds the code to compensate for print errors at the edges. The generator does not draw a frame. If your printer requires one, it is added in the layout.',
          'Choose a large bar width, enough height and plenty of clear margin. Print on light cardboard rather than coloured areas, and test the finished carton with the recipient’s scanner. Place the code on the side of the carton where handheld scanners can reach it easily. Many warehouses and carriers also expect a label with additional data, and your trading partner may prescribe a size, a position or a bearer-bar width, so ask for their packaging guideline before you print.',
        ],
      },
    ],
    faq: [
      {
        frage: 'What does ITF-14 stand for?',
        antwort: 'Interleaved Two of Five with 14 digits. The code carries a GTIN-14 and is printed on outer cartons and trade units.',
      },
      {
        frage: 'How do I build the GTIN-14 from my EAN?',
        antwort: 'Put an indicator digit (1 to 8) in front, drop the check digit of the EAN and calculate a new check digit. The generator does the final calculation.',
      },
      {
        frage: 'How many digits do I enter?',
        antwort: '13 digits. The generator calculates the 14th, the check digit.',
      },
      {
        frage: 'Do I need a licence for this?',
        antwort: 'The GTIN-14 builds on a number issued by GS1. For trade you need the company prefix from your national GS1 member organisation.',
      },
      {
        frage: 'Why are ITF-14 barcodes so wide?',
        antwort: 'Because they are printed on rough corrugated board, where wide bars tolerate print variation better.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },
};
