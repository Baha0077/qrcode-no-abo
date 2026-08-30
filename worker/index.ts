import { SEO_CONTENT, SUPPORTED_LANGS, type SeoContent } from './seo-translations';

interface Env {
  COUNTER: KVNamespace;
  ASSETS: Fetcher;
}

const BOT_AGENTS = [
  'googlebot', 'bingbot', 'yandexbot', 'duckduckbot', 'slurp', 'baiduspider',
  'facebookexternalhit', 'twitterbot', 'linkedinbot', 'whatsapp', 'telegrambot',
  'discordbot', 'pinterestbot', 'redditbot',
  'oai-searchbot', 'claudebot', 'perplexitybot', 'chatgpt', 'gptbot',
  'applebot', 'semrushbot', 'ahrefsbot', 'mj12bot',
];

function isBot(userAgent: string): boolean {
  const ua = userAgent.toLowerCase();
  return BOT_AGENTS.some(bot => ua.includes(bot));
}

const ROUTE_SEO: Record<string, { titleDe: string; titleEn: string; descDe: string; descEn: string; keywords: string }> = {
  '/visitenkarten-qr-code': {
    titleDe: 'Visitenkarten QR-Code Generator',
    titleEn: 'Business Card QR Code Generator',
    descDe: 'Erstelle kostenlos einen QR-Code für deine Visitenkarte im vCard-Format. Name, Telefon, E-Mail, Adresse — alles in einem Scan.',
    descEn: 'Create a free QR code for your business card in vCard format. Name, phone, email, address — all in one scan.',
    keywords: 'visitenkarte qr code, vcard qr code, business card qr code, kontakt qr code',
  },
  '/link-qr-code': {
    titleDe: 'Link/URL QR-Code Generator',
    titleEn: 'Link/URL QR Code Generator',
    descDe: 'Erstelle kostenlos einen QR-Code für jede beliebige URL oder Website. Sofort scanbar, ohne Ablaufdatum.',
    descEn: 'Create a free QR code for any URL or website. Instantly scannable, no expiration.',
    keywords: 'url qr code, link qr code, website qr code, qr code erstellen',
  },
  '/google-bewertung-qr-code': {
    titleDe: 'Google Bewertung QR-Code Generator',
    titleEn: 'Google Review QR Code Generator',
    descDe: 'Erstelle einen QR-Code für deine Google-Bewertungsseite. Kunden scannen und bewerten sofort.',
    descEn: 'Create a QR code for your Google review page. Customers scan and review instantly.',
    keywords: 'google bewertung qr code, google review qr code, rezension qr code',
  },
  '/wifi-qr-code': {
    titleDe: 'WiFi QR-Code Generator',
    titleEn: 'WiFi QR Code Generator',
    descDe: 'Erstelle einen QR-Code für dein WLAN-Netzwerk. Gäste scannen und verbinden sich sofort — kein Passwort tippen.',
    descEn: 'Create a QR code for your WiFi network. Guests scan and connect instantly — no password typing.',
    keywords: 'wifi qr code, wlan qr code, netzwerk qr code, wifi passwort qr code',
  },
  '/email-qr-code': {
    titleDe: 'E-Mail QR-Code Generator',
    titleEn: 'Email QR Code Generator',
    descDe: 'Erstelle einen QR-Code der eine vorgefertigte E-Mail öffnet. Mit Empfänger, Betreff und Nachricht.',
    descEn: 'Create a QR code that opens a pre-filled email. With recipient, subject and message.',
    keywords: 'email qr code, mailto qr code, e-mail qr code erstellen',
  },
  '/kalender-qr-code': {
    titleDe: 'Kalender QR-Code Generator (Termin)',
    titleEn: 'Calendar Event QR Code Generator',
    descDe: 'Erstelle einen QR-Code, der beim Scannen einen Termin direkt in den Handy-Kalender einträgt (iOS & Android). Mit Titel, Ort, Datum und Uhrzeit.',
    descEn: 'Create a QR code that adds an event straight to the phone calendar when scanned (iOS & Android). With title, location, date and time.',
    keywords: 'kalender qr code, termin qr code, event qr code, ical qr code, kalendereintrag qr code, calendar qr code',
  },
  '/sms-qr-code': {
    titleDe: 'SMS QR-Code Generator',
    titleEn: 'SMS QR Code Generator',
    descDe: 'Erstelle einen QR-Code der eine SMS mit vorgegebenem Text öffnet.',
    descEn: 'Create a QR code that opens an SMS with pre-filled text.',
    keywords: 'sms qr code, textnachricht qr code, sms qr code erstellen',
  },
  '/telefon-qr-code': {
    titleDe: 'Telefon QR-Code Generator',
    titleEn: 'Phone QR Code Generator',
    descDe: 'Erstelle einen QR-Code für eine Telefonnummer. Ein Scan startet den Anruf.',
    descEn: 'Create a QR code for a phone number. One scan starts the call.',
    keywords: 'telefon qr code, anruf qr code, phone qr code',
  },
  '/whatsapp-qr-code': {
    titleDe: 'WhatsApp QR-Code Generator',
    titleEn: 'WhatsApp QR Code Generator',
    descDe: 'Erstelle einen QR-Code der einen WhatsApp-Chat mit vorgefertigter Nachricht öffnet.',
    descEn: 'Create a QR code that opens a WhatsApp chat with a pre-filled message.',
    keywords: 'whatsapp qr code, wa qr code, whatsapp link qr code',
  },
  '/instagram-qr-code': {
    titleDe: 'Instagram QR-Code Generator',
    titleEn: 'Instagram QR Code Generator',
    descDe: 'Erstelle einen QR-Code für dein Instagram-Profil. Follower gewinnen mit einem Scan.',
    descEn: 'Create a QR code for your Instagram profile. Gain followers with one scan.',
    keywords: 'instagram qr code, insta qr code, instagram profil qr code',
  },
  '/tiktok-qr-code': {
    titleDe: 'TikTok QR-Code Generator',
    titleEn: 'TikTok QR Code Generator',
    descDe: 'Erstelle einen QR-Code für dein TikTok-Profil. Mehr Follower mit einem Scan.',
    descEn: 'Create a QR code for your TikTok profile. More followers with one scan.',
    keywords: 'tiktok qr code, tiktok profil qr code',
  },
  '/facebook-qr-code': {
    titleDe: 'Facebook QR-Code Generator',
    titleEn: 'Facebook QR Code Generator',
    descDe: 'Erstelle einen QR-Code für deine Facebook-Seite oder dein Profil.',
    descEn: 'Create a QR code for your Facebook page or profile.',
    keywords: 'facebook qr code, facebook seite qr code',
  },
  '/youtube-qr-code': {
    titleDe: 'YouTube QR-Code Generator',
    titleEn: 'YouTube QR Code Generator',
    descDe: 'Erstelle einen QR-Code für deinen YouTube-Kanal oder ein Video.',
    descEn: 'Create a QR code for your YouTube channel or video.',
    keywords: 'youtube qr code, youtube kanal qr code, video qr code',
  },
  '/linkedin-qr-code': {
    titleDe: 'LinkedIn QR-Code Generator',
    titleEn: 'LinkedIn QR Code Generator',
    descDe: 'Erstelle einen QR-Code für dein LinkedIn-Profil. Netzwerken leicht gemacht.',
    descEn: 'Create a QR code for your LinkedIn profile. Networking made easy.',
    keywords: 'linkedin qr code, linkedin profil qr code',
  },
  '/x-twitter-qr-code': {
    titleDe: 'X (Twitter) QR-Code Generator',
    titleEn: 'X (Twitter) QR Code Generator',
    descDe: 'Erstelle einen QR-Code für dein X/Twitter-Profil.',
    descEn: 'Create a QR code for your X/Twitter profile.',
    keywords: 'twitter qr code, x qr code, twitter profil qr code',
  },
  '/ean-13-barcode-generator': {
    titleDe: 'EAN-13 Barcode Generator mit Pr\u00fcfziffer',
    titleEn: 'EAN-13 Barcode Generator with Check Digit',
    descDe: 'Kostenloser EAN-13 Barcode Generator. Pr\u00fcfziffer automatisch berechnen, validieren und Schritt-f\u00fcr-Schritt erkl\u00e4rt. Als PNG oder SVG.',
    descEn: 'Free EAN-13 barcode generator. Auto-calculate check digit, validate, and step-by-step explanation. Download as PNG or SVG.',
    keywords: 'ean-13 generator, ean 13 barcode erstellen, ean pr\u00fcfziffer berechnen, ean-13 check digit',
  },
  '/ean-8-barcode-generator': {
    titleDe: 'EAN-8 Barcode Generator mit Pr\u00fcfziffer',
    titleEn: 'EAN-8 Barcode Generator with Check Digit',
    descDe: 'Kostenloser EAN-8 Barcode Generator f\u00fcr kleine Verpackungen. Mit Pr\u00fcfziffer-Berechnung und Erkl\u00e4rung.',
    descEn: 'Free EAN-8 barcode generator for small packages. With check digit calculation and explanation.',
    keywords: 'ean-8 generator, ean 8 barcode, ean-8 pr\u00fcfziffer, ean-8 check digit',
  },
  '/upc-a-barcode-generator': {
    titleDe: 'UPC-A Barcode Generator mit Pr\u00fcfziffer',
    titleEn: 'UPC-A Barcode Generator with Check Digit',
    descDe: 'Kostenloser UPC-A Barcode Generator. US-amerikanischer Produktbarcode mit automatischer Pr\u00fcfziffer.',
    descEn: 'Free UPC-A barcode generator. US product barcode with automatic check digit.',
    keywords: 'upc-a generator, upc barcode erstellen, upc-a check digit, upc pr\u00fcfziffer',
  },
  '/code-128-barcode-generator': {
    titleDe: 'Code 128 Barcode Generator',
    titleEn: 'Code 128 Barcode Generator',
    descDe: 'Kostenloser Code 128 Barcode Generator. F\u00fcr Logistik, Versand und Inventar. Alphanumerische Barcodes.',
    descEn: 'Free Code 128 barcode generator. For logistics, shipping and inventory. Alphanumeric barcodes.',
    keywords: 'code 128 generator, code128 barcode, code 128 erstellen, logistik barcode',
  },
  '/code-39-barcode-generator': {
    titleDe: 'Code 39 Barcode Generator',
    titleEn: 'Code 39 Barcode Generator',
    descDe: 'Kostenloser Code 39 Barcode Generator. Alphanumerischer Barcode f\u00fcr Industrie und Beh\u00f6rden.',
    descEn: 'Free Code 39 barcode generator. Alphanumeric barcode for industry and government.',
    keywords: 'code 39 generator, code39 barcode, code 39 erstellen, industrie barcode',
  },
  '/itf-14-barcode-generator': {
    titleDe: 'ITF-14 Barcode Generator mit Pr\u00fcfziffer',
    titleEn: 'ITF-14 Barcode Generator with Check Digit',
    descDe: 'Kostenloser ITF-14 Barcode Generator. F\u00fcr Versandkartons und Handelseinheiten mit Pr\u00fcfziffer.',
    descEn: 'Free ITF-14 barcode generator. For shipping cartons and trade units with check digit.',
    keywords: 'itf-14 generator, itf14 barcode, itf-14 erstellen, versandkarton barcode',
  },
};

