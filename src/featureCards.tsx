import type { ReactNode } from 'react';
import { User, Link, Wifi, Mail, Calendar, MessageSquare, Phone, MessageCircle, MapPin, Landmark } from 'lucide-react';
import { GoogleIcon, InstagramIcon, TikTokIcon, FacebookIcon, YouTubeIcon, LinkedInIcon, XIcon, BarcodeIcon } from './components/MarkenIcons';
import type { Translations } from './i18n';
import type { TabType } from './tabs';

export interface FeatureCard {
  id: TabType;
  title: string;
  icon: ReactNode;
  description: string;
  qrValue?: string;
  category: 'qrcode' | 'barcode';
}

// Tab-Registrierung: Titel/Beschreibung aus den Übersetzungen, Beispiel-QR-Wert für die Vorschau.
export function baueFeatureCards(t: Translations): FeatureCard[] {
  return [
  { id: 'visitenkarte', title: t.tabVisitenkarte, icon: <User className="w-5 h-5 text-red-600" />, description: t.descVisitenkarte, qrValue: 'BEGIN:VCARD\nVERSION:3.0\nN:Mustermann;Max\nFN:Max Mustermann\nTEL:+49 123 456789\nEND:VCARD', category: 'qrcode' },
  { id: 'link', title: t.tabLink, icon: <Link className="w-5 h-5 text-red-600" />, description: t.descLink, qrValue: 'https://qrcode-no-abo.de', category: 'qrcode' },
  { id: 'google-review', title: t.tabGoogleReview, icon: <GoogleIcon />, description: t.descGoogleReview, qrValue: 'https://google.com/maps', category: 'qrcode' },
  { id: 'wifi', title: t.tabWifi, icon: <Wifi className="w-5 h-5 text-red-600" />, description: t.descWifi, qrValue: 'WIFI:T:WPA;S:MeinWLAN;;', category: 'qrcode' },
  { id: 'email', title: t.tabEmail, icon: <Mail className="w-5 h-5 text-red-600" />, description: t.descEmail, qrValue: 'mailto:info@example.de', category: 'qrcode' },
  { id: 'kalender', title: t.tabKalender, icon: <Calendar className="w-5 h-5 text-red-600" />, description: t.descKalender, qrValue: 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nSUMMARY:Beispiel-Termin\r\nDTSTART:20260801T090000\r\nDTEND:20260801T100000\r\nEND:VEVENT\r\nEND:VCALENDAR', category: 'qrcode' },
  { id: 'sms', title: t.tabSms, icon: <MessageSquare className="w-5 h-5 text-red-600" />, description: t.descSms, qrValue: 'smsto:+49123:Hallo', category: 'qrcode' },
  { id: 'telefon', title: t.tabTelefon, icon: <Phone className="w-5 h-5 text-red-600" />, description: t.descTelefon, qrValue: 'tel:+49123456', category: 'qrcode' },
  { id: 'whatsapp', title: t.tabWhatsapp, icon: <MessageCircle className="w-5 h-5 text-green-600" />, description: t.descWhatsapp, qrValue: 'https://wa.me/49123', category: 'qrcode' },
  { id: 'instagram', title: t.tabInstagram, icon: <InstagramIcon />, description: t.descInstagram, qrValue: 'https://instagram.com', category: 'qrcode' },
  { id: 'tiktok', title: t.tabTiktok, icon: <TikTokIcon />, description: t.descTiktok, qrValue: 'https://tiktok.com', category: 'qrcode' },
  { id: 'facebook', title: t.tabFacebook, icon: <FacebookIcon />, description: t.descFacebook, qrValue: 'https://facebook.com', category: 'qrcode' },
  { id: 'youtube', title: t.tabYoutube, icon: <YouTubeIcon />, description: t.descYoutube, qrValue: 'https://youtube.com', category: 'qrcode' },
  { id: 'linkedin', title: t.tabLinkedin, icon: <LinkedInIcon />, description: t.descLinkedin, qrValue: 'https://linkedin.com', category: 'qrcode' },
  { id: 'twitter', title: t.tabTwitter, icon: <XIcon />, description: t.descTwitter, qrValue: 'https://x.com', category: 'qrcode' },
  { id: 'standort', title: t.tabStandort, icon: <MapPin className="w-5 h-5 text-red-600" />, description: t.descStandort, qrValue: 'geo:51.2277,6.7735', category: 'qrcode' },
  { id: 'girocode', title: t.tabGirocode, icon: <Landmark className="w-5 h-5 text-red-600" />, description: t.descGirocode, qrValue: 'BCD\n002\n1\nSCT\n\nMax Mustermann\nDE89370400440532013000', category: 'qrcode' },
  // Barcode types
  { id: 'ean13', title: t.tabEan13, icon: <BarcodeIcon className="w-5 h-5 text-gray-700" />, description: t.descEan13, category: 'barcode' },
  { id: 'ean8', title: t.tabEan8, icon: <BarcodeIcon className="w-5 h-5 text-gray-700" />, description: t.descEan8, category: 'barcode' },
  { id: 'upca', title: t.tabUpcA, icon: <BarcodeIcon className="w-5 h-5 text-gray-700" />, description: t.descUpcA, category: 'barcode' },
  { id: 'code128', title: t.tabCode128, icon: <BarcodeIcon className="w-5 h-5 text-gray-700" />, description: t.descCode128, category: 'barcode' },
  { id: 'code39', title: t.tabCode39, icon: <BarcodeIcon className="w-5 h-5 text-gray-700" />, description: t.descCode39, category: 'barcode' },
  { id: 'itf14', title: t.tabItf14, icon: <BarcodeIcon className="w-5 h-5 text-gray-700" />, description: t.descItf14, category: 'barcode' },
  ];
}
