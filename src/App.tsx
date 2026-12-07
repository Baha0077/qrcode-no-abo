import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import JsBarcode from 'jsbarcode';
// OCR-B (Matthew Skala 2011, nach Norbert Schwarz 1986; aus bwip-js)
import ocrbFontFileUrl from './fonts/OCRB7.ttf';
import {
  QrCode, Download, Copy, User, Mail, Phone, Building, MapPin,
  Globe, Linkedin, FileText, Link, Upload, X, Shield, Smartphone,
  CheckCircle2, Zap, Lock, FileDown, FileUp, Wifi, MessageSquare,
  ChevronDown, ArrowLeft, Coffee, AlertTriangle,
  Search, Info, Calendar
} from 'lucide-react';
import { buildCalendarEvent } from './ical';
import { useTranslations } from './useTranslations';
import { useStandort, StandortFormular } from './components/StandortGenerator';
import { useGirocode, GirocodeFormular } from './components/GirocodeGenerator';
import SeoInhalt from './components/SeoInhalt';
import LadeFehlerHinweis from './components/LadeFehlerHinweis';
import { baueFeatureCards } from './featureCards';
import { BARCODE_CONFIG, BARCODE_TABS, ROUTE_MAP, TAB_TO_ROUTE, TabType } from './tabs';
import { calculateEANCheckDigit, calculateUPCCheckDigit, getCheckDigitSteps, validateBarcode } from './barcodeHelfer';
import { BarcodeIcon, FacebookIcon, GoogleIcon, InstagramIcon, LinkedInIcon, TikTokIcon, XIcon, YouTubeIcon } from './components/MarkenIcons';
import { FrameSelector, QRWithFrame } from './components/QrRahmen';
import { handleDownloadFramePNG, handleDownloadFrameSVG } from './downloadRahmen';
import { ColorPicker } from './components/Farbwahl';
import { Toast } from './components/Toast';
import { handleDownloadFrameJPEG, handleDownloadJPEG, handleDownloadPNG, handleDownloadSVG } from './download';
import { handleDownloadEPS } from './downloadEps';
import { BusinessCardData, generateCompactVCard, generateOutlookVCard, generateVCard } from './vcard';
import { FeatureCarousel } from './components/FeatureCarousel';
import { LanguageSelector } from './components/LanguageSelector';
import { useSprachwahl } from './useSprachwahl';
import { dePfadVon } from './seo/sprachpfade';
import { useSeoSeite } from './useSeoSeite';

// ─── Types ───────────────────────────────────────────────────────────────────



// ─── Constants ───────────────────────────────────────────────────────────────


const EMPTY_FORM: BusinessCardData = {
  vorname: '', nachname: '', position: '', firma: '',
  email: '', telefon: '', mobil: '', website: '',
  adresse: '', plz: '', ort: '', linkedin: '', notizen: ''
};


// ─── Platform Logos (SVG data URLs for QR code center embedding) ─────────

const SOCIAL_TABS = ['instagram', 'tiktok', 'facebook', 'youtube', 'linkedin', 'twitter', 'whatsapp', 'google-review', 'telefon', 'email', 'sms', 'wifi', 'link'] as const;

const PLATFORM_LOGOS: Record<string, string> = {
  instagram: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="url(#ig)"/><rect x="12" y="12" width="24" height="24" rx="6" stroke="white" stroke-width="2.5" fill="none"/><circle cx="24" cy="24" r="6" stroke="white" stroke-width="2.5" fill="none"/><circle cx="31" cy="17" r="2" fill="white"/><defs><linearGradient id="ig" x1="0" y1="48" x2="48" y2="0"><stop stop-color="#FFC107"/><stop offset=".5" stop-color="#F44336"/><stop offset="1" stop-color="#9C27B0"/></linearGradient></defs></svg>')}`,
  tiktok: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#000"/><path d="M33 14a7 7 0 01-5-2v14a8 8 0 11-6-7.7v4.2a4 4 0 103 3.8V10h4a7 7 0 005 4z" fill="white"/></svg>')}`,
  facebook: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#1877F2"/><path d="M29 25l.7-5H25v-3.5c0-1.4.7-2.5 2.6-2.5H30v-4.2s-1.7-.3-3.4-.3c-3.5 0-5.6 2.1-5.6 5.8V20h-4v5h4v12h5V25z" fill="white"/></svg>')}`,
  youtube: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#FF0000"/><path d="M20 16v16l12-8z" fill="white"/></svg>')}`,
  linkedin: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#0A66C2"/><path d="M16 20h4v14h-4zM18 14a2.5 2.5 0 110 5 2.5 2.5 0 010-5M24 20h4v2c.8-1.2 2.4-2.5 4.5-2.5 4 0 5.5 2.5 5.5 6.5V34h-4v-7c0-2-.5-3.5-2.5-3.5S28 25 28 27v7h-4z" fill="white"/></svg>')}`,
  twitter: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#000"/><path d="M28 15h4l-7 8 8 12h-6l-5-7-6 7h-4l8-9-8-11h6l4.5 6.5z" fill="white"/></svg>')}`,
  whatsapp: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#25D366"/><path d="M24 10c-7.7 0-14 6.3-14 14 0 2.5.7 4.8 1.8 6.8L10 38l7.5-1.7c2 1 4.2 1.7 6.5 1.7 7.7 0 14-6.3 14-14s-6.3-14-14-14zm0 25c-2 0-4-.6-5.7-1.5l-4 1 1-3.8C14.4 29 13.7 27 13.7 24c0-5.7 4.6-10.3 10.3-10.3S34.3 18.3 34.3 24 29.7 35 24 35z" fill="white"/></svg>')}`,
  'google-review': `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 56"><rect width="48" height="56" rx="6" fill="white"/><g transform="translate(4,2)"><path d="M36.6 16.4H20v6h9.5c-.9 3.5-4 6.1-9.5 6.1-5.8 0-10.5-4.7-10.5-10.5S14.2 7.5 20 7.5c2.6 0 5 1 6.8 2.5l4.3-4.3C28 3.2 24.2 1.5 20 1.5 10.3 1.5 2.5 9.3 2.5 19S10.3 36.5 20 36.5 37.5 28.7 37.5 19c0-1-.1-1.8-.3-2.6z" fill="#4285F4"/><path d="M4.8 11.2L10.6 15.5C12.3 11.8 15.8 9.2 20 9.2c2.6 0 5 1 6.8 2.5l4.3-4.3C28 3.2 24.2 1.5 20 1.5 13 1.5 7 5.5 4.8 11.2z" fill="#EA4335"/><path d="M20 36.5c4 0 7.7-1.4 10.5-3.8l-4.9-4c-1.5 1.1-3.4 1.8-5.6 1.8-5.4 0-8.5-3.1-9.5-6.1L4.8 26.8C7 32.5 13 36.5 20 36.5z" fill="#34A853"/><path d="M4.8 26.8c-.5-1.4-.8-2.9-.8-4.5 0-1.6.3-3.1.8-4.5L4.8 11.2C3.5 13.8 2.5 16.8 2.5 19s1 5.2 2.3 7.8z" fill="#FBBC05"/></g><g transform="translate(2,40)"><polygon points="5,0 6.5,4.5 11,4.5 7.5,7.5 8.5,12 5,9 1.5,12 2.5,7.5 -1,4.5 3.5,4.5" fill="#FBBC05"/><polygon points="14,0 15.5,4.5 20,4.5 16.5,7.5 17.5,12 14,9 10.5,12 11.5,7.5 8,4.5 12.5,4.5" fill="#FBBC05"/><polygon points="23,0 24.5,4.5 29,4.5 25.5,7.5 26.5,12 23,9 19.5,12 20.5,7.5 17,4.5 21.5,4.5" fill="#FBBC05"/><polygon points="32,0 33.5,4.5 38,4.5 34.5,7.5 35.5,12 32,9 28.5,12 29.5,7.5 26,4.5 30.5,4.5" fill="#FBBC05"/><polygon points="41,0 42.5,4.5 47,4.5 43.5,7.5 44.5,12 41,9 37.5,12 38.5,7.5 35,4.5 39.5,4.5" fill="#FBBC05"/></g></svg>')}`,
  telefon: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#16a34a"/><path d="M17 12c-.6 0-1.2.3-1.6.7l-2.8 2.8c-.8.8-1 2-.5 3 2.2 4.5 5.3 8.5 9.2 11.5 3.2 2.5 6.8 4.3 10.4 5.3 1 .3 2.2 0 3-.8l2.8-2.8c.9-.9.9-2.3 0-3.2l-4-4c-.9-.9-2.3-.9-3.2 0l-1.3 1.3c-.3.3-.7.3-1 .1-2-1.2-3.8-2.8-5.2-4.6-1-1.3-1.8-2.7-2.4-4.2-.1-.3 0-.7.2-1l1.3-1.3c.9-.9.9-2.3 0-3.2l-4-4c-.4-.4-1-.7-1.6-.7z" fill="white"/></svg>')}`,
  email: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#dc2626"/><path d="M12 16l12 8 12-8v16H12z" fill="none" stroke="white" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 16l12 8 12-8" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>')}`,
  sms: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#7c3aed"/><rect x="10" y="12" width="28" height="20" rx="4" fill="none" stroke="white" stroke-width="2.5"/><path d="M18 36l4-4" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"/><circle cx="19" cy="22" r="2" fill="white"/><circle cx="24" cy="22" r="2" fill="white"/><circle cx="29" cy="22" r="2" fill="white"/></svg>')}`,
  wifi: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#0284c7"/><path d="M10 20c7.7-6 20.3-6 28 0" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"/><path d="M15 25c5.1-4 12.9-4 18 0" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"/><path d="M20 30c2.6-2 5.4-2 8 0" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"/><circle cx="24" cy="35" r="2" fill="white"/></svg>')}`,
  link: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#2563eb"/><circle cx="24" cy="24" r="12" fill="none" stroke="white" stroke-width="2.5"/><path d="M12 24h24M24 12c-4 4-4 20 0 24M24 12c4 4 4 20 0 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/><path d="M13 18h22M13 30h22" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>')}`,
};

// FAQ_DATA is now generated from translations - see getFaqData() inside App component

// ─── Structured Data (hardcoded in German for SEO) ────────

const STRUCTURED_DATA_JSON = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "QR-Code Generator",
      "url": "https://qrcode-no-abo.de",
      "description": "Kostenloser QR-Code Generator ohne Abo. Erstelle QR-Codes für Links, Visitenkarten, WiFi, E-Mail und mehr.",
      "applicationCategory": "UtilityApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "EUR"
      }
    }
  ]
});

// ─── QR Version Estimation ──────────────────────────────────────────────────

const QR_CAPACITIES: Record<string, number[]> = {
  L: [17, 32, 53, 78, 106, 134, 154, 192, 230, 271, 321, 367, 425, 458, 520, 586, 644, 718, 792, 858],
  M: [14, 26, 42, 62, 84, 106, 122, 152, 180, 213, 251, 287, 331, 362, 412, 450, 504, 560, 624, 666],
  Q: [11, 20, 32, 46, 60, 74, 86, 108, 130, 151, 177, 203, 241, 258, 292, 322, 364, 394, 442, 482],
  H: [7, 14, 24, 34, 44, 58, 64, 84, 98, 119, 137, 155, 177, 194, 220, 250, 280, 310, 338, 382],
};

function estimateQrVersion(dataLength: number, level: string): number {
  const caps = QR_CAPACITIES[level] || QR_CAPACITIES['M'];
  for (let i = 0; i < caps.length; i++) {
    if (dataLength <= caps[i]) return i + 1;
  }
  return caps.length + 1;
}