// Reihenfolge muss zu src/App.tsx ROUTE_MAP passen (15 QR-Routen + 6 Barcode-Routen)
const QR_ROUTES = [
  '/visitenkarten-qr-code', '/link-qr-code', '/google-bewertung-qr-code', '/wifi-qr-code',
  '/email-qr-code', '/kalender-qr-code', '/sms-qr-code', '/telefon-qr-code',
  '/whatsapp-qr-code', '/instagram-qr-code', '/tiktok-qr-code', '/facebook-qr-code',
  '/youtube-qr-code', '/linkedin-qr-code', '/x-twitter-qr-code',
];
const BARCODE_ROUTES = [
  '/ean-13-barcode-generator', '/ean-8-barcode-generator', '/upc-a-barcode-generator',
  '/code-128-barcode-generator', '/code-39-barcode-generator', '/itf-14-barcode-generator',
];

// Echte <a href>-Links zwischen allen Bot-gerenderten Seiten, damit Crawler die
// Unterseiten ueber Linkstruktur finden (nicht nur ueber die Sitemap).
function getNavLinksHtml(excludePath: string, lang: string): string {
  const isEn = lang === 'en';
  const linkFor = (path: string) => {
    const seo = ROUTE_SEO[path];
    if (!seo) return '';
    const label = isEn ? seo.titleEn : seo.titleDe;
    return `<li><a href="${escapeHtml(path)}">${escapeHtml(label)}</a></li>`;
  };
  const qrLinks = QR_ROUTES.filter(p => p !== excludePath).map(linkFor).join('\n      ');
  const barcodeLinks = BARCODE_ROUTES.filter(p => p !== excludePath).map(linkFor).join('\n      ');
  const qrHeading = isEn ? 'All QR Code Types' : 'Alle QR-Code-Typen';
  const barcodeHeading = isEn ? 'All Barcode Types' : 'Alle Barcode-Typen';

  return `    <h2>${qrHeading}</h2>
    <ul class="linklist">
      ${qrLinks}
    </ul>

    <h2>${barcodeHeading}</h2>
    <ul class="linklist">
      ${barcodeLinks}
    </ul>`;
}

