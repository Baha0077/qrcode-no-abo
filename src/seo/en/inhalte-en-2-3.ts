import type { SeoSeite } from '../typen';

export const SEO_EN_2_3: Record<string, SeoSeite> = {
  '/en/itf-14-barcode-generator': {
    pfad: '/en/itf-14-barcode-generator',
    keywords: 'itf-14 generator, itf14 barcode, gtin-14 barcode, shipping carton barcode',
    kategorie: 'barcode',
    sprache: 'en',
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