function getMinPrintSizeCm(version: number): number {
  const modules = 4 * version + 17 + 8;
  return Math.ceil(modules * 0.076 * 10) / 10;
}

function toWin1252Bytes(str: string): Uint8Array {
  const bytes: number[] = [];
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    bytes.push(code < 256 ? code : 63);
  }
  return new Uint8Array(bytes);
}

// ─── App ─────────────────────────────────────────────────────────────────────

// ─── Language Selector Component ─────────────────────────────────────────────

// Schriftarten für die Klarschrift unter dem Barcode (OCR-B = übliche Schrift auf EAN-Etiketten, ISO 1073-2)
const BARCODE_FONTS = {
  ocrb: { label: 'OCR-B (EAN-Standard)', family: "'OCR-B', monospace" },
  arial: { label: 'Arial', family: 'Arial, Helvetica, sans-serif' },
  monospace: { label: 'Monospace', family: 'monospace' },
  times: { label: 'Times New Roman', family: "'Times New Roman', Times, serif" },
  verdana: { label: 'Verdana', family: 'Verdana, Geneva, sans-serif' },
} as const;
type BarcodeFontKey = keyof typeof BARCODE_FONTS;

export default function App() {
  // Language (gekoppelt an die Adresse: /en/... = Englisch, siehe useSprachwahl.ts)
  const { lang, setLang, zielPfad } = useSprachwahl();

  const { t, fehler: spracheFehler } = useTranslations(lang);

  // FAQ data from translations
  const faqData = [
    { question: t.faq1q, answer: t.faq1a },
    { question: t.faq2q, answer: t.faq2a },
    { question: t.faq3q, answer: t.faq3a },
    { question: t.faq4q, answer: t.faq4a },
    { question: t.faq5q, answer: t.faq5a },
    { question: t.faq6q, answer: t.faq6a },
    { question: t.faq7q, answer: t.faq7a },
    { question: t.faq8q, answer: t.faq8a },
    { question: t.faq9q, answer: t.faq9a },
  ];

  const navigate = useNavigate();
  const location = useLocation();
  // SEO-Texte (H1, Fachtext, Titel) je Sprache nachgeladen; bis dahin keine Ersatztexte (erwartet = lädt noch)
  const { seite: seoSeite, erwartet: seoLaedt, fehler: seoFehler } = useSeoSeite(location.pathname, lang);

  const [activeTab, setActiveTab] = useState<TabType>(() => {
    const path = dePfadVon(window.location.pathname);
    return ROUTE_MAP[path] || 'visitenkarte';
  });
  const [showGenerator, setShowGenerator] = useState(() => {
    const path = dePfadVon(window.location.pathname);
    return path !== '/' && !!ROUTE_MAP[path];
  });
  const [toast, setToast] = useState<string | null>(null);
  const [showImpressum, setShowImpressum] = useState(false);
  const [showDatenschutz, setShowDatenschutz] = useState(false);
  const [showDonate, setShowDonate] = useState(false);
  const [donateAmount, setDonateAmount] = useState<string>('');

  const isBarcode = BARCODE_TABS.includes(activeTab as typeof BARCODE_TABS[number]);
  const standort = useStandort();
  const girocode = useGirocode();

  // Sync URL to tab state on URL changes (browser back/forward)
  useEffect(() => {
    const path = dePfadVon(location.pathname);
    if (path === '/') {
      setShowGenerator(false);
    } else if (ROUTE_MAP[path]) {
      setActiveTab(ROUTE_MAP[path]);
      setShowGenerator(true);
    } else {
      // Unknown path → redirect to landing
      navigate('/', { replace: true });
    }
    // `navigate` from react-router is stable across renders and does not need
    // to be tracked in this dependency list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const openTab = (tab: TabType) => {
    setActiveTab(tab);
    setShowGenerator(true);
    // Reset barcode input when switching
    setBarcodeInput('');
    setBarcodeValidateMode(false);
    // Auto-enable platform logo for social tabs
    if ((SOCIAL_TABS as readonly string[]).includes(tab) && PLATFORM_LOGOS[tab]) {
      setUsePlatformLogo(true);
      setUseLogo(false);
      setCustomLogo(null);
    }
    navigate(zielPfad(TAB_TO_ROUTE[tab] || '/'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // QR Code Counter - Global (Cloudflare KV) + Session (local) + Visitors
  const [globalCounter, setGlobalCounter] = useState(0);
  const [sessionCounter, setSessionCounter] = useState(0);
  const [visitorCount, setVisitorCount] = useState(0);

  // Load stats on mount and after unlock + count visitor once per session
  useEffect(() => {
    // Nur echte Zahlen übernehmen — Fehlerantworten (403/429 als JSON) ließen sonst die ganze Seite abstürzen
    fetch('/api/stats').then(r => r.json()).then(d => {
      if (typeof d?.qrCodes === 'number') setGlobalCounter(d.qrCodes);
      if (typeof d?.visitors === 'number') setVisitorCount(d.visitors);
    }).catch(() => {});
    // Count visitor once per session
    if (!sessionStorage.getItem('qr_visited')) {
      sessionStorage.setItem('qr_visited', '1');
      fetch('/api/visitor', { method: 'POST' }).then(r => r.json()).then(d => { if (typeof d?.count === 'number') setVisitorCount(d.count); }).catch(() => {});
    }
  }, []);

  const incrementCounter = () => {
    setSessionCounter(prev => prev + 1);
    setGlobalCounter(prev => prev + 1);
    fetch('/api/counter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: activeTab }),
    }).catch(() => {});
  };

  // Shared QR settings
  const [qrSizeCm, setQrSizeCm] = useState(5);
  const [qrDpi, setQrDpi] = useState(300);
  const [qrColor, setQrColor] = useState('#000000');
  const [customLogo, setCustomLogo] = useState<string | null>(null);
  const [useLogo, setUseLogo] = useState(false);
  const [usePlatformLogo, setUsePlatformLogo] = useState(true);
  const [logoSize, setLogoSize] = useState(22); // % of QR code size
  const qrRef = useRef<HTMLDivElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  // Frame state
  const [selectedFrame, setSelectedFrame] = useState<string>('none');
  const [frameText, setFrameText] = useState('SCAN ME');

  // Link tab state
  const [linkUrl, setLinkUrl] = useState('');

  // Visitenkarte tab state
  const [formData, setFormData] = useState<BusinessCardData>({ ...EMPTY_FORM });
  const [compactVCard, setCompactVCard] = useState(false);

  // WiFi tab state
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPassword, setWifiPassword] = useState('');
  const [wifiEncryption, setWifiEncryption] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');

  // Email tab state
  const [emailAddress, setEmailAddress] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');

  // Kalender-Termin tab state
  const [eventTitle, setEventTitle] = useState('');
  const [eventAllDay, setEventAllDay] = useState(false);
  const [eventStart, setEventStart] = useState('');
  const [eventEnd, setEventEnd] = useState('');
  const [eventEndTouched, setEventEndTouched] = useState(false);
  const [eventLocation, setEventLocation] = useState('');
  const [eventDescription, setEventDescription] = useState('');

  // Ende-Vorbelegung: nur solange der User Ende nicht angefasst hat (Spec §2)
  const handleEventStartChange = (value: string) => {
    setEventStart(value);
    if (eventEndTouched || !value) return;
    if (eventAllDay) {
      setEventEnd(value);
    } else {
      const d = new Date(value);
      if (!isNaN(d.getTime())) {
        d.setHours(d.getHours() + 1);
        const pad = (n: number) => String(n).padStart(2, '0');
        setEventEnd(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`);
      }
    }
  };

  // Ganztägig-Wechsel: Datumsanteil behalten; beim Abwählen Default-Zeiten 09:00/10:00 (Spec §2)
  const handleAllDayToggle = (checked: boolean) => {
    setEventAllDay(checked);
    if (checked) {
      setEventStart(prev => prev.slice(0, 10));
      setEventEnd(prev => prev.slice(0, 10));
    } else {
      setEventStart(prev => (prev ? prev.slice(0, 10) + 'T09:00' : prev));
      setEventEnd(prev => (prev ? prev.slice(0, 10) + 'T10:00' : prev));
    }
  };

  // SMS tab state
  const [smsNumber, setSmsNumber] = useState('');
  const [smsMessage, setSmsMessage] = useState('');

  // Telefon tab state
  const [telNumber, setTelNumber] = useState('');

  // WhatsApp tab state
  const [waNumber, setWaNumber] = useState('');
  const [waMessage, setWaMessage] = useState('');

  // Social Media tab states
  const [instagramUser, setInstagramUser] = useState('');
  const [tiktokUser, setTiktokUser] = useState('');
  const [facebookUser, setFacebookUser] = useState('');
  const [youtubeChannel, setYoutubeChannel] = useState('');
  const [linkedinUser, setLinkedinUser] = useState('');
  const [twitterUser, setTwitterUser] = useState('');

  // Barcode state
  const [barcodeInput, setBarcodeInput] = useState('');
  const [barcodeValidateMode, setBarcodeValidateMode] = useState(false);
  const [barcodeColor, setBarcodeColor] = useState('#000000');
  const [barcodeBgColor, setBarcodeBgColor] = useState('#FFFFFF');
  const [barcodeFontSize, setBarcodeFontSize] = useState<'S' | 'M' | 'L'>('M');
  const [barcodeFont, setBarcodeFont] = useState<BarcodeFontKey>('ocrb');
  // OCR-B als Data-URL, damit sie im SVG eingebettet ist (SVG-/PNG-Export ohne externe Schrift)
  const [ocrbDataUrl, setOcrbDataUrl] = useState<string | null>(null);
  useEffect(() => {
    let aktiv = true;
    fetch(ocrbFontFileUrl)
      .then(r => r.blob())
      .then(blob => new Promise<string>((res, rej) => {
        const fr = new FileReader();
        fr.onload = () => res(fr.result as string);
        fr.onerror = rej;
        fr.readAsDataURL(blob);
      }))
      .then(url => { if (aktiv) setOcrbDataUrl(url); })
      .catch(() => { /* Schrift nicht ladbar: Browser nimmt die Ersatzschrift monospace */ });
    return () => { aktiv = false; };
  }, []);
  const [barcodeHeight, setBarcodeHeight] = useState(100);
  const [barcodeBarWidth, setBarcodeBarWidth] = useState(2);
  const [barcodeShowText, setBarcodeShowText] = useState(true);
  const barcodeRef = useRef<SVGSVGElement>(null);
  const barcodeCanvasRef = useRef<HTMLCanvasElement>(null);

  // Filter/Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<'all' | 'qrcode' | 'barcode'>('all');

  // Google Review tab state
  const [googleInput, setGoogleInput] = useState('');
  const [googlePlaceId, setGooglePlaceId] = useState('');

  const extractPlaceId = (input: string): string => {
    // Direct Place ID (starts with ChIJ or similar)
    if (/^ChIJ/.test(input.trim())) {
      return 'place:' + input.trim();
    }
    // Try to find place_id in URL parameters
    const placeIdMatch = input.match(/place_id[=:]([A-Za-z0-9_-]+)/);
    if (placeIdMatch) return 'place:' + placeIdMatch[1];
    // Try data= parameter format from Maps URLs (hex format = Place ID)
    const dataMatch = input.match(/!1s(0x[0-9a-f]+:0x[0-9a-f]+)/i);
    if (dataMatch) return 'place:' + dataMatch[1];
    // Google Maps short link or full URL - use directly
    if (input.match(/google\.(com|de)\/maps|maps\.app\.goo\.gl|g\.co\/maps/i)) {
      return 'url:' + input.trim();
    }
    return '';
  };

  const handleGoogleInput = (value: string) => {
    setGoogleInput(value);
    const extracted = extractPlaceId(value);
    setGooglePlaceId(extracted);
  };

  // Computed
  const printPx = Math.round(qrSizeCm * qrDpi / 2.54);
  const previewPx = 256;
  const vCardData = generateVCard(formData);
  const compactVCardData = generateCompactVCard(formData);
  const hasData = Object.values(formData).some(v => v !== '');

  // Compute QR value based on active tab
  const getQrValue = (): string => {
    switch (activeTab) {
      case 'link':
        return linkUrl || '';
      case 'visitenkarte':
        return hasData ? (compactVCard ? compactVCardData : vCardData) : '';
      case 'wifi':
        return wifiSsid ? `WIFI:T:${wifiEncryption};S:${wifiSsid};P:${wifiPassword};;` : '';
      case 'email': {
        if (!emailAddress) return '';
        let mailto = `mailto:${emailAddress}`;
        const params: string[] = [];
        if (emailSubject) params.push(`subject=${encodeURIComponent(emailSubject)}`);
        if (emailBody) params.push(`body=${encodeURIComponent(emailBody)}`);
        if (params.length) mailto += '?' + params.join('&');
        return mailto;
      }
      case 'kalender':
        return buildCalendarEvent({
          title: eventTitle.trim(),
          allDay: eventAllDay,
          start: eventStart,
          end: eventEnd,
          location: eventLocation.trim(),
          description: eventDescription,
        });
      case 'sms':
        return smsNumber ? `smsto:${smsNumber}:${smsMessage}` : '';
      case 'telefon':
        return telNumber ? `tel:${telNumber}` : '';
      case 'whatsapp': {
        if (!waNumber) return '';
        const num = waNumber.replace(/[^0-9]/g, '');
        return waMessage
          ? `https://wa.me/${num}?text=${encodeURIComponent(waMessage)}`
          : `https://wa.me/${num}`;
      }
      case 'instagram':
        return instagramUser ? `https://instagram.com/${instagramUser.replace('@', '')}` : '';
      case 'tiktok':
        return tiktokUser ? `https://tiktok.com/@${tiktokUser.replace('@', '')}` : '';
      case 'facebook':
        return facebookUser ? `https://facebook.com/${facebookUser.replace('@', '')}` : '';
      case 'youtube':
        return youtubeChannel ? `https://youtube.com/@${youtubeChannel.replace('@', '')}` : '';
      case 'linkedin':
        return linkedinUser ? `https://linkedin.com/in/${linkedinUser.replace('@', '')}` : '';
      case 'twitter':
        return twitterUser ? `https://x.com/${twitterUser.replace('@', '')}` : '';
      case 'google-review': {
        if (googlePlaceId.startsWith('place:')) {
          return `https://search.google.com/local/writereview?placeid=${googlePlaceId.slice(6)}`;
        }
        if (googlePlaceId.startsWith('url:')) {
          return googlePlaceId.slice(4);
        }
        // Fallback: use raw input as URL
        if (googleInput.startsWith('http')) {
          return googleInput;
        }
        return '';
      }
      case 'standort':
        return standort.qrValue;
      case 'girocode':
        return girocode.qrValue;
      default:
        return '';
    }
  };

  const qrValue = getQrValue();
  const hasQrValue = qrValue.length > 0;

  // "Erzeugt"-Metrik: anonym, 1x pro Typ+Session, 1,5s entprellt; nur QR-Typen
  // (Spec 2026-07-15 Conversion-Paket B1). Cleanup cancelt bei Tab-/Eingabewechsel.
  useEffect(() => {
    if (!hasQrValue) return;
    if (isBarcode) return;
    const flag = `qr_gen_${activeTab}`;
    if (sessionStorage.getItem(flag)) return;
    const timer = setTimeout(() => {
      if (sessionStorage.getItem(flag)) return; // Race-Guard: anderer Effekt war schneller
      sessionStorage.setItem(flag, '1');
      fetch('/api/counter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: activeTab, event: 'generated' }),
      }).catch(() => {});
    }, 1500);
    return () => clearTimeout(timer);
  }, [qrValue, hasQrValue, activeTab]);

  // Landing-Sofort-Generator: bewusstes Duplikat des generated-Effekts
  // (Guard !showGenerator; teilt Flag qr_gen_link mit dem Link-Generator -> keine Doppelzaehlung)
  useEffect(() => {
    if (showGenerator || !linkUrl) return;
    if (sessionStorage.getItem('qr_gen_link')) return;
    const timer = setTimeout(() => {
      if (sessionStorage.getItem('qr_gen_link')) return; // Race-Guard: anderer Effekt war schneller
      sessionStorage.setItem('qr_gen_link', '1');
      fetch('/api/counter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'link', event: 'generated' }),
      }).catch(() => {});
    }, 1500);
    return () => clearTimeout(timer);
  }, [linkUrl, showGenerator]);

  const isSocialTab = (SOCIAL_TABS as readonly string[]).includes(activeTab);
  const logoSrc = useLogo && customLogo
    ? customLogo
    : (isSocialTab && usePlatformLogo && PLATFORM_LOGOS[activeTab])
      ? PLATFORM_LOGOS[activeTab]
      : null;

  // QR version & minimum print size estimation
  // GiroCode: EPC-Vorgabe = Fehlerkorrektur M, auch mit Logo
  const qrLevel = logoSrc && activeTab !== 'girocode' ? 'Q' : 'M';
  const qrVersion = estimateQrVersion(qrValue.length, qrLevel);
  const qrModules = 4 * qrVersion + 17 + 8;
  const minPrintSizeCm = getMinPrintSizeCm(qrVersion);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleInputChange = (field: keyof BusinessCardData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setCustomLogo(dataUrl);
      setUseLogo(true);
      setUsePlatformLogo(false);
    };
    reader.readAsDataURL(file);
  };

  const handleExportVCF = () => {
    const vcardText = generateOutlookVCard(formData);
    const blob = new Blob([toWin1252Bytes(vcardText)], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const nachname = formData.nachname || 'kontakt';
    const vorname = formData.vorname || '';
    a.download = vorname ? `${nachname}_${vorname}.vcf` : `${nachname}.vcf`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t.toastVcfDownload);
  };

  const handleCopyVCard = () => {
    navigator.clipboard.writeText(vCardData);
    showToast(t.toastVcardCopied);
  };

  // JSON Export
  const handleExportJSON = () => {
    const exportData = {
      version: 1,
      type: 'qrcode-no-abo-visitenkarte',
      data: formData,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const name = formData.nachname || formData.vorname || 'visitenkarte';
    a.download = `${name.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t.toastJsonExported);
  };

  // JSON Import
  const jsonInputRef = useRef<HTMLInputElement>(null);
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result as string);
        const imported = parsed.data || parsed;
        setFormData({
          vorname: imported.vorname || '',
          nachname: imported.nachname || '',
          position: imported.position || '',
          firma: imported.firma || '',
          email: imported.email || '',
          telefon: imported.telefon || '',
          mobil: imported.mobil || '',
          website: imported.website || '',
          adresse: imported.adresse || '',
          plz: imported.plz || '',
          ort: imported.ort || '',
          linkedin: imported.linkedin || '',
          notizen: imported.notizen || ''
        });
        showToast(t.toastJsonImported);
      } catch {
        showToast(t.toastJsonError);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // ─── Passwortschutz (Testphase) ─────────────────────────────────────────────

  // ─── Browser History Support ──────────────────────────────────────────────
  // Handled by react-router-dom (useNavigate/useLocation) - popstate is automatic

  // Vollständiger Barcode-Wert (bei EAN/UPC/ITF inkl. berechneter Prüfziffer) — für Darstellung und Dateiname
  const barcodeVollwert = (): string => {
    const config = BARCODE_CONFIG[activeTab];
    let value = barcodeInput;
    if (config?.checkDigit && !barcodeValidateMode && value.length === config.length) {
      const checkDigit = activeTab === 'upca' ? calculateUPCCheckDigit(value) : calculateEANCheckDigit(value);
      value = value + checkDigit;
    }
    return value;
  };
  // Dateiname mit Barcode-Nummer, z. B. ean13-4042874010217.png (Sonderzeichen aus Code 128/39 ersetzt)
  const barcodeDateiname = (endung: string): string => {
    const nummer = barcodeVollwert().replace(/[^A-Za-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '');
    return `${activeTab}-${nummer || 'barcode'}.${endung}`;
  };

  // Render barcode when input changes
  useEffect(() => {
    if (!isBarcode || !barcodeRef.current) return;
    const config = BARCODE_CONFIG[activeTab];
    if (!config) return;

    const value = barcodeVollwert();
    if (!value) {
      while (barcodeRef.current.firstChild) {
        barcodeRef.current.removeChild(barcodeRef.current.firstChild);
      }
      return;
    }

    try {
      JsBarcode(barcodeRef.current, value, {
        format: config.format,
        width: barcodeBarWidth,
        height: barcodeHeight,
        displayValue: barcodeShowText,
        fontSize: barcodeFontSize === 'S' ? 14 : barcodeFontSize === 'M' ? 18 : 24,
        font: BARCODE_FONTS[barcodeFont].family,
        lineColor: barcodeColor,
        background: barcodeBgColor,
        margin: 10,
        // EAN/UPC im Norm-Layout: Ziffern unter den Balken verteilt, Randzeichen verlängert
        flat: false,
      });
      // OCR-B ins SVG einbetten, damit Vorschau, SVG- und PNG-Export dieselbe Schrift zeigen
      if (barcodeFont === 'ocrb' && ocrbDataUrl && barcodeRef.current) {
        const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
        style.textContent = `@font-face{font-family:'OCR-B';src:url(${ocrbDataUrl}) format('truetype');}`;
        barcodeRef.current.insertBefore(style, barcodeRef.current.firstChild);
      }
    } catch {
      while (barcodeRef.current && barcodeRef.current.firstChild) {
        barcodeRef.current.removeChild(barcodeRef.current.firstChild);
      }
    }
  }, [barcodeInput, activeTab, barcodeBarWidth, barcodeHeight, barcodeShowText, barcodeFontSize, barcodeFont, ocrbDataUrl, barcodeColor, barcodeBgColor, barcodeValidateMode, isBarcode]);

  // ─── Input field helper ────────────────────────────────────────────────────

  const inputClass = "w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-shadow";

  // ─── Render Tab Forms ──────────────────────────────────────────────────────

  function renderTabForm() {
    switch (activeTab) {
      case 'link':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Link className="w-5 h-5 text-red-600" />
              {t.linkEingeben}
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.urlLink}</label>
              <input
                type="url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                className={inputClass}
                placeholder="https://www.beispiel.de"
              />
            </div>
          </div>
        );

      case 'wifi':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Wifi className="w-5 h-5 text-red-600" />
              {t.wifiNetzwerk}
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.netzwerkname}</label>
              <input
                type="text"
                value={wifiSsid}
                onChange={(e) => setWifiSsid(e.target.value)}
                className={inputClass}
                placeholder="MeinWiFi"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.wifiPasswort}</label>
              <input
                type="text"
                value={wifiPassword}
                onChange={(e) => setWifiPassword(e.target.value)}
                className={inputClass}
                placeholder="Passwort eingeben"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.wifiVerschluesselung}</label>
              <div className="flex gap-2">
                {([['WPA', 'WPA/WPA2'], ['WEP', 'WEP'], ['nopass', t.wifiKeineVerschl]] as const).map(([val, label]) => (
                  <button
                    key={val}
                    onClick={() => setWifiEncryption(val)}
                    className={`flex-1 py-2 px-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                      wifiEncryption === val
                        ? 'border-red-500 bg-red-50 text-red-700 font-medium'
                        : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 'email':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Mail className="w-5 h-5 text-red-600" />
              E-Mail
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.emailAdresse}</label>
              <input
                type="email"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                className={inputClass}
                placeholder="beispiel@email.de"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.emailBetreff} ({t.optionalLabel})</label>
              <input
                type="text"
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
                className={inputClass}
                placeholder="Betreff der E-Mail"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.emailNachricht} ({t.optionalLabel})</label>
              <textarea
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
                rows={3}
                className={`${inputClass} resize-none`}
                placeholder="Nachricht eingeben..."
              />
            </div>
          </div>
        );

      case 'kalender': {
        const endInvalid = eventEnd !== '' && eventStart !== '' && eventEnd < eventStart;
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-red-600" />
              {t.tabKalender}
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.eventTitel}</label>
              <input
                type="text"
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
                className={inputClass}
                placeholder="Sommerfest 2026"
              />
            </div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={eventAllDay}
                onChange={(e) => handleAllDayToggle(e.target.checked)}
                className="w-4 h-4 accent-red-600"
              />
              {t.eventGanztaegig}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.eventStart}</label>
                <input
                  type={eventAllDay ? 'date' : 'datetime-local'}
                  value={eventStart}
                  onChange={(e) => handleEventStartChange(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.eventEnde} ({t.optionalLabel})</label>
                <input
                  type={eventAllDay ? 'date' : 'datetime-local'}
                  value={eventEnd}
                  onChange={(e) => { setEventEnd(e.target.value); setEventEndTouched(true); }}
                  className={inputClass}
                />
                {endInvalid && <p className="mt-1 text-xs text-amber-600">{t.eventEndeVorStart}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.eventOrt} ({t.optionalLabel})</label>
              <input
                type="text"
                value={eventLocation}
                onChange={(e) => setEventLocation(e.target.value)}
                className={inputClass}
                placeholder="Musterstraße 1, Berlin"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.eventBeschreibung} ({t.optionalLabel})</label>
              <textarea
                value={eventDescription}
                onChange={(e) => setEventDescription(e.target.value)}
                rows={3}
                className={`${inputClass} resize-none`}
                placeholder="Details zum Termin..."
              />
            </div>
          </div>
        );
      }

      case 'sms':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-red-600" />
              SMS
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.telNummer}</label>
              <input
                type="tel"
                value={smsNumber}
                onChange={(e) => setSmsNumber(e.target.value)}
                className={inputClass}
                placeholder="+49 170 1234567"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.emailNachricht} ({t.optionalLabel})</label>
              <textarea
                value={smsMessage}
                onChange={(e) => setSmsMessage(e.target.value)}
                rows={3}
                className={`${inputClass} resize-none`}
                placeholder="SMS-Nachricht eingeben..."
              />
            </div>
          </div>
        );

      case 'telefon':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Phone className="w-5 h-5 text-red-600" />
              Telefon
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.telNummer}</label>
              <input
                type="tel"
                value={telNumber}
                onChange={(e) => setTelNumber(e.target.value)}
                className={inputClass}
                placeholder="+49 211 1234567"
              />
            </div>
          </div>
        );

      case 'whatsapp':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-red-600" />
              WhatsApp
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.waNummer}</label>
              <input
                type="tel"
                value={waNumber}
                onChange={(e) => setWaNumber(e.target.value)}
                className={inputClass}
                placeholder="+49 170 1234567"
              />
              <p className="text-xs text-gray-400 mt-1">{t.waLandesvorwahl}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.emailNachricht} ({t.optionalLabel})</label>
              <textarea
                value={waMessage}
                onChange={(e) => setWaMessage(e.target.value)}
                rows={3}
                className={`${inputClass} resize-none`}
                placeholder="WhatsApp-Nachricht eingeben..."
              />
            </div>
          </div>
        );

      case 'instagram':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: 'linear-gradient(45deg, #FFDC80, #F77737, #C13584)' }}>
              <InstagramIcon large />
              <div className="text-white">
                <h3 className="font-bold text-lg">Instagram</h3>
                <p className="text-sm text-white/80">{t.socialInstagram}</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.benutzername}</label>
              <input type="text" value={instagramUser} onChange={e => setInstagramUser(e.target.value)}
                className={inputClass}
                placeholder="@maxmustermann" />
            </div>
            {instagramUser && (
              <p className="text-xs text-gray-500">
                {t.profilUrl}: <span className="font-mono text-gray-700">https://instagram.com/{instagramUser.replace('@', '')}</span>
              </p>
            )}
          </div>
        );

      case 'tiktok':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-black">
              <TikTokIcon large />
              <div className="text-white">
                <h3 className="font-bold text-lg">TikTok</h3>
                <p className="text-sm text-white/80">{t.socialTiktok}</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.benutzername}</label>
              <input type="text" value={tiktokUser} onChange={e => setTiktokUser(e.target.value)}
                className={inputClass}
                placeholder="@maxmustermann" />
            </div>
            {tiktokUser && (
              <p className="text-xs text-gray-500">
                {t.profilUrl}: <span className="font-mono text-gray-700">https://tiktok.com/@{tiktokUser.replace('@', '')}</span>
              </p>
            )}
          </div>
        );

      case 'facebook':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: '#1877F2' }}>
              <FacebookIcon large />
              <div className="text-white">
                <h3 className="font-bold text-lg">Facebook</h3>
                <p className="text-sm text-white/80">{t.socialFacebook}</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.seitenId}</label>
              <input type="text" value={facebookUser} onChange={e => setFacebookUser(e.target.value)}
                className={inputClass}
                placeholder="maxmustermann" />
            </div>
            {facebookUser && (
              <p className="text-xs text-gray-500">
                {t.profilUrl}: <span className="font-mono text-gray-700">https://facebook.com/{facebookUser.replace('@', '')}</span>
              </p>
            )}
          </div>
        );

      case 'youtube':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: '#FF0000' }}>
              <YouTubeIcon large />
              <div className="text-white">
                <h3 className="font-bold text-lg">YouTube</h3>
                <p className="text-sm text-white/80">{t.socialYoutube}</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.kanalname}</label>
              <input type="text" value={youtubeChannel} onChange={e => setYoutubeChannel(e.target.value)}
                className={inputClass}
                placeholder="@maxmustermann" />
            </div>
            {youtubeChannel && (
              <p className="text-xs text-gray-500">
                {t.kanalUrl}: <span className="font-mono text-gray-700">https://youtube.com/@{youtubeChannel.replace('@', '')}</span>
              </p>
            )}
          </div>
        );

      case 'linkedin':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: '#0A66C2' }}>
              <LinkedInIcon large />
              <div className="text-white">
                <h3 className="font-bold text-lg">LinkedIn</h3>
                <p className="text-sm text-white/80">{t.socialLinkedin}</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.profilName}</label>
              <input type="text" value={linkedinUser} onChange={e => setLinkedinUser(e.target.value)}
                className={inputClass}
                placeholder="max-mustermann" />
            </div>
            {linkedinUser && (
              <p className="text-xs text-gray-500">
                {t.profilUrl}: <span className="font-mono text-gray-700">https://linkedin.com/in/{linkedinUser.replace('@', '')}</span>
              </p>
            )}
          </div>
        );

      case 'standort':
        return <StandortFormular t={t} s={standort} />;

      case 'girocode':
        return <GirocodeFormular t={t} s={girocode} />;

      case 'twitter':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-black">
              <XIcon large />
              <div className="text-white">
                <h3 className="font-bold text-lg">X (Twitter)</h3>
                <p className="text-sm text-white/80">{t.socialTwitter}</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.benutzername}</label>
              <input type="text" value={twitterUser} onChange={e => setTwitterUser(e.target.value)}
                className={inputClass}
                placeholder="@maxmustermann" />
            </div>
            {twitterUser && (
              <p className="text-xs text-gray-500">
                {t.profilUrl}: <span className="font-mono text-gray-700">https://x.com/{twitterUser.replace('@', '')}</span>
              </p>
            )}
          </div>
        );

      case 'google-review':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-blue-500 via-red-500 to-yellow-500">
              <GoogleIcon large />
              <div className="text-white">
                <h3 className="font-bold text-lg">{t.googleTitle}</h3>
                <p className="text-sm text-white/80">{t.googleDesc}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t.googleInput}
              </label>
              <input
                type="text"
                value={googleInput}
                onChange={(e) => handleGoogleInput(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                placeholder="https://www.google.com/maps/place/..."
              />
            </div>

            {googlePlaceId && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800 font-medium">{t.googlePlaceFound}</p>
                <p className="text-xs text-green-700 mt-2">
                  {googlePlaceId.startsWith('place:') ? (
                    <>Bewertungslink: <span className="font-mono">https://search.google.com/local/writereview?placeid={googlePlaceId.slice(6)}</span></>
                  ) : (
                    <>{t.googleLinkFound}</>
                  )}
                </p>
              </div>
            )}

            {googleInput && !googlePlaceId && !googleInput.startsWith('http') && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800">{t.googleNotFound}</p>
              </div>
            )}

            {googleInput && !googlePlaceId && googleInput.startsWith('http') && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">{t.googleLinkFound}</p>
              </div>
            )}

            {/* Instructions */}
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
              <h4 className="font-semibold text-gray-900 text-sm mb-3">{t.googleHowTo}</h4>
              <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside">
                <li>{t.googleStep1}: <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="text-red-600 underline">Google Maps</a></li>
                <li>{t.googleStep2}</li>
                <li>{t.googleStep3}</li>
                <li>{t.googleStep4}</li>
              </ol>
              <div className="mt-3 p-3 bg-white border border-gray-200 rounded-lg">
                <p className="text-xs font-semibold text-gray-700 mb-1">{t.googleAlt}</p>
                <p className="text-xs text-gray-500">
                  Ihre Place ID finden Sie auf: <a href="https://developers.google.com/maps/documentation/places/web-service/place-id-finder" target="_blank" rel="noopener noreferrer" className="text-red-600 underline">Google Place ID Finder</a>
                </p>
              </div>
            </div>
          </div>
        );

      case 'ean13': case 'ean8': case 'upca': case 'code128': case 'code39': case 'itf14': {
        const config = BARCODE_CONFIG[activeTab];
        const isNumeric = !config.alphanumeric;
        const hasCheckDigit = config.checkDigit;
        const maxLength = config.length;
        const currentCheckDigit = hasCheckDigit && barcodeInput.length === maxLength && !barcodeValidateMode
          ? (activeTab === 'upca' ? calculateUPCCheckDigit(barcodeInput) : calculateEANCheckDigit(barcodeInput))
          : null;
        const isValidComplete = hasCheckDigit && barcodeValidateMode && barcodeInput.length === maxLength + 1
          ? validateBarcode(barcodeInput, activeTab)
          : null;
        const steps = hasCheckDigit && barcodeInput.length === maxLength && !barcodeValidateMode
          ? getCheckDigitSteps(barcodeInput, activeTab)
          : null;

        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-gray-100 rounded-lg">
                <BarcodeIcon className="w-6 h-6 text-gray-700" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{FEATURE_CARDS.find(c => c.id === activeTab)?.title}</h2>
                <p className="text-sm text-gray-500">{FEATURE_CARDS.find(c => c.id === activeTab)?.description}</p>
              </div>
            </div>

            {/* Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {config.alphanumeric ? t.barcodeFreitext : t.barcodeEingabe}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={barcodeInput}
                  onChange={e => {
                    let val = e.target.value;
                    if (isNumeric) val = val.replace(/\D/g, '');
                    const limit = barcodeValidateMode ? maxLength + 1 : (maxLength || 128);
                    if (val.length <= limit) setBarcodeInput(val);
                  }}
                  placeholder={isNumeric ? t.ziffernEingeben : t.barcodeFreitext}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-lg font-mono focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                  maxLength={barcodeValidateMode ? maxLength + 1 : (maxLength || 128)}
                />
                {isNumeric && maxLength > 0 && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-mono">
                    {barcodeInput.length}/{barcodeValidateMode ? maxLength + 1 : maxLength}
                  </span>
                )}
              </div>
              {isNumeric && !config.alphanumeric && barcodeInput && !/^\d+$/.test(barcodeInput) && (
                <p className="text-xs text-red-500 mt-1">{t.nurZiffern}</p>
              )}
            </div>

            {/* Check digit display */}
            {hasCheckDigit && (
              <div className="space-y-3">
                {/* Toggle validate mode */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => { setBarcodeValidateMode(!barcodeValidateMode); setBarcodeInput(''); }}
                    className={`relative w-11 h-6 rounded-full transition-colors ${barcodeValidateMode ? 'bg-red-600' : 'bg-gray-300'}`}
                  >
                    <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${barcodeValidateMode ? 'translate-x-5' : ''}`} />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{t.kompletteNummer}</span>
                </label>

                {/* Calculated check digit */}
                {!barcodeValidateMode && currentCheckDigit !== null && (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="font-medium text-green-800">{t.pruefzifferBerechnet}: </span>
                      <span className="text-2xl font-bold font-mono text-green-700">{currentCheckDigit}</span>
                    </div>
                    <p className="text-sm text-green-700 mt-1 font-mono">
                      {barcodeInput}<span className="text-green-600 font-bold text-lg">{currentCheckDigit}</span>
                    </p>
                  </div>
                )}

                {/* Validation result */}
                {barcodeValidateMode && isValidComplete !== null && (
                  <div className={`border rounded-xl p-4 ${isValidComplete ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                    <div className="flex items-center gap-2">
                      {isValidComplete ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-red-600" />
                      )}
                      <span className={`font-medium ${isValidComplete ? 'text-green-800' : 'text-red-800'}`}>
                        {isValidComplete ? t.pruefzifferGueltig : t.pruefzifferUngueltig}
                      </span>
                    </div>
                  </div>
                )}

                {/* Check digit explanation */}
                <details className="bg-gray-50 rounded-xl border border-gray-200">
                  <summary className="p-4 cursor-pointer text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    {t.pruefzifferErklaerung}
                  </summary>
                  <div className="px-4 pb-4 space-y-3">
                    <p className="text-sm text-gray-600">{t.pruefzifferFormel}</p>
                    <ol className="text-sm text-gray-600 space-y-1.5 list-decimal list-inside">
                      <li>{t.pruefzifferSchritt1}</li>
                      <li>{t.pruefzifferSchritt2}</li>
                      <li>{t.pruefzifferSchritt3}</li>
                      <li>{t.pruefzifferSchritt4}</li>
                    </ol>
                    {steps && (
                      <div className="bg-white rounded-lg p-3 border border-gray-200 mt-3">
                        <p className="text-xs font-semibold text-gray-500 mb-2">{t.barcodeEingabe}: {barcodeInput}</p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 text-xs font-mono">
                          {steps.multiplied.map((s, i) => (
                            <span key={i} className="bg-gray-50 px-2 py-1 rounded">{s}</span>
                          ))}
                        </div>
                        <div className="mt-2 text-sm font-mono space-y-1">
                          <p>&Sigma; = <span className="font-bold">{steps.sum}</span></p>
                          <p>&rarr; {steps.nextMultiple} &minus; {steps.sum} = <span className="font-bold text-green-700">{steps.checkDigit}</span></p>
                        </div>
                      </div>
                    )}
                  </div>
                </details>
              </div>
            )}
          </div>
        );
      }

      case 'visitenkarte':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <User className="w-5 h-5 text-red-600" />
                {t.tabVisitenkarte}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => jsonInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition-colors cursor-pointer font-medium text-xs"
                >
                  <FileUp className="w-3.5 h-3.5" />
                  {t.jsonLaden}
                </button>
                <button
                  onClick={handleExportJSON}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition-colors cursor-pointer font-medium text-xs"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  {t.jsonSpeichern}
                </button>
                <input
                  ref={jsonInputRef}
                  type="file"
                  accept=".json"
                  onChange={handleImportJSON}
                  className="hidden"
                />
              </div>
            </div>

            {activeTab === 'visitenkarte' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={compactVCard}
                    onChange={(e) => setCompactVCard(e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-blue-800">{t.kompaktModus}</span>
                </label>
                <p className="text-xs text-blue-600 mt-1">{t.kompaktModusDesc}</p>
              </div>
            )}

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.vorname}</label>
                  <input type="text" value={formData.vorname}
                    onChange={(e) => handleInputChange('vorname', e.target.value)}
                    className={inputClass}
                    placeholder="Max" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.nachname}</label>
                  <input type="text" value={formData.nachname}
                    onChange={(e) => handleInputChange('nachname', e.target.value)}
                    className={inputClass}
                    placeholder="Mustermann" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Building className="w-4 h-4" /> {t.firma}
                </label>
                <input type="text" value={formData.firma}
                  onChange={(e) => handleInputChange('firma', e.target.value)}
                  className={inputClass}
                  placeholder="Muster GmbH" />
              </div>

              {!compactVCard && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.position}</label>
                <input type="text" value={formData.position}
                  onChange={(e) => handleInputChange('position', e.target.value)}
                  className={inputClass}
                  placeholder="Geschäftsführer" />
              </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Mail className="w-4 h-4" /> E-Mail
                </label>
                <input type="email" value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={inputClass}
                  placeholder="max@muster.de" />
              </div>

              <div className={compactVCard ? '' : 'grid grid-cols-2 gap-4'}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Phone className="w-4 h-4" /> Telefon
                  </label>
                  <input type="tel" value={formData.telefon}
                    onChange={(e) => handleInputChange('telefon', e.target.value)}
                    className={inputClass}
                    placeholder="+49 123 456789" />
                </div>
                {!compactVCard && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Smartphone className="w-4 h-4" /> Mobil
                  </label>
                  <input type="tel" value={formData.mobil}
                    onChange={(e) => handleInputChange('mobil', e.target.value)}
                    className={inputClass}
                    placeholder="+49 170 1234567" />
                </div>
                )}
              </div>

              {!compactVCard && (<>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Globe className="w-4 h-4" /> Website
                </label>
                <input type="url" value={formData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  className={inputClass}
                  placeholder="https://www.muster.de" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <MapPin className="w-4 h-4" /> Adresse
                </label>
                <input type="text" value={formData.adresse}
                  onChange={(e) => handleInputChange('adresse', e.target.value)}
                  className={inputClass}
                  placeholder="Musterstraße 123" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.plz}</label>
                  <input type="text" value={formData.plz}
                    onChange={(e) => handleInputChange('plz', e.target.value)}
                    className={inputClass}
                    placeholder="12345" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.ort}</label>
                  <input type="text" value={formData.ort}
                    onChange={(e) => handleInputChange('ort', e.target.value)}
                    className={inputClass}
                    placeholder="Musterstadt" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </label>
                <input type="url" value={formData.linkedin}
                  onChange={(e) => handleInputChange('linkedin', e.target.value)}
                  className={inputClass}
                  placeholder="https://linkedin.com/in/..." />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <FileText className="w-4 h-4" /> Notizen
                </label>
                <textarea value={formData.notizen}
                  onChange={(e) => handleInputChange('notizen', e.target.value)}
                  rows={3}
                  className={`${inputClass} resize-none`}
                  placeholder="Zusätzliche Informationen..." />
              </div>
              </>)}

              <div className="pt-2">
                <button
                  onClick={() => setFormData({ ...EMPTY_FORM })}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm cursor-pointer"
                >
                  {t.felderLeeren}
                </button>
              </div>
            </div>
          </div>
        );
      default: {
        const _exhaustive: never = activeTab;
        return _exhaustive;
      }
    }
  }

  // Get prefix for download filenames
  const getPrefix = (): string => {
    switch (activeTab) {
      case 'link': return 'link-qr-code';
      case 'google-review': return 'google-bewertung-qr';
      case 'visitenkarte': return `visitenkarte-qr-${formData.nachname || 'code'}`;
      case 'wifi': return `wifi-qr-${wifiSsid || 'code'}`;
      case 'email': return 'email-qr-code';
      case 'kalender': return 'kalender-qr-code';
      case 'sms': return 'sms-qr-code';
      case 'telefon': return 'telefon-qr-code';
      case 'whatsapp': return 'whatsapp-qr-code';
      case 'instagram': return `instagram-qr-${instagramUser || 'code'}`;
      case 'tiktok': return `tiktok-qr-${tiktokUser || 'code'}`;
      case 'facebook': return `facebook-qr-${facebookUser || 'code'}`;
      case 'youtube': return `youtube-qr-${youtubeChannel || 'code'}`;
      case 'linkedin': return `linkedin-qr-${linkedinUser || 'code'}`;
      case 'twitter': return `x-qr-${twitterUser || 'code'}`;
      case 'standort': return 'standort-qr-code';
      case 'girocode': return 'girocode-qr-code';
      case 'ean13': return `ean13-barcode`;
      case 'ean8': return `ean8-barcode`;
      case 'upca': return `upca-barcode`;
      case 'code128': return `code128-barcode`;
      case 'code39': return `code39-barcode`;
      case 'itf14': return `itf14-barcode`;
      default: {
        const _exhaustive: never = activeTab;
        return _exhaustive;
      }
    }
  };

  // Extra content for visitenkarte preview panel
  const vcardExtra = activeTab === 'visitenkarte' && hasQrValue ? (
    <>
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => { incrementCounter(); handleExportVCF(); }}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer font-medium text-sm"
        >
          <Download className="w-4 h-4" />
          {t.vcfExport}
        </button>
        <button
          onClick={handleCopyVCard}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors cursor-pointer font-medium text-sm"
        >
          <Copy className="w-4 h-4" />
          {t.vcardKopieren}
        </button>
      </div>
      <details className="group">
        <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-700 font-medium">
          {t.vcardAnzeigen}
        </summary>
        <pre className="mt-2 p-3 bg-gray-50 rounded-lg text-xs text-gray-600 overflow-x-auto border border-gray-100 whitespace-pre-wrap">
          {vCardData}
        </pre>
      </details>
    </>
  ) : undefined;

  const FEATURE_CARDS = baueFeatureCards(t);

  // ─── Dynamic Page Title ──────────────────────────────────────────────────
  useEffect(() => {
    if (seoLaedt) return; // Titel folgt, sobald die Texte da sind
    if (seoSeite) {
      document.title = `${seoSeite.titel} | qrcode-no-abo.de`;
    } else if (!showGenerator) {
      document.title = 'QR-Code & Barcode Generator — Kostenlos, ohne Abo | qrcode-no-abo.de';
    } else {
      const card = FEATURE_CARDS.find(c => c.id === activeTab);
      if (card) {
        const suffix = BARCODE_TABS.includes(activeTab as typeof BARCODE_TABS[number]) ? 'Barcode Generator' : 'QR-Code Generator';
        document.title = `${card.title} ${suffix} — Kostenlos | qrcode-no-abo.de`;
      }
    }
    // FEATURE_CARDS is rebuilt on every render (contains JSX icons bound to `t`);
    // tracking it as a dep would cause an infinite effect loop. `lang` already
    // covers the translation-change case that matters for the title.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showGenerator, activeTab, lang, location.pathname, seoSeite, seoLaedt]);

  // ─── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {(spracheFehler || seoFehler) && <LadeFehlerHinweis />}
      {/* Structured Data - hardcoded JSON, no user input */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA_JSON }}
      />

      {/* Toast */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* Top Bar (Landing Page) - Sprachauswahl + Counter */}
      {!showGenerator && (
        <div className="bg-gray-900 border-b border-gray-800">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <QrCode className="w-5 h-5 text-red-500 flex-shrink-0" />
              <span className="text-white font-bold text-sm sm:text-base truncate">qrcode-no-abo.de</span>
              {globalCounter > 0 && (
                <span className="hidden sm:inline text-gray-400 text-xs ml-2 truncate">
                  <span className="font-mono font-bold text-white">{globalCounter.toLocaleString('de-DE')}</span>
                  {' '}{t.kostenlosErstellteQR}
                </span>
              )}
            </div>
            <LanguageSelector lang={lang} setLang={setLang} />
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white relative ${!showGenerator ? 'hidden' : ''}`}>
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-3 sm:py-5">
          {/* Platz rechts für den absolut positionierten Sprachschalter, damit lange Titel nicht darunter laufen */}
          <div className="flex flex-col items-center text-center pt-10 sm:pt-0 sm:px-40">
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2.5 bg-white/15 rounded-xl backdrop-blur-sm">
                <QrCode className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {seoSeite ? seoSeite.h1 : seoLaedt ? '' : 'QR-Code Generator'}
              </h1>
            </div>
            <p className="text-base sm:text-lg font-semibold text-white/90 mb-1">
              {t.subtitle}
            </p>
            {!showGenerator && (
              <>
                <p className="text-xs sm:text-sm text-white/75 max-w-xl mb-1">
                  {t.headerDesc}
                </p>
                {globalCounter > 0 && (
                  <p className="text-white/90 text-sm font-medium">
                    <span className="font-mono text-xl sm:text-2xl font-bold text-white">{globalCounter.toLocaleString('de-DE')}</span>
                    {' '}{t.kostenlosErstellteQR}
                  </p>
                )}
              </>
            )}
            {showGenerator && (
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mt-2">
                <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium">
                  <Zap className="w-4 h-4" /> {t.kostenlos}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium">
                  <Lock className="w-4 h-4" /> {t.ohneAbo}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium">
                  <Shield className="w-4 h-4" /> {t.ohneRegistrierung}
                </span>
              </div>
            )}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
              <LanguageSelector lang={lang} setLang={setLang} />
            </div>
          </div>
        </div>
      </header>

      {showGenerator ? (
        <>
          {/* Back button bar */}
          <div className="bg-white border-b border-gray-200">
            <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-2">
              <button
                onClick={() => navigate(zielPfad('/'))}
                className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-red-600 transition-colors cursor-pointer font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                {t.zurueckUebersicht}
              </button>
            </div>
          </div>

          {/* Main Content */}
          <main className="flex-1 max-w-screen-2xl mx-auto px-4 sm:px-6 py-6 sm:py-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {renderTabForm()}
              {isBarcode ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-5">
                  <h3 className="font-bold text-gray-900">{t.barcodeVorschau}</h3>

                  {/* Barcode Preview */}
                  <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-center min-h-[200px]">
                    <svg ref={barcodeRef} />
                  </div>
                  <canvas ref={barcodeCanvasRef} className="hidden" />

                  {/* Barcode Settings */}
                  <div className="space-y-4">
                    {/* Show text toggle */}
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">{t.textAnzeigen}</span>
                      <div
                        onClick={() => setBarcodeShowText(!barcodeShowText)}
                        className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${barcodeShowText ? 'bg-red-600' : 'bg-gray-300'}`}
                      >
                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${barcodeShowText ? 'translate-x-5' : ''}`} />
                      </div>
                    </label>

                    {/* Height */}
                    <div>
                      <label className="text-sm font-medium text-gray-700">{t.barcodeHoehe}: {barcodeHeight}px</label>
                      <input type="range" min={40} max={200} value={barcodeHeight} onChange={e => setBarcodeHeight(Number(e.target.value))} className="w-full mt-1 accent-red-600" />
                    </div>

                    {/* Bar width */}
                    <div>
                      <label className="text-sm font-medium text-gray-700">{t.balkenbreite}: {barcodeBarWidth}px</label>
                      <input type="range" min={1} max={4} step={0.5} value={barcodeBarWidth} onChange={e => setBarcodeBarWidth(Number(e.target.value))} className="w-full mt-1 accent-red-600" />
                    </div>

                    {/* Font size */}
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">{t.schriftgroesse}</label>
                      <div className="flex gap-2">
                        {(['S', 'M', 'L'] as const).map(s => (
                          <button
                            key={s}
                            onClick={() => setBarcodeFontSize(s)}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${barcodeFontSize === s ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Font family */}
                    <div>
                      <label htmlFor="barcode-font" className="text-sm font-medium text-gray-700 mb-1 block">{t.schriftart}</label>
                      <select
                        id="barcode-font"
                        value={barcodeFont}
                        onChange={e => setBarcodeFont(e.target.value as BarcodeFontKey)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm cursor-pointer focus:ring-2 focus:ring-red-500 outline-none"
                      >
                        {(Object.keys(BARCODE_FONTS) as BarcodeFontKey[]).map(k => (
                          <option key={k} value={k} style={{ fontFamily: BARCODE_FONTS[k].family }}>{BARCODE_FONTS[k].label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Colors */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">{t.balkenfarbe}</label>
                        <div className="flex items-center gap-2">
                          <input type="color" value={barcodeColor} onChange={e => setBarcodeColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border border-gray-300" />
                          <span className="text-xs font-mono text-gray-500">{barcodeColor}</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">{t.hintergrundfarbe}</label>
                        <div className="flex items-center gap-2">
                          <input type="color" value={barcodeBgColor} onChange={e => setBarcodeBgColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border border-gray-300" />
                          <span className="text-xs font-mono text-gray-500">{barcodeBgColor}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Download buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => {
                        if (!barcodeRef.current) return;
                        const svgData = new XMLSerializer().serializeToString(barcodeRef.current);
                        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
                        const url = URL.createObjectURL(svgBlob);
                        const canvas = document.createElement('canvas');
                        const img = new Image();
                        img.onload = () => {
                          canvas.width = img.width * 2;
                          canvas.height = img.height * 2;
                          const ctx = canvas.getContext('2d')!;
                          ctx.fillStyle = barcodeBgColor;
                          ctx.fillRect(0, 0, canvas.width, canvas.height);
                          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                          const a = document.createElement('a');
                          a.download = barcodeDateiname('png');
                          a.href = canvas.toDataURL('image/png');
                          a.click();
                          URL.revokeObjectURL(url);
                        };
                        img.onerror = () => {
                          URL.revokeObjectURL(url);
                          showToast('Fehler beim Export');
                        };
                        img.src = url;
                        incrementCounter();
                      }}
                      disabled={!barcodeInput}
                      className="flex items-center justify-center gap-2 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Download className="w-4 h-4" />
                      {t.barcodePng}
                    </button>
                    <button
                      onClick={() => {
                        if (!barcodeRef.current) return;
                        const svgData = new XMLSerializer().serializeToString(barcodeRef.current);
                        const blob = new Blob([svgData], { type: 'image/svg+xml' });
                        const a = document.createElement('a');
                        a.download = barcodeDateiname('svg');
                        a.href = URL.createObjectURL(blob);
                        a.click();
                        URL.revokeObjectURL(a.href);
                        incrementCounter();
                      }}
                      disabled={!barcodeInput}
                      className="flex items-center justify-center gap-2 py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-900 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <FileDown className="w-4 h-4" />
                      {t.barcodeSvg}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-red-600" />
                    {t.qrVorschau}
                  </h2>

                  {!hasQrValue ? (
                    FEATURE_CARDS.find(c => c.id === activeTab)?.qrValue ? (
                      <div className="flex flex-col items-center justify-center h-64 gap-3">
                        <span className="text-[11px] font-semibold uppercase tracking-wide bg-gray-100 text-gray-500 px-2 py-0.5 rounded">{t.demoBadge}</span>
                        <div className="opacity-35 grayscale">
                          <QRCodeSVG value={FEATURE_CARDS.find(c => c.id === activeTab)!.qrValue!} size={150} level="M" />
                        </div>
                        <p className="text-center text-sm text-gray-400">{t.datenEingeben}</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                        <QrCode className="w-16 h-16 mb-4 opacity-30" />
                        <p className="text-center text-sm">{t.datenEingeben}</p>
                      </div>
                    )
                  ) : (
                    <div className="space-y-6">
                      <div className="flex justify-center">
                        <QRWithFrame
                          qrRef={qrRef}
                          qrValue={qrValue}
                          qrSize={previewPx}
                          qrColor={qrColor}
                          qrLevel={qrLevel}
                          imageSettings={
                            logoSrc
                              ? {
                                  src: logoSrc,
                                  x: undefined,
                                  y: undefined,
                                  height: previewPx * (logoSize / 100),
                                  width: previewPx * (logoSize / 100),
                                  excavate: true,
                                }
                              : undefined
                          }
                          frameName={selectedFrame}
                          frameText={frameText}
                        />
                      </div>

                      {hasQrValue && (
                        <div className="text-center text-xs text-gray-500">
                          {qrValue.length} {t.zeichen} · Version {qrVersion} · {qrModules} {t.module}
                        </div>
                      )}

                      <FrameSelector
                        selectedFrame={selectedFrame}
                        setSelectedFrame={setSelectedFrame}
                        frameText={frameText}
                        setFrameText={setFrameText}
                        t={t}
                      />

                      {/* Size & DPI */}
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.druckgroesse}: {qrSizeCm} cm
                          </label>
                          <input
                            type="range" min="2" max="15" step="0.5"
                            value={qrSizeCm}
                            onChange={(e) => setQrSizeCm(parseFloat(e.target.value))}
                            className="w-full accent-red-600"
                          />
                          <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>2 cm</span>
                            {hasQrValue && <span className={qrSizeCm < minPrintSizeCm ? 'text-amber-600 font-medium' : 'text-green-600'}>
                              {t.empfohlen}: &ge; {minPrintSizeCm.toFixed(1)} cm
                            </span>}
                            <span>15 cm</span>
                          </div>
                        </div>

                        {qrSizeCm < minPrintSizeCm && hasQrValue && (
                          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-2">
                            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                            <div className="text-sm text-amber-800">
                              <p className="font-medium">{t.qrZuKlein}</p>
                              <p className="mt-1">{t.qrMindestgroesse.replace('{size}', minPrintSizeCm.toFixed(1))}</p>
                            </div>
                          </div>
                        )}

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">{t.aufloesung}</label>
                          <div className="flex gap-2">
                            {[300, 600].map((d) => (
                              <button
                                key={d}
                                onClick={() => setQrDpi(d)}
                                className={`flex-1 py-1.5 px-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                                  qrDpi === d
                                    ? 'border-red-500 bg-red-50 text-red-700 font-medium'
                                    : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                                }`}
                              >
                                {d} DPI
                              </button>
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-gray-400">
                          {t.ausgabe}: {printPx} x {printPx} px ({qrSizeCm} cm @ {qrDpi} DPI)
                        </p>
                      </div>

                      {/* Logo */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t.logoMitte}</label>
                        <div className="space-y-2">
                          {isSocialTab && PLATFORM_LOGOS[activeTab] && (
                            <button
                              onClick={() => { setUsePlatformLogo(true); setUseLogo(false); setCustomLogo(null); }}
                              className={`w-full py-2.5 px-3 rounded-lg border text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                                usePlatformLogo && !useLogo
                                  ? 'border-red-500 bg-red-50 text-red-700 font-medium'
                                  : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                              }`}
                            >
                              <img src={PLATFORM_LOGOS[activeTab]} alt="" className="w-5 h-5 rounded" />
                              {FEATURE_CARDS.find(c => c.id === activeTab)?.title} Logo
                            </button>
                          )}
                          <button
                            onClick={() => logoInputRef.current?.click()}
                            className={`w-full py-2 px-3 rounded-lg border text-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                              useLogo && customLogo
                                ? 'border-red-500 bg-red-50 text-red-700 font-medium'
                                : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                            }`}
                          >
                            <Upload className="w-3.5 h-3.5" />
                            {t.eigenesLogo}
                          </button>
                          <input
                            ref={logoInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleLogoUpload}
                            className="hidden"
                          />
                          {customLogo && useLogo && (
                            <div className="flex items-center gap-2 p-2.5 bg-red-50 rounded-lg border border-red-100">
                              <img src={customLogo} alt="Logo" className="h-8 w-8 object-contain rounded" />
                              <span className="text-xs text-red-700 flex-1 font-medium">{t.logoAktiv}</span>
                              <button
                                onClick={() => { setCustomLogo(null); setUseLogo(false); }}
                                aria-label="Logo entfernen"
                                className="p-1 text-red-500 hover:bg-red-100 rounded cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                          <button
                            onClick={() => { setUseLogo(false); setCustomLogo(null); setUsePlatformLogo(false); }}
                            className={`w-full py-2 px-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                              !useLogo && !usePlatformLogo
                                ? 'border-red-500 bg-red-50 text-red-700 font-medium'
                                : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                            }`}
                          >
                            {t.keinLogo}
                          </button>
                          {logoSrc && (
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">Logo-Gr&ouml;&szlig;e: {logoSize}%</label>
                              <input
                                type="range"
                                min="10"
                                max="35"
                                step="1"
                                value={logoSize}
                                onChange={(e) => setLogoSize(parseInt(e.target.value))}
                                className="w-full"
                              />
                              <div className="flex justify-between text-xs text-gray-400 mt-0.5">
                                <span>10%</span>
                                <span>35%</span>
                              </div>
                              {logoSize > 25 && (
                                <p className="text-xs text-amber-600 mt-1">&#9888; Gro&szlig;e Logos k&ouml;nnen die Scanbarkeit beeintr&auml;chtigen</p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      <ColorPicker color={qrColor} onChange={setQrColor} t={t} />

                      {/* Download Buttons - inlined */}
                      {selectedFrame === 'none' ? (
                        <div className="space-y-2">
                          <button
                            onClick={() => { incrementCounter(); handleDownloadPNG(qrRef, `${getPrefix()}-${qrSizeCm}cm-${qrDpi}dpi.png`, qrSizeCm, qrDpi, logoSrc, logoSize, showToast); }}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer font-medium"
                          >
                            <Download className="w-4 h-4" />
                            {t.pngDownload} ({printPx}px, {qrDpi} DPI)
                          </button>
                          <button
                            onClick={() => { incrementCounter(); handleDownloadSVG(qrRef, `${getPrefix()}.svg`, qrSizeCm, qrDpi); }}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors cursor-pointer font-medium"
                          >
                            <Download className="w-4 h-4" />
                            {t.svgDownload}
                          </button>
                          <button
                            onClick={() => { incrementCounter(); handleDownloadEPS(qrRef, `${getPrefix()}.eps`, qrSizeCm, qrColor, logoSrc); }}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors cursor-pointer font-medium"
                          >
                            <Download className="w-4 h-4" />
                            {t.epsDownload}
                          </button>
                          <button
                            onClick={() => { incrementCounter(); handleDownloadJPEG(qrRef, `${getPrefix()}-${qrSizeCm}cm-${qrDpi}dpi.jpg`, qrSizeCm, qrDpi, logoSrc, logoSize, showToast); }}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors cursor-pointer font-medium"
                          >
                            <Download className="w-4 h-4" />
                            {t.jpegDownload}
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <button
                            onClick={() => { incrementCounter(); handleDownloadFramePNG(qrRef, `${getPrefix()}-${selectedFrame}.png`, Math.round(qrSizeCm * qrDpi / 2.54) / previewPx, logoSrc, logoSize, showToast); }}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer font-medium"
                          >
                            <Download className="w-4 h-4" />
                            {t.pngMitRahmen}
                          </button>
                          <button
                            onClick={() => { incrementCounter(); handleDownloadFrameSVG(qrRef, `${getPrefix()}-${selectedFrame}.svg`); }}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors cursor-pointer font-medium"
                          >
                            <Download className="w-4 h-4" />
                            {t.svgMitRahmen}
                          </button>
                          <button
                            onClick={() => { incrementCounter(); handleDownloadEPS(qrRef, `${getPrefix()}-${selectedFrame}.eps`, qrSizeCm, qrColor, logoSrc, true); }}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors cursor-pointer font-medium"
                          >
                            <Download className="w-4 h-4" />
                            {t.epsDownload}
                          </button>
                          <button
                            onClick={() => { incrementCounter(); handleDownloadFrameJPEG(qrRef, `${getPrefix()}-${selectedFrame}-${qrSizeCm}cm-${qrDpi}dpi.jpg`, Math.round(qrSizeCm * qrDpi / 2.54) / previewPx, logoSrc, logoSize, showToast); }}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors cursor-pointer font-medium"
                          >
                            <Download className="w-4 h-4" />
                            {t.jpegDownload}
                          </button>
                        </div>
                      )}

                      {vcardExtra}

                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <p className="text-xs text-gray-500 font-medium mb-1">{t.qrInhalt}</p>
                        <p className="text-xs text-gray-700 break-all font-mono">{qrValue}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Other QR Types - Mini Cards */}
            <div className="mt-10">
              <h3 className="text-lg font-bold text-gray-900 mb-4">{t.weitereTypen}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
                {FEATURE_CARDS.filter(card => card.id !== activeTab).map(card => (
                  <button
                    key={card.id}
                    onClick={() => { navigate(zielPfad(TAB_TO_ROUTE[card.id] || '/')); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="bg-white rounded-xl border border-gray-200 p-3 hover:shadow-md hover:border-red-300 transition-all cursor-pointer text-center group"
                  >
                    <div className="flex justify-center mb-2">
                      <div className="bg-gray-50 rounded-lg p-1.5 group-hover:bg-red-50 transition-colors">
                        <QRCodeSVG value="https://qrcode-no-abo.de" size={40} fgColor="#dc2626" level="L" />
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-1.5 mb-0.5">
                      {card.icon}
                      <span className="font-semibold text-gray-900 text-xs">{card.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </main>
        </>
      ) : (
        <>
          {/* Landing Page: Feature Cards */}
          <section className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14 w-full">
            {/* Startseite: Kopfzeile (mit H1) ist ausgeblendet → sichtbare H1 hier (DE aus SEO_SEITEN) */}
            {seoLaedt ? null : seoSeite ? (
              <>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-1">{seoSeite.h1}</h1>
                <h2 className="text-lg sm:text-xl font-semibold text-gray-700 text-center mb-2">{t.landingTitle}</h2>
              </>
            ) : (
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-2">{t.landingTitle}</h1>
            )}
            <p className="text-gray-500 text-center mb-6 text-sm sm:text-base">
              {t.landingSubtitle}
            </p>

            {/* Search + Filter */}
            <div className="flex flex-col sm:flex-row items-center gap-3 mb-8 max-w-xl mx-auto">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={t.suchePlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none bg-white"
                />
              </div>
              <div className="flex rounded-xl border border-gray-300 overflow-hidden bg-white flex-shrink-0">
                {(['all', 'qrcode', 'barcode'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      filterCategory === cat
                        ? 'bg-red-600 text-white'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {cat === 'all' ? t.alleFilter : cat === 'qrcode' ? t.qrcodeFilter : t.barcodeFilter}
                  </button>
                ))}
              </div>
            </div>

            {/* Sofort-Generator: Link -> QR direkt auf der Landing (Spec Conversion-Paket B2) */}
            <div className="max-w-xl mx-auto mb-8 bg-white rounded-xl border border-gray-200 shadow-sm p-5">
              <h3 className="font-semibold text-gray-900 mb-3 text-center text-sm sm:text-base">{t.landingQuickTitle}</h3>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <input
                  type="url"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://deine-website.de"
                  className="w-full flex-1 px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none bg-white"
                />
                {linkUrl && (
                  <div className="flex flex-col items-center gap-2 flex-shrink-0">
                    <QRCodeSVG value={linkUrl} size={120} level="M" />
                    <button
                      onClick={() => openTab('link')}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors cursor-pointer"
                    >
                      {t.landingQuickCta}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {FEATURE_CARDS
                .filter(card => {
                  const matchesFilter = filterCategory === 'all' || card.category === filterCategory;
                  const matchesSearch = !searchQuery ||
                    card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    card.description.toLowerCase().includes(searchQuery.toLowerCase());
                  return matchesFilter && matchesSearch;
                })
                .map(card => (
                <button
                  key={card.id}
                  onClick={() => openTab(card.id)}
                  className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-red-300 transition-all cursor-pointer text-left group"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 bg-gray-50 rounded-lg p-2 group-hover:bg-red-50 transition-colors">
                      {card.category === 'barcode' ? (
                        <svg viewBox="0 0 56 56" width="56" height="56">
                          <rect width="56" height="56" rx="4" fill="#f9fafb"/>
                          <rect x="6" y="8" width="3" height="32" fill="#dc2626"/>
                          <rect x="11" y="8" width="2" height="32" fill="#dc2626"/>
                          <rect x="15" y="8" width="4" height="32" fill="#dc2626"/>
                          <rect x="21" y="8" width="2" height="32" fill="#dc2626"/>
                          <rect x="25" y="8" width="3" height="32" fill="#dc2626"/>
                          <rect x="30" y="8" width="1" height="32" fill="#dc2626"/>
                          <rect x="33" y="8" width="4" height="32" fill="#dc2626"/>
                          <rect x="39" y="8" width="2" height="32" fill="#dc2626"/>
                          <rect x="43" y="8" width="3" height="32" fill="#dc2626"/>
                          <rect x="48" y="8" width="2" height="32" fill="#dc2626"/>
                          <text x="28" y="50" textAnchor="middle" fontSize="6" fill="#6b7280" fontFamily="monospace">1234567890</text>
                        </svg>
                      ) : (
                        <QRCodeSVG value="https://qrcode-no-abo.de" size={56} fgColor="#dc2626" level="L" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {card.icon}
                        <h3 className="font-bold text-gray-900">{card.title}</h3>
                        {card.category === 'barcode' && (
                          <span className="text-[10px] font-semibold bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">BARCODE</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{card.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Feature Carousel Banner - unter dem Kategorien-Grid */}
          <FeatureCarousel cards={FEATURE_CARDS} onSelect={openTab} />

          {/* Feature Highlights */}
          <section className="bg-white border-t border-b border-gray-200 py-6">
            <div className="max-w-screen-2xl mx-auto px-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-700">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-600" /> {t.featureTypes}</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-600" /> {t.featureFrames}</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-600" /> {t.featureFormats}</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-600" /> {t.featureBrowser}</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-600" /> {t.featureTracking}</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-600" /> {t.featureOpenSource}</span>
              </div>
            </div>
          </section>

          {/* Why Section */}
          <section className="bg-white py-12 sm:py-16">
            <div className="max-w-screen-2xl mx-auto px-4 sm:px-6">
              <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
                {t.whyTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: <Zap className="w-6 h-6" />,
                    title: t.whyFreeTitle,
                    desc: t.whyFreeDesc
                  },
                  {
                    icon: <Shield className="w-6 h-6" />,
                    title: t.whyPrivacyTitle,
                    desc: t.whyPrivacyDesc
                  },
                  {
                    icon: <Download className="w-6 h-6" />,
                    title: t.whyFormatsTitle,
                    desc: t.whyFormatsDesc
                  },
                  {
                    icon: <Smartphone className="w-6 h-6" />,
                    title: t.whyMobileTitle,
                    desc: t.whyMobileDesc
                  }
                ].map((item, i) => (
                  <div key={i} className="text-center p-6 rounded-xl bg-gray-50 border border-gray-100">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 text-red-600 rounded-xl mb-4">
                      {item.icon}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <SeoInhalt seite={seoSeite} />

      {/* FAQ Section */}
      <section className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">{t.faqTitle}</h2>
        <div className="max-w-3xl mx-auto space-y-3">
          {faqData.map((faq, i) => (
            <details key={i} className="group bg-white rounded-xl border border-gray-200 shadow-sm">
              <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-gray-900 text-sm sm:text-base">
                {faq.question}
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-2" />
              </summary>
              <p className="px-5 pb-5 text-gray-600 text-sm">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-auto">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-sm font-medium text-gray-300">qrcode-no-abo.de</p>
              <p className="text-xs mt-1">{t.footerDesc}</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <button onClick={() => setShowImpressum(true)} className="hover:text-white transition-colors cursor-pointer">{t.impressum}</button>
              <span className="text-gray-600">|</span>
              <button onClick={() => setShowDatenschutz(true)} className="hover:text-white transition-colors cursor-pointer">{t.datenschutz}</button>
              <span className="text-gray-600">|</span>
              <a href="https://github.com/Baha0077/qrcode-no-abo" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            </div>
          </div>
          {/* Kaffee + Counter */}
          <div className="mt-6 pt-4 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-gray-500 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
              <span>
                <span className="font-mono text-red-400 text-sm font-bold">{globalCounter.toLocaleString('de-DE')}</span> {t.qrCodesErstellt}
                {sessionCounter > 0 && (
                  <span className="text-gray-600 ml-1">({sessionCounter})</span>
                )}
              </span>
              <span className="text-gray-700">·</span>
              <span>
                <span className="font-mono text-blue-400 text-sm font-bold">{visitorCount.toLocaleString('de-DE')}</span> Besucher
              </span>
            </div>
            <button
              onClick={() => setShowDonate(true)}
              className="inline-flex items-center gap-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 font-medium px-4 py-2 rounded-full transition-colors text-xs cursor-pointer"
            >
              <Coffee className="w-3.5 h-3.5" />
              {t.kaffeeSpendieren} ☕
            </button>
          </div>
        </div>
      </footer>

      {/* Impressum Modal */}
      {showImpressum && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowImpressum(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 sm:p-8" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Impressum</h2>
              <button onClick={() => setShowImpressum(false)} aria-label="Schließen" className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="prose prose-sm text-gray-700 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Angaben gemäß § 5 DDG</h3>
              <p>Bahadir Ergüllü<br />Voisweg 5c<br />40878 Ratingen<br />Deutschland</p>
              <h3 className="text-lg font-semibold text-gray-900">Kontakt:</h3>
              <p>E-Mail: info@qrcode-no-abo.de<br />Telefon: +49 2102 3700800</p>
              <h3 className="text-lg font-semibold text-gray-900">Haftungsausschluss:</h3>
              <h4 className="text-base font-semibold text-gray-800">Haftung für Inhalte</h4>
              <p>Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.</p>
              <h4 className="text-base font-semibold text-gray-800">Haftung für Links</h4>
              <p>Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich.</p>
              <h4 className="text-base font-semibold text-gray-800">Urheberrecht</h4>
              <p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die erstellten QR-Codes dürfen frei und ohne Einschränkungen verwendet werden.</p>
            </div>
          </div>
        </div>
      )}

      {/* Datenschutz Modal */}
      {showDatenschutz && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowDatenschutz(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 sm:p-8" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Datenschutzerklärung</h2>
              <button onClick={() => setShowDatenschutz(false)} aria-label="Schließen" className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="prose prose-sm text-gray-700 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">1. Datenschutz auf einen Blick</h3>
              <p>Diese Website verarbeitet KEINE personenbezogenen Daten. Alle Eingaben (Kontaktdaten, URLs) werden ausschließlich in Ihrem Browser verarbeitet und niemals an einen Server übertragen. Es werden KEINE Cookies gesetzt.</p>
              <h3 className="text-lg font-semibold text-gray-900">2. Hosting</h3>
              <p>Diese Website wird über Cloudflare Workers gehostet. Cloudflare kann technisch bedingt Zugriffsdaten (IP-Adresse, Zeitpunkt des Zugriffs, Browser-Typ) in Server-Logfiles speichern. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem zuverlässigen Hosting). Details: <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">Cloudflare Datenschutzerklärung</a></p>
              <h3 className="text-lg font-semibold text-gray-900">3. Cloudflare Web Analytics</h3>
              <p>Wir verwenden Cloudflare Web Analytics zur anonymen Besucherstatistik. Dieses Tool verwendet <strong>KEINE Cookies</strong> und speichert <strong>KEINE personenbezogenen Daten</strong>. Es werden lediglich aggregierte, anonyme Nutzungsstatistiken erfasst (z.B. Seitenaufrufe, Herkunftsland). Eine Zuordnung zu einzelnen Personen ist nicht möglich. Cloudflare ist unter dem <strong>EU-US Data Privacy Framework (DPF)</strong> zertifiziert. Details: <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">Cloudflare Datenschutzerklärung</a></p>
              <h3 className="text-lg font-semibold text-gray-900">4. Anonyme Zähler</h3>
              <p>Beim Herunterladen eines QR-Codes, beim erstmaligen erfolgreichen Erzeugen eines QR-Codes (Anzeige der Vorschau, einmal je QR-Code-Typ und Sitzung) sowie beim erstmaligen Besuch der Seite wird jeweils ein anonymer Zähler auf unserem Server um 1 erhöht. Dabei werden <strong>keine personenbezogenen Daten</strong> gespeichert - es wird lediglich die Gesamtanzahl gespeichert. Weder IP-Adressen noch andere identifizierende Informationen werden von uns erfasst. Die technisch bedingte Übertragung der IP-Adresse an Cloudflare Workers ist durch Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse) gedeckt.</p>
              <h3 className="text-lg font-semibold text-gray-900">5. Lokale Browserspeicher</h3>
              <p>Ihr Browser speichert lokal (localStorage und sessionStorage) folgende Einstellungen:</p>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>Gewählte Sprache (localStorage - bleibt bis zum Löschen)</li>
                <li>Besuchsstatus für Zähler (sessionStorage - wird beim Schließen des Tabs gelöscht)</li>
                <li>Erzeugt-Status je QR-Code-Typ für den anonymen Zähler (sessionStorage - wird beim Schließen des Tabs gelöscht)</li>
              </ul>
              <p>Diese Daten werden <strong>nicht</strong> an unsere Server übertragen und können jederzeit über die Browser-Einstellungen gelöscht werden. Es handelt sich dabei <strong>nicht um Cookies</strong>.</p>
              <h3 className="text-lg font-semibold text-gray-900">6. Ihre eingegebenen Daten</h3>
              <p>Alle Daten, die Sie in die Formulare eingeben (Namen, Telefonnummern, E-Mail-Adressen, URLs etc.), werden <strong>ausschließlich lokal in Ihrem Browser</strong> verarbeitet. Es findet <strong>keine Übertragung</strong> an unsere oder fremde Server statt. Beim Schließen des Browsers werden alle eingegebenen Daten gelöscht, sofern Sie diese nicht selbst als JSON- oder VCF-Datei exportiert haben.</p>
              <h3 className="text-lg font-semibold text-gray-900">7. Externe Dienste</h3>
              <h4 className="text-base font-semibold text-gray-800">Länderflaggen (flagcdn.com)</h4>
              <p>Für die Anzeige der Länderflaggen im Sprach-Selector werden Bilder von <strong>flagcdn.com</strong> geladen. Dabei kann der Anbieter technisch bedingt Ihre IP-Adresse erfahren. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer benutzerfreundlichen Darstellung).</p>
              <h4 className="text-base font-semibold text-gray-800">PayPal (Spenden)</h4>
              <p>Wenn Sie auf den Spenden-Button klicken, werden Sie zu <strong>PayPal</strong> (PayPal (Europe) S.à r.l. et Cie, S.C.A., Luxemburg) weitergeleitet. Dabei wird Ihre IP-Adresse an PayPal übermittelt. Die weitere Datenverarbeitung erfolgt gemäß der <a href="https://www.paypal.com/de/webapps/mpp/ua/privacy-full" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">PayPal Datenschutzerklärung</a>. PayPal ist unter dem EU-US Data Privacy Framework zertifiziert. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Ihre Einwilligung durch den Klick).</p>
              <h3 className="text-lg font-semibold text-gray-900">8. Ihre Rechte</h3>
              <p>Soweit personenbezogene Daten verarbeitet werden (z.B. IP-Adresse durch Cloudflare), stehen Ihnen folgende Rechte gemäß DSGVO zu:</p>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
                <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
                <li>Recht auf Löschung (Art. 17 DSGVO)</li>
                <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                <li>Recht auf Widerspruch (Art. 21 DSGVO)</li>
                <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
                <li>Recht auf Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li>
              </ul>
              <h3 className="text-lg font-semibold text-gray-900">9. Aufsichtsbehörde</h3>
              <p>Zuständige Aufsichtsbehörde:<br />Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW)<br />Kavalleriestraße 2-4<br />40213 Düsseldorf<br /><a href="https://www.ldi.nrw.de" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">www.ldi.nrw.de</a></p>
              <h3 className="text-lg font-semibold text-gray-900">10. Verantwortlicher</h3>
              <p>Bahadir Ergüllü<br />Voisweg 5c<br />40878 Ratingen<br />E-Mail: info@qrcode-no-abo.de<br />Telefon: +49 2102 3700800</p>
            </div>
          </div>
        </div>
      )}

      {/* Donate Modal */}
      {showDonate && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowDonate(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6 text-center text-white">
              <div className="text-4xl mb-2">☕</div>
              <h2 className="text-xl font-bold">Danke für deine Unterstützung!</h2>
              <p className="text-sm text-white/80 mt-1">Dieses Projekt ist 100% kostenlos und werbefrei.</p>
            </div>
            <div className="p-6">
              <p className="text-sm text-gray-600 text-center mb-4">Wähle einen Betrag:</p>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {[1, 2, 3, 5, 10].map(amount => (
                  <a
                    key={amount}
                    href={`https://paypal.me/Erguellue/${amount}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center py-3 bg-amber-50 hover:bg-amber-100 border-2 border-amber-200 hover:border-amber-400 rounded-xl text-amber-900 font-bold text-lg transition-all cursor-pointer"
                  >
                    {amount}€
                  </a>
                ))}
              </div>
              <div className="flex items-center gap-2 mt-3">
                <div className="flex-1 relative">
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    placeholder="Freier Betrag"
                    value={donateAmount}
                    onChange={(e) => setDonateAmount(e.target.value)}
                    className="w-full px-3 py-2.5 pr-8 border-2 border-amber-200 rounded-xl text-amber-900 font-bold text-center focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-amber-600 font-bold">€</span>
                </div>
                <button
                  onClick={() => {
                    if (donateAmount && parseFloat(donateAmount) > 0) {
                      window.open(`https://paypal.me/Erguellue/${donateAmount}`, '_blank');
                    }
                  }}
                  className="flex items-center justify-center px-5 py-2.5 bg-amber-500 hover:bg-amber-600 rounded-xl text-white font-bold text-sm transition-all cursor-pointer whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Spenden →
                </button>
              </div>
              <p className="text-xs text-gray-400 text-center mt-4">Weiterleitung zu PayPal. Keine Registrierung nötig.</p>
            </div>
            <div className="px-6 pb-4">
              <button
                onClick={() => setShowDonate(false)}
                className="w-full py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slide-up animation */}
      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(1rem); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