function detectLanguage(request: Request): string {
  const acceptLang = request.headers.get('accept-language') || '';
  const supported = SUPPORTED_LANGS as readonly string[];
  const langs = acceptLang.split(',').map(l => l.split(';')[0].trim().split('-')[0].toLowerCase());
  for (const lang of langs) {
    if (supported.includes(lang)) return lang;
  }
  return 'de';
}

function getHreflangTags(path: string = '/'): string {
  const suffix = path === '/' ? '/' : path;
  return SUPPORTED_LANGS
    .map(l => `<link rel="alternate" hreflang="${l}" href="https://qrcode-no-abo.de${suffix}" />`)
    .join('\n  ') + `\n  <link rel="alternate" hreflang="x-default" href="https://qrcode-no-abo.de${suffix}" />`;
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function getPrerenderedHTML(lang: string): string {
  const content = SEO_CONTENT[lang] || SEO_CONTENT['de'];
  const hreflangTags = getHreflangTags();

  const featuresHtml = content.features.map(f =>
    `    <section>\n      <h3>${escapeHtml(f.title)}</h3>\n      <p>${escapeHtml(f.description)}</p>\n    </section>`
  ).join('\n\n');

  const faqsHtml = content.faqs.map(f =>
    `    <h3>${escapeHtml(f.q)}</h3>\n    <p>${escapeHtml(f.a)}</p>`
  ).join('\n\n');

  const faqJsonLd = content.faqs.map(f =>
    `{"@type": "Question", "name": ${JSON.stringify(f.q)}, "acceptedAnswer": {"@type": "Answer", "text": ${JSON.stringify(f.a)}}}`
  ).join(',\n          ');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${escapeHtml(content.metaDescription)}">
  <meta name="keywords" content="QR-Code Generator, kostenlos, ohne Abo, Visitenkarte, vCard, WiFi QR-Code, Link QR-Code, QR Code erstellen, gratis">
  <meta property="og:title" content="${escapeHtml(content.h1)}">
  <meta property="og:description" content="${escapeHtml(content.metaDescription)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://qrcode-no-abo.de">
  <meta property="og:image" content="https://qrcode-no-abo.de/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(content.h1)}">
  <meta name="twitter:description" content="${escapeHtml(content.metaDescription)}">
  <meta name="twitter:image" content="https://qrcode-no-abo.de/og-image.png">
  <link rel="canonical" href="https://qrcode-no-abo.de/">
  ${hreflangTags}
  <title>${escapeHtml(content.title)}</title>

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "QR-Code Generator",
        "url": "https://qrcode-no-abo.de",
        "description": "Kostenloser QR-Code Generator ohne Abo. 15 QR-Code Typen, 8 Rahmen-Templates.",
        "applicationCategory": "UtilityApplication",
        "operatingSystem": "Any",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          ${faqJsonLd}
        ]
      }
    ]
  }
  </script>

  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;line-height:1.6;color:#1a1a2e;background:#f8f9fa}
    header{background:linear-gradient(135deg,#1a1a2e 0%,#16213e 100%);color:#fff;text-align:center;padding:3rem 1rem}
    header h1{font-size:2rem;margin-bottom:.5rem}
    header p{opacity:.85;max-width:600px;margin:.25rem auto}
    main{max-width:900px;margin:2rem auto;padding:0 1rem}
    main h2{font-size:1.5rem;margin:2rem 0 1rem;color:#1a1a2e}
    main h3{font-size:1.1rem;margin:1rem 0 .25rem;color:#16213e}
    section{margin-bottom:1rem;padding:1rem;background:#fff;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,.08)}
    section p{color:#444}
    ul{list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:1rem 0}
    ul li{background:#e8f0fe;padding:.4rem .8rem;border-radius:20px;font-size:.9rem;color:#1a1a2e}
    ul.linklist li{background:none;padding:0;border-radius:0}
    ul.linklist a{color:#1a1a2e;text-decoration:underline;font-size:.9rem}
    footer{background:#1a1a2e;color:#ccc;text-align:center;padding:2rem 1rem;margin-top:3rem;font-size:.85rem}
    footer p{margin:.25rem 0}
    footer a{color:#7ec8e3;text-decoration:none}
    footer nav{margin:.5rem 0}
    footer nav a{margin:0 .5rem}
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(content.h1)}</h1>
    <p>${escapeHtml(content.subtitle)}</p>
    <p>${escapeHtml(content.headerDesc)}</p>
  </header>

  <main>
    <h2>${escapeHtml(content.sectionTitle)}</h2>
    <p>${escapeHtml(content.sectionSubtitle)}</p>

${featuresHtml}

    <h3>Features</h3>
    <ul>
      <li>15 QR-Code Typen</li>
      <li>8 Rahmen-Templates</li>
      <li>PNG, SVG, EPS, JPEG Export</li>
      <li>100% im Browser</li>
      <li>Kein Tracking</li>
      <li>Open Source</li>
      <li>Logo in QR-Code einbetten</li>
      <li>Farbw\u00e4hler mit 7 Paletten</li>
      <li>25 Sprachen</li>
      <li>Visitenkarten als JSON speichern/laden</li>
      <li>VCF Export f\u00fcr Outlook</li>
      <li>Google Bewertung QR-Codes f\u00fcr Restaurants und Gesch\u00e4fte</li>
    </ul>

${getNavLinksHtml('/', lang)}
  </main>

  <section style="max-width:900px;margin:0 auto 2rem;padding:0 1rem">
    <h2>${escapeHtml(content.faqTitle)}</h2>

${faqsHtml}
  </section>

  <footer>
    <p>qrcode-no-abo.de - Kostenloser QR-Code Generator</p>
    <p>${escapeHtml(content.footerText)}</p>
    <p><a href="https://github.com/Baha0077/qrcode-no-abo">Open Source auf GitHub</a></p>
    <nav>
      <a href="#impressum">Impressum</a>
      <a href="#datenschutz">Datenschutz</a>
    </nav>
    <p>\u00a9 2026 Bahadir Erg\u00fcll\u00fc - Voisweg 5c, 40878 Ratingen</p>
  </footer>
</body>
</html>`;
}

function getRoutePrerenderedHTML(path: string, lang: string): string {
  const routeSeo = ROUTE_SEO[path];
  if (!routeSeo) return '';

  const isEn = lang === 'en';
  const title = isEn ? routeSeo.titleEn : routeSeo.titleDe;
  const desc = isEn ? routeSeo.descEn : routeSeo.descDe;
  const fullTitle = `${title} \u2014 Kostenlos | qrcode-no-abo.de`;
  const hreflangTags = getHreflangTags(path);
  const canonicalUrl = `https://qrcode-no-abo.de${path}`;
  const homeLabel = isEn ? 'Home' : 'Startseite';
  const faqTitle = isEn ? 'Frequently Asked Questions' : 'Häufige Fragen';
  const isBarcodeRoute = BARCODE_ROUTES.includes(path);
  const codeWordEn = isBarcodeRoute ? 'barcode' : 'QR code';
  const codeWordDe = isBarcodeRoute ? 'Barcode' : 'QR-Code';
  const routeFaqs = isEn
    ? [
        { q: `Is the ${title} really free?`, a: 'Yes. qrcode-no-abo.de is a free open-source project with no subscription, no registration and no hidden costs — the code is generated directly in your browser.' },
        { q: `Does the ${codeWordEn} expire?`, a: `No. Unlike paid 'dynamic' ${codeWordEn} services, codes created here don't expire, because they aren't redirected through a third-party server — they keep working as long as the target (link, number, text) stays valid.` },
      ]
    : [
        { q: `Ist der ${title} wirklich kostenlos?`, a: 'Ja. qrcode-no-abo.de ist ein kostenloses Open-Source-Projekt ohne Abo, ohne Registrierung und ohne versteckte Kosten — der Code wird direkt im Browser erzeugt.' },
        { q: `Läuft der ${codeWordDe} irgendwann ab?`, a: `Nein. Anders als bei kostenpflichtigen „dynamischen“ ${codeWordDe}-Diensten laufen hier erzeugte Codes nicht ab, weil sie nicht über einen fremden Server umgeleitet werden — sie funktionieren, solange das Ziel (Link, Nummer, Text) gültig ist.` },
      ];
  const routeFaqsHtml = routeFaqs.map(f => `    <h3>${escapeHtml(f.q)}</h3>\n    <p>${escapeHtml(f.a)}</p>`).join('\n\n');
  const routeFaqJsonLd = routeFaqs.map(f =>
    `{"@type": "Question", "name": ${JSON.stringify(f.q)}, "acceptedAnswer": {"@type": "Answer", "text": ${JSON.stringify(f.a)}}}`
  ).join(',\n          ');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${escapeHtml(desc)}">
  <meta name="keywords" content="${escapeHtml(routeSeo.keywords)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(desc)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="https://qrcode-no-abo.de/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(desc)}">
  <meta name="twitter:image" content="https://qrcode-no-abo.de/og-image.png">
  <link rel="canonical" href="${canonicalUrl}">
  ${hreflangTags}
  <title>${escapeHtml(fullTitle)}</title>

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "${escapeHtml(title)}",
        "url": "${canonicalUrl}",
        "description": "${escapeHtml(desc)}",
        "applicationCategory": "UtilityApplication",
        "operatingSystem": "Any",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "${homeLabel}",
            "item": "https://qrcode-no-abo.de/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "${escapeHtml(title)}",
            "item": "${canonicalUrl}"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          ${routeFaqJsonLd}
        ]
      }
    ]
  }
  </script>

  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;line-height:1.6;color:#1a1a2e;background:#f8f9fa}
    header{background:linear-gradient(135deg,#1a1a2e 0%,#16213e 100%);color:#fff;text-align:center;padding:3rem 1rem}
    header h1{font-size:2rem;margin-bottom:.5rem}
    header p{opacity:.85;max-width:600px;margin:.25rem auto}
    main{max-width:900px;margin:2rem auto;padding:0 1rem}
    main h2{font-size:1.5rem;margin:2rem 0 1rem;color:#1a1a2e}
    main h3{font-size:1.1rem;margin:1rem 0 .25rem;color:#16213e}
    main p{color:#444}
    ul.linklist{list-style:none;display:flex;flex-wrap:wrap;gap:.5rem 1rem;padding:.5rem 0}
    ul.linklist a{color:#1a1a2e;text-decoration:underline;font-size:.9rem}
    nav.breadcrumb{max-width:900px;margin:1rem auto 0;padding:0 1rem;font-size:.9rem}
    nav.breadcrumb a{color:#7ec8e3;text-decoration:none}
    nav.breadcrumb span{color:#666}
    footer{background:#1a1a2e;color:#ccc;text-align:center;padding:2rem 1rem;margin-top:3rem;font-size:.85rem}
    footer p{margin:.25rem 0}
    footer a{color:#7ec8e3;text-decoration:none}
    footer nav{margin:.5rem 0}
    footer nav a{margin:0 .5rem}
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(title)}</h1>
    <p>${escapeHtml(desc)}</p>
  </header>

  <nav class="breadcrumb">
    <a href="/">qrcode-no-abo.de</a> <span>\u203A</span> <span>${escapeHtml(title)}</span>
  </nav>

  <main>
    <h2>${escapeHtml(title)}</h2>
    <p>${escapeHtml(desc)}</p>

    <h2>${faqTitle}</h2>
${routeFaqsHtml}

${getNavLinksHtml(path, lang)}
  </main>

  <footer>
    <p>qrcode-no-abo.de - Kostenloser QR-Code Generator</p>
    <p><a href="https://github.com/Baha0077/qrcode-no-abo">Open Source auf GitHub</a></p>
    <nav>
      <a href="#impressum">Impressum</a>
      <a href="#datenschutz">Datenschutz</a>
    </nav>
    <p>\u00a9 2026 Bahadir Erg\u00fcll\u00fc - Voisweg 5c, 40878 Ratingen</p>
  </footer>
</body>
</html>`;
}

const SECURITY_HEADERS: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "frame-ancestors 'none'",
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

// Response kann immutable sein (ASSETS/HTMLRewriter) → Kopie erzeugen
function withSecurityHeaders(response: Response): Response {
  const res = new Response(response.body, response);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) res.headers.set(k, v);
  // HTML nie edge-cachen: Deploys sofort sichtbar, kein Cache-Purge noetig.
  // Assets sind content-gehasht (/assets/index-*.js) und bleiben lange cachebar.
  if ((res.headers.get('Content-Type') || '').includes('text/html')) {
    res.headers.set('Cache-Control', 'no-store');
  }
  return res;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    return withSecurityHeaders(await handleRequest(request, env));
  },
};

// Whitelist fuer den Per-Typ-Zaehler — muss TabType in src/App.tsx entsprechen
const VALID_QR_TYPES = new Set([
  'visitenkarte', 'link', 'google-review', 'wifi', 'email', 'kalender',
  'sms', 'telefon', 'whatsapp', 'instagram', 'tiktok', 'facebook',
  'youtube', 'linkedin', 'twitter',
  'ean13', 'ean8', 'upca', 'code128', 'code39', 'itf14',
]);

async function handleRequest(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

    // API endpoints first (before bot check)

    // Stats API: GET /api/stats - Downloads, Besucher, je-Typ + "Erzeugt"-Metrik
    if (url.pathname === '/api/stats' && request.method === 'GET') {
      const typeList = [...VALID_QR_TYPES];
      const [qrCount, visitors, genTotal, ...counts] = await Promise.all([
        env.COUNTER.get('total'),
        env.COUNTER.get('visitors'),
        env.COUNTER.get('gen:total'),
        ...typeList.map(t => env.COUNTER.get(`type:${t}`)),
        ...typeList.map(t => env.COUNTER.get(`gen:${t}`)),
      ]);
      const types: Record<string, number> = {};
      const generated: Record<string, number> = { total: parseInt(genTotal || '0', 10) };
      typeList.forEach((t, i) => {
        const n = parseInt(counts[i] || '0', 10);
        if (n > 0) types[t] = n;
        const g = parseInt(counts[typeList.length + i] || '0', 10);
        if (g > 0) generated[t] = g;
      });
      return new Response(JSON.stringify({
        qrCodes: parseInt(qrCount || '0', 10),
        visitors: parseInt(visitors || '0', 10),
        types,
        generated,
      }), { headers });
    }

    // Counter API: GET /api/counter - get QR count
    if (url.pathname === '/api/counter' && request.method === 'GET') {
      const count = await env.COUNTER.get('total') || '0';
      return new Response(JSON.stringify({ count: parseInt(count, 10) }), { headers });
    }

    // Abuse protection for counter increment endpoints
    // Applied to POST /api/counter and POST /api/visitor
    const isIncrementEndpoint =
      (url.pathname === '/api/counter' || url.pathname === '/api/visitor') &&
      request.method === 'POST';

    // Body einmal lesen (Stream!) — vor dem Rate-Limit, damit 'generated'
    // ein eigenes Kontingent bekommt; alte Clients ohne Body -> {}
    let counterBody: { type?: string; event?: string } = {};
    if (url.pathname === '/api/counter' && request.method === 'POST') {
      try { counterBody = await request.json(); } catch { /* kein/ungueltiger Body */ }
      if (counterBody === null || typeof counterBody !== 'object') counterBody = {};
    }

    if (isIncrementEndpoint) {
      // 1) Bot filter: swallow silently (return 200 OK, no increment)
      const counterUA = request.headers.get('user-agent') || '';
      if (isBot(counterUA)) {
        return new Response(JSON.stringify({ count: 0, skipped: 'bot' }), { headers });
      }

      // 2) Referer check: only allow requests originating from qrcode-no-abo.de
      const referer = request.headers.get('referer') || '';
      if (!referer.includes('qrcode-no-abo.de')) {
        return new Response(
          JSON.stringify({ error: 'forbidden', reason: 'invalid_referer' }),
          { status: 403, headers }
        );
      }

      // 3) IP-based rate limit via KV (100/day per IP, per endpoint).
      // COUNTER KV is already set up, so reuse it with a dedicated key prefix.
      try {
        const clientIp =
          request.headers.get('cf-connecting-ip') ||
          request.headers.get('x-forwarded-for') ||
          'unknown';
        // Hash IP so we do not store raw addresses in KV
        const date = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
        // 'generated' bekommt ein eigenes 100er-Tageskontingent, damit
        // Formular-Durchklicker hinter Shared-IPs die Download-Zaehlung
        // nicht verdraengen (Spec B1)
        const eventSuffix = counterBody.event === 'generated' ? ':gen' : '';
        const hashInput = `${clientIp}|${date}|${url.pathname}${eventSuffix}`;
        const hashBuf = await crypto.subtle.digest(
          'SHA-256',
          new TextEncoder().encode(hashInput)
        );
        const hashHex = Array.from(new Uint8Array(hashBuf))
          .map(b => b.toString(16).padStart(2, '0'))
          .join('')
          .slice(0, 32);
        const rlKey = `rl:${hashHex}`;
        const currentCountStr = await env.COUNTER.get(rlKey);
        const currentCount = parseInt(currentCountStr || '0', 10);
        if (currentCount >= 100) {
          return new Response(
            JSON.stringify({ error: 'rate_limited', reason: 'daily_limit' }),
            { status: 429, headers }
          );
        }
        // Fire-and-forget increment with 1-day TTL
        await env.COUNTER.put(rlKey, String(currentCount + 1), {
          expirationTtl: 86400,
        });
      } catch {
        // If KV is unavailable for rate-limit tracking, fall through
        // to still honour the Referer + bot checks already performed above.
      }
    }

    // Counter API: POST /api/counter - {type?, event?: 'generated'}
    // 'generated' = anonyme "Erzeugt"-Metrik (gen:*), sonst Download-Zaehlung (total/type:*)
    if (url.pathname === '/api/counter' && request.method === 'POST') {
      const type = counterBody.type || '';
      const validType = VALID_QR_TYPES.has(type);
      if (counterBody.event === 'generated') {
        const genTotal = parseInt(await env.COUNTER.get('gen:total') || '0', 10);
        await env.COUNTER.put('gen:total', String(genTotal + 1));
        if (validType) {
          const n = parseInt(await env.COUNTER.get(`gen:${type}`) || '0', 10);
          await env.COUNTER.put(`gen:${type}`, String(n + 1));
        }
        return new Response(JSON.stringify({ ok: true }), { headers });
      }
      const current = parseInt(await env.COUNTER.get('total') || '0', 10);
      const next = current + 1;
      await env.COUNTER.put('total', String(next));
      if (validType) {
        const typeKey = `type:${type}`;
        const typeCount = parseInt(await env.COUNTER.get(typeKey) || '0', 10);
        await env.COUNTER.put(typeKey, String(typeCount + 1));
      }
      return new Response(JSON.stringify({ count: next }), { headers });
    }

    // Visitor API: POST /api/visitor - increment visitor count (called once per session)
    if (url.pathname === '/api/visitor' && request.method === 'POST') {
      const current = parseInt(await env.COUNTER.get('visitors') || '0', 10);
      const next = current + 1;
      await env.COUNTER.put('visitors', String(next));
      return new Response(JSON.stringify({ count: next }), { headers });
    }

    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
    }

    // Bot detection - serve pre-rendered HTML for root and route paths
    const userAgent = request.headers.get('user-agent') || '';
    if (isBot(userAgent)) {
      const path = url.pathname;
      if (path === '/') {
        const lang = detectLanguage(request);
        return new Response(getPrerenderedHTML(lang), {
          headers: {
            'Content-Type': 'text/html;charset=UTF-8',
            'Cache-Control': 'public, max-age=3600',
            'Vary': 'Accept-Language',
          },
        });
      }
      if (ROUTE_SEO[path]) {
        const lang = detectLanguage(request);
        return new Response(getRoutePrerenderedHTML(path, lang), {
          headers: {
            'Content-Type': 'text/html;charset=UTF-8',
            'Cache-Control': 'public, max-age=3600',
            'Vary': 'Accept-Language',
          },
        });
      }
    }

    // Normal users - serve React SPA via static assets
    // Inject hreflang tags into root and route pages for SEO
    if (url.pathname === '/' || ROUTE_SEO[url.pathname]) {
      const currentPath = url.pathname === '/' ? '/' : url.pathname;
      const suffix = currentPath === '/' ? '/' : currentPath;
      const response = await env.ASSETS.fetch(request);
      const hreflangHtml = SUPPORTED_LANGS
        .map(l => `<link rel="alternate" hreflang="${l}" href="https://qrcode-no-abo.de${suffix}" />`)
        .join('') + `<link rel="alternate" hreflang="x-default" href="https://qrcode-no-abo.de${suffix}" />`;

      return new HTMLRewriter()
        .on('head', {
          element(element) {
            element.append(hreflangHtml, { html: true });
          }
        })
        .transform(response);
    }

    return env.ASSETS.fetch(request);
}
