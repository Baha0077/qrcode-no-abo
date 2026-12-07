import type { SeoSeite } from '../typen';

export const SEO_EN_2_2: Record<string, SeoSeite> = {
  '/en/ean-13-barcode-generator': {
    pfad: '/en/ean-13-barcode-generator',
    keywords: 'ean-13 generator, ean 13 barcode, ean-13 check digit, gtin-13 barcode',
    kategorie: 'barcode',
    sprache: 'en',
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
    keywords: 'ean-8 generator, ean 8 barcode, ean-8 check digit',
    kategorie: 'barcode',
    sprache: 'en',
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
    keywords: 'upc-a generator, upc barcode, upc-a check digit, upc-a barcode maker',
    kategorie: 'barcode',
    sprache: 'en',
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
    keywords: 'code 128 generator, code128 barcode, code 128 barcode maker, logistics barcode',
    kategorie: 'barcode',
    sprache: 'en',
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
    keywords: 'code 39 generator, code39 barcode, code 39 barcode maker, industrial barcode',
    kategorie: 'barcode',
    sprache: 'en',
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
};
