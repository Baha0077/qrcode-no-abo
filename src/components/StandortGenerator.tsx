import { useState } from 'react';
import { MapPin, Crosshair } from 'lucide-react';
import type { Translations } from '../i18n';

export type StandortFormat = 'maps' | 'geo';

const INPUT = 'w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-shadow';

// Dezimalgrad mit Komma oder Punkt; null = leer/ungültig/außerhalb des Bereichs
export function parseGrad(text: string, grenze: number): number | null {
  const s = text.trim().replace(',', '.');
  if (!/^[-+]?\d+(\.\d+)?$/.test(s)) return null;
  const n = Number(s);
  return Math.abs(n) <= grenze ? n : null;
}

// Für den QR-Inhalt: höchstens 6 Nachkommastellen, nachlaufende Nullen weg, nie Exponential-Schreibweise (1e-7 → "0")
export function formatGrad(n: number): string {
  const s = n.toFixed(6).replace(/\.?0+$/, '');
  return s === '-0' || s === '' ? '0' : s;
}

export function useStandort() {
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [format, setFormat] = useState<StandortFormat>('maps');
  const [geoFehler, setGeoFehler] = useState('');
  const [laedt, setLaedt] = useState(false);

  const latN = parseGrad(lat, 90);
  const lngN = parseGrad(lng, 180);
  const koordinaten = latN !== null && lngN !== null ? `${formatGrad(latN)},${formatGrad(lngN)}` : '';
  const qrValue = !koordinaten ? ''
    : format === 'maps' ? `https://www.google.com/maps/search/?api=1&query=${koordinaten}`
    : `geo:${koordinaten}`;

  return { lat, setLat, lng, setLng, format, setFormat, geoFehler, setGeoFehler, laedt, setLaedt, latN, lngN, qrValue };
}

type StandortState = ReturnType<typeof useStandort>;

export function StandortFormular({ t, s }: { t: Translations; s: StandortState }) {
  const meinStandort = () => {
    s.setGeoFehler('');
    if (!navigator.geolocation) { s.setGeoFehler(t.standortGeoFehler); return; }
    s.setLaedt(true);
    navigator.geolocation.getCurrentPosition(
      pos => {
        s.setLat(String(Number(pos.coords.latitude.toFixed(6))));
        s.setLng(String(Number(pos.coords.longitude.toFixed(6))));
        s.setLaedt(false);
      },
      err => { s.setGeoFehler(`${t.standortGeoFehler} (${err.message})`); s.setLaedt(false); },
      { enableHighAccuracy: true, timeout: 15000 },
    );
  };
  const latFehler = s.lat.trim() !== '' && s.latN === null;
  const lngFehler = s.lng.trim() !== '' && s.lngN === null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
      <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-600">
        <MapPin className="w-8 h-8 text-white" />
        <div className="text-white">
          <h3 className="font-bold text-lg">{t.tabStandort}</h3>
          <p className="text-sm text-white/80">{t.descStandort}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="standort-lat" className="block text-sm font-medium text-gray-700 mb-1">{t.standortLat}</label>
          <input id="standort-lat" type="text" inputMode="decimal" value={s.lat} onChange={e => s.setLat(e.target.value)}
            className={INPUT} placeholder="51,2277" aria-invalid={latFehler} />
          {latFehler && <p className="text-xs text-red-600 mt-1" role="alert">{t.standortFehlerLat}</p>}
        </div>
        <div>
          <label htmlFor="standort-lng" className="block text-sm font-medium text-gray-700 mb-1">{t.standortLng}</label>
          <input id="standort-lng" type="text" inputMode="decimal" value={s.lng} onChange={e => s.setLng(e.target.value)}
            className={INPUT} placeholder="6,7735" aria-invalid={lngFehler} />
          {lngFehler && <p className="text-xs text-red-600 mt-1" role="alert">{t.standortFehlerLng}</p>}
        </div>
      </div>
      <div>
        <button type="button" onClick={meinStandort} disabled={s.laedt}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer text-sm font-medium disabled:opacity-60">
          <Crosshair className="w-4 h-4" />
          {t.standortMeinStandort}
        </button>
        {s.geoFehler && <p className="text-xs text-red-600 mt-2" role="alert">{s.geoFehler}</p>}
      </div>
      <div>
        <label htmlFor="standort-format" className="block text-sm font-medium text-gray-700 mb-1">{t.standortFormat}</label>
        <select id="standort-format" value={s.format} onChange={e => s.setFormat(e.target.value as StandortFormat)} className={INPUT}>
          <option value="maps">{t.standortFormatMaps}</option>
          <option value="geo">{t.standortFormatGeo}</option>
        </select>
      </div>
      {s.qrValue && (
        <p className="text-xs text-gray-500 break-all"><span className="font-mono text-gray-700">{s.qrValue}</span></p>
      )}
    </div>
  );
}
