import { useState, useEffect } from 'react';
import { Palette, X } from 'lucide-react';

// ─── Color Picker Modal ─────────────────────────────────────────────────────

// Themed color palettes (module-level; translation key is resolved inside the
// component so the constant itself can stay pure).
export const PALETTE_DEFS: { nameKey: keyof import('../i18n').Translations; colors: string[] }[] = [
  { nameKey: 'palKlassisch', colors: ['#000000', '#333333', '#555555', '#777777', '#999999'] },
  { nameKey: 'palRotWarm', colors: ['#dc2626', '#ef4444', '#f97316', '#ea580c', '#b91c1c', '#9a3412'] },
  { nameKey: 'palBlauCool', colors: ['#1d4ed8', '#2563eb', '#3b82f6', '#0284c7', '#0369a1', '#1e40af'] },
  { nameKey: 'palGruenNatur', colors: ['#16a34a', '#15803d', '#166534', '#4ade80', '#059669', '#047857'] },
  { nameKey: 'palLilaKreativ', colors: ['#7c3aed', '#8b5cf6', '#a855f7', '#6d28d9', '#9333ea', '#c026d3'] },
  { nameKey: 'palDunkelElegant', colors: ['#0f172a', '#1e293b', '#1a1a2e', '#16213e', '#0f3460', '#264653'] },
  { nameKey: 'palBusiness', colors: ['#1e3a5f', '#2c5282', '#2b6cb0', '#0d47a1', '#283593', '#1565c0'] },
];

export function ColorPickerModal({ color, onChange, onClose, t }: { color: string; onChange: (c: string) => void; onClose: () => void; t: import('../i18n').Translations }) {
  const [tempColor, setTempColor] = useState(color);
  const [hue, setHue] = useState(0);
  const [saturation, setSaturation] = useState(100);
  const [lightness, setLightness] = useState(50);

  // Parse initial color to HSL on mount
  useEffect(() => {
    const r = parseInt(tempColor.slice(1, 3), 16) / 255;
    const g = parseInt(tempColor.slice(3, 5), 16) / 255;
    const b = parseInt(tempColor.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    setHue(Math.round(h * 360));
    setSaturation(Math.round(s * 100));
    setLightness(Math.round(l * 100));
    // Intentionally run only once on mount with the initial color prop;
    // subsequent tempColor updates are handled by recalcHSL().
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // HSL to Hex conversion
  const hslToHex = (h: number, s: number, l: number): string => {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };

  const updateFromHSL = (h: number, s: number, l: number) => {
    setHue(h);
    setSaturation(s);
    setLightness(l);
    setTempColor(hslToHex(h, s, l));
  };

  const recalcHSL = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    setHue(Math.round(h * 360));
    setSaturation(Math.round(s * 100));
    setLightness(Math.round(l * 100));
  };

  // Themed color palettes: pull static color codes from module-level PALETTE_DEFS,
  // resolve translated names at render time via the current `t` object.
  const PALETTES = PALETTE_DEFS.map(p => ({ name: t[p.nameKey] as string, colors: p.colors }));

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 text-lg">{t.farbeWaehlen}</h3>
          <button onClick={onClose} aria-label="Schließen" className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Preview */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl border-2 border-gray-200 shadow-lg" style={{ backgroundColor: tempColor }} />
            <div className="flex-1">
              <input
                type="text"
                value={tempColor.toUpperCase()}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                    setTempColor(val);
                    if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
                      recalcHSL(val);
                    }
                  }
                }}
                maxLength={7}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          {/* Hue Slider - Rainbow gradient */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{t.farbton}</label>
            <input
              type="range"
              min="0"
              max="360"
              value={hue}
              onChange={(e) => updateFromHSL(parseInt(e.target.value), saturation, lightness)}
              className="w-full h-3 rounded-full appearance-none cursor-pointer color-slider"
              style={{
                background: 'linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)',
              }}
            />
          </div>

          {/* Saturation Slider */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{t.saettigung}</label>
            <input
              type="range"
              min="0"
              max="100"
              value={saturation}
              onChange={(e) => updateFromHSL(hue, parseInt(e.target.value), lightness)}
              className="w-full h-3 rounded-full appearance-none cursor-pointer color-slider"
              style={{
                background: `linear-gradient(to right, hsl(${hue}, 0%, ${lightness}%), hsl(${hue}, 100%, ${lightness}%))`,
              }}
            />
          </div>

          {/* Lightness Slider */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{t.helligkeit}</label>
            <input
              type="range"
              min="5"
              max="50"
              value={lightness}
              onChange={(e) => updateFromHSL(hue, saturation, parseInt(e.target.value))}
              className="w-full h-3 rounded-full appearance-none cursor-pointer color-slider"
              style={{
                background: `linear-gradient(to right, hsl(${hue}, ${saturation}%, 5%), hsl(${hue}, ${saturation}%, 50%))`,
              }}
            />
            <p className="text-xs text-gray-400 mt-1">{t.dunklerBesser}</p>
          </div>

          {/* Color Palettes */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{t.farbpaletten}</label>
            <div className="space-y-2">
              {PALETTES.map(palette => (
                <div key={palette.name} className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 w-24 flex-shrink-0">{palette.name}</span>
                  <div className="flex gap-1.5 flex-1">
                    {palette.colors.map(c => (
                      <button
                        key={c}
                        onClick={() => {
                          setTempColor(c);
                          recalcHSL(c);
                        }}
                        className={`w-8 h-8 rounded-lg border-2 transition-transform hover:scale-110 cursor-pointer ${
                          tempColor === c ? 'border-red-500 scale-110 ring-2 ring-red-300' : 'border-gray-200'
                        }`}
                        style={{ backgroundColor: c }}
                        title={c.toUpperCase()}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 px-5 py-4 border-t border-gray-100 bg-gray-50">
          <button
            onClick={() => { setTempColor('#000000'); updateFromHSL(0, 0, 0); }}
            className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            {t.zuruecksetzenBtn}
          </button>
          <div className="flex-1" />
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            {t.abbrechen}
          </button>
          <button
            onClick={() => { onChange(tempColor); onClose(); }}
            className="px-6 py-2 text-sm font-bold text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors cursor-pointer"
          >
            {t.uebernehmen}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Color Picker Component ──────────────────────────────────────────────────

export function ColorPicker({ color, onChange, t }: { color: string; onChange: (c: string) => void; t: import('../i18n').Translations }) {
  const [showPicker, setShowPicker] = useState(false);

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{t.qrFarbe}</label>
      <button
        onClick={() => setShowPicker(true)}
        className="flex items-center gap-3 px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:border-red-400 transition-colors cursor-pointer w-full"
      >
        <div className="w-8 h-8 rounded-lg border-2 border-gray-200 shadow-inner" style={{ backgroundColor: color }} />
        <span className="font-mono text-sm text-gray-700">{color.toUpperCase()}</span>
        <Palette className="w-4 h-4 text-gray-400 ml-auto" />
      </button>

      {showPicker && (
        <ColorPickerModal color={color} onChange={onChange} onClose={() => setShowPicker(false)} t={t} />
      )}
    </div>
  );
}
