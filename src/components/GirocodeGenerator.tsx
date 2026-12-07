import { useState } from 'react';
import { Landmark } from 'lucide-react';
import type { Translations } from '../i18n';
import { baueGirocode, EPC_MAX_NAME, EPC_MAX_ZWECK } from '../girocode';

const INPUT = 'w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-shadow';

export function useGirocode() {
  const [name, setName] = useState('');
  const [iban, setIban] = useState('');
  const [bic, setBic] = useState('');
  const [betrag, setBetrag] = useState('');
  const [zweck, setZweck] = useState('');
  const ergebnis = baueGirocode({ name, iban, bic, betrag, zweck });
  return { name, setName, iban, setIban, bic, setBic, betrag, setBetrag, zweck, setZweck, qrValue: ergebnis.payload, fehler: ergebnis.fehler };
}

type GirocodeState = ReturnType<typeof useGirocode>;

function Feld({ id, label, children, fehler }: { id: string; label: string; children: React.ReactNode; fehler?: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {children}
      {fehler && <p className="text-xs text-red-600 mt-1" role="alert">{fehler}</p>}
    </div>
  );
}

export function GirocodeFormular({ t, s }: { t: Translations; s: GirocodeState }) {
  const f = s.fehler;
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
      <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-700">
        <Landmark className="w-8 h-8 text-white" />
        <div className="text-white">
          <h3 className="font-bold text-lg">{t.tabGirocode}</h3>
          <p className="text-sm text-white/80">{t.descGirocode}</p>
        </div>
      </div>
      <Feld id="giro-name" label={`${t.girocodeName} *`} fehler={f.name ? t.girocodeFehlerName : undefined}>
        <input id="giro-name" type="text" value={s.name} maxLength={EPC_MAX_NAME + 20} onChange={e => s.setName(e.target.value)}
          className={INPUT} placeholder="Max Mustermann" aria-invalid={!!f.name} />
      </Feld>
      <Feld id="giro-iban" label={`${t.girocodeIban} *`} fehler={f.iban ? t.girocodeFehlerIban : undefined}>
        <input id="giro-iban" type="text" value={s.iban} onChange={e => s.setIban(e.target.value)}
          className={`${INPUT} font-mono`} placeholder="DE89 3704 0044 0532 0130 00" autoComplete="off" aria-invalid={!!f.iban} />
      </Feld>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Feld id="giro-bic" label={t.girocodeBic} fehler={f.bic ? t.girocodeFehlerBic : undefined}>
          <input id="giro-bic" type="text" value={s.bic} onChange={e => s.setBic(e.target.value)}
            className={`${INPUT} font-mono`} placeholder="COBADEFFXXX" autoComplete="off" aria-invalid={!!f.bic} />
        </Feld>
        <Feld id="giro-betrag" label={t.girocodeBetrag} fehler={f.betrag ? t.girocodeFehlerBetrag : undefined}>
          <input id="giro-betrag" type="text" inputMode="decimal" value={s.betrag} onChange={e => s.setBetrag(e.target.value)}
            className={INPUT} placeholder="12,50" aria-invalid={!!f.betrag} />
        </Feld>
      </div>
      <Feld id="giro-zweck" label={t.girocodeZweck} fehler={f.zweck ? t.girocodeFehlerZweck : undefined}>
        <input id="giro-zweck" type="text" value={s.zweck} maxLength={EPC_MAX_ZWECK + 20} onChange={e => s.setZweck(e.target.value)}
          className={INPUT} placeholder="Rechnung 2026-001" aria-invalid={!!f.zweck} />
      </Feld>
      {f.laenge && <p className="text-xs text-red-600" role="alert">{t.girocodeFehlerLang}</p>}
    </div>
  );
}
