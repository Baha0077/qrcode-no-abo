import { QRCodeSVG } from 'qrcode.react';

// ─── Frame Types ────────────────────────────────────────────────────────────


export function FramePreview({ type, color }: { type: string; color?: string }) {
  const c = color || '#dc2626';
  const qrPlaceholder = <rect x="18" y="18" width="24" height="24" rx="2" fill="#d1d5db" />;

  switch (type) {
    case 'none':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full">
          {qrPlaceholder}
        </svg>
      );
    case 'simple':
      return (
        <svg viewBox="0 0 60 80" className="w-full h-full">
          <rect x="4" y="4" width="52" height="60" rx="6" fill="white" stroke={c} strokeWidth="2" />
          <rect x="14" y="10" width="32" height="32" rx="2" fill="#d1d5db" />
          <text x="30" y="56" textAnchor="middle" fontSize="7" fontWeight="bold" fill={c}>SCAN ME</text>
        </svg>
      );
    case 'bold':
      return (
        <svg viewBox="0 0 60 80" className="w-full h-full">
          <rect x="3" y="3" width="54" height="58" rx="6" fill="white" stroke={c} strokeWidth="4" />
          <rect x="14" y="10" width="32" height="32" rx="2" fill="#d1d5db" />
          <rect x="10" y="50" width="40" height="14" rx="4" fill={c} />
          <text x="30" y="60" textAnchor="middle" fontSize="7" fontWeight="bold" fill="white">SCAN ME</text>
        </svg>
      );
    case 'circle':
      return (
        <svg viewBox="0 0 60 80" className="w-full h-full">
          <circle cx="30" cy="30" r="24" fill="none" stroke={c} strokeWidth="2.5" />
          <rect x="16" y="16" width="28" height="28" rx="2" fill="#d1d5db" />
          <text x="30" y="68" textAnchor="middle" fontSize="7" fontWeight="bold" fill={c}>SCAN ME</text>
        </svg>
      );
    case 'phone':
      return (
        <svg viewBox="0 0 60 80" className="w-full h-full">
          <rect x="12" y="3" width="36" height="62" rx="6" fill="none" stroke={c} strokeWidth="2" />
          <rect x="24" y="6" width="12" height="3" rx="1.5" fill={c} />
          <rect x="18" y="14" width="24" height="24" rx="1" fill="#d1d5db" />
          <circle cx="30" cy="55" r="4" fill="none" stroke={c} strokeWidth="1.5" />
          <text x="30" y="76" textAnchor="middle" fontSize="7" fontWeight="bold" fill={c}>SCAN ME</text>
        </svg>
      );
    case 'phone-dark':
      return (
        <svg viewBox="0 0 60 80" className="w-full h-full">
          <rect x="12" y="3" width="36" height="62" rx="6" fill={c} stroke={c} strokeWidth="2" />
          <rect x="24" y="6" width="12" height="3" rx="1.5" fill="white" opacity="0.5" />
          <rect x="16" y="12" width="28" height="28" rx="1" fill="white" />
          <rect x="20" y="16" width="20" height="20" rx="1" fill="#d1d5db" />
          <circle cx="30" cy="55" r="4" fill="none" stroke="white" strokeWidth="1.5" opacity="0.7" />
          <text x="30" y="76" textAnchor="middle" fontSize="7" fontWeight="bold" fill={c}>SCAN ME</text>
        </svg>
      );
    case 'clipboard':
      return (
        <svg viewBox="0 0 60 80" className="w-full h-full">
          <rect x="6" y="12" width="48" height="55" rx="4" fill="white" stroke={c} strokeWidth="2" />
          <rect x="20" y="4" width="20" height="16" rx="3" fill={c} />
          <circle cx="30" cy="10" r="3" fill="white" />
          <rect x="16" y="22" width="28" height="28" rx="2" fill="#d1d5db" />
          <text x="30" y="60" textAnchor="middle" fontSize="7" fontWeight="bold" fill={c}>SCAN ME</text>
        </svg>
      );
    case 'tablet':
      return (
        <svg viewBox="0 0 70 60" className="w-full h-full">
          <rect x="3" y="5" width="58" height="45" rx="4" fill="none" stroke={c} strokeWidth="2.5" />
          <rect x="61" y="20" width="2" height="8" rx="1" fill={c} />
          <rect x="18" y="10" width="28" height="28" rx="2" fill="#d1d5db" />
          <circle cx="10" cy="27" r="2.5" fill="none" stroke={c} strokeWidth="1.2" />
        </svg>
      );
    default:
      return null;
  }
}

export const FRAME_DEFS = [
  { id: 'none', nameKey: 'frameOhne' as const, hasText: false },
  { id: 'simple', nameKey: 'frameEinfach' as const, hasText: true },
  { id: 'bold', nameKey: 'frameFett' as const, hasText: true },
  { id: 'circle', nameKey: 'frameKreis' as const, hasText: true },
  { id: 'phone', nameKey: 'frameHandy' as const, hasText: true },
  { id: 'phone-dark', nameKey: 'frameHandyDunkel' as const, hasText: true },
  { id: 'clipboard', nameKey: 'frameKlemmbrett' as const, hasText: true },
  { id: 'tablet', nameKey: 'frameTablet' as const, hasText: false },
];

// ─── Frame Selector Component ───────────────────────────────────────────────

export function FrameSelector({
  selectedFrame,
  setSelectedFrame,
  frameText,
  setFrameText,
  t,
}: {
  selectedFrame: string;
  setSelectedFrame: (id: string) => void;
  frameText: string;
  setFrameText: (text: string) => void;
  t: import('../i18n').Translations;
}) {
  const activeFrame = FRAME_DEFS.find(f => f.id === selectedFrame);
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{t.qrRahmen}</label>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {FRAME_DEFS.map(frame => (
          <button
            key={frame.id}
            onClick={() => setSelectedFrame(frame.id)}
            className={`flex-shrink-0 w-20 p-2 rounded-lg border-2 transition-all cursor-pointer ${
              selectedFrame === frame.id
                ? 'border-red-500 bg-red-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="w-full aspect-[3/4] flex items-center justify-center">
              <FramePreview type={frame.id} />
            </div>
            <p className="text-[10px] text-gray-500 text-center mt-1 truncate">{t[frame.nameKey]}</p>
          </button>
        ))}
      </div>
      {selectedFrame !== 'none' && activeFrame?.hasText && (
        <div className="mt-3">
          <label className="block text-xs font-medium text-gray-700 mb-1">{t.rahmenText}</label>
          <input
            type="text"
            value={frameText}
            onChange={(e) => setFrameText(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
            placeholder="SCAN ME"
          />
        </div>
      )}
    </div>
  );
}

// ─── QR With Frame Component ────────────────────────────────────────────────

export function QRWithFrame({
  qrRef,
  qrValue,
  qrSize,
  qrColor,
  qrLevel,
  imageSettings,
  frameName,
  frameText,
}: {
  qrRef: React.RefObject<HTMLDivElement | null>;
  qrValue: string;
  qrSize: number;
  qrColor: string;
  qrLevel: string;
  imageSettings?: {
    src: string;
    x: undefined;
    y: undefined;
    height: number;
    width: number;
    excavate: boolean;
  };
  frameName: string;
  frameText: string;
}) {
  const size = qrSize;
  const color = qrColor;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = qrRef as any;

  const qrElement = (
    <QRCodeSVG
      value={qrValue}
      size={size}
      fgColor={color}
      level={qrLevel as 'L' | 'M' | 'Q' | 'H'}
      includeMargin={true}
      imageSettings={imageSettings}
    />
  );

  if (frameName === 'none') {
    return (
      <div ref={ref} className="bg-gray-50 rounded-xl p-3 inline-block border border-gray-100">
        {qrElement}
      </div>
    );
  }

  const pad = 20;
  const textH = frameText ? 30 : 0;

  const renderFrame = () => {
    switch (frameName) {
      case 'simple': {
        const w = size + pad * 2;
        const h = size + pad + 15 + textH;
        return (
          <div ref={ref} className="inline-block">
            <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width={w - 4} height={h - 4} rx="12" fill="white" stroke={color} strokeWidth="3" />
              <foreignObject x={pad} y={15} width={size} height={size}>
                <div>{qrElement}</div>
              </foreignObject>
              {frameText && (
                <text x={w / 2} y={size + 15 + textH - 8} textAnchor="middle" fontSize="16" fontWeight="bold" fill={color} fontFamily="Arial, sans-serif">
                  {frameText}
                </text>
              )}
            </svg>
          </div>
        );
      }
      case 'bold': {
        const w = size + pad * 2;
        const badgeH = frameText ? 32 : 0;
        const h = size + pad + 20 + badgeH;
        return (
          <div ref={ref} className="inline-block">
            <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="3" width={w - 6} height={h - 6} rx="12" fill="white" stroke={color} strokeWidth="5" />
              <foreignObject x={pad} y={15} width={size} height={size}>
                <div>{qrElement}</div>
              </foreignObject>
              {frameText && (
                <>
                  <rect x={w / 2 - 60} y={size + 20} width={120} height={28} rx="8" fill={color} />
                  <text x={w / 2} y={size + 39} textAnchor="middle" fontSize="14" fontWeight="bold" fill="white" fontFamily="Arial, sans-serif">
                    {frameText}
                  </text>
                </>
              )}
            </svg>
          </div>
        );
      }
      case 'circle': {
        const radius = size / 2 + 5;
        const cx = radius + 10;
        const cy = radius + 10;
        const w = (radius + 10) * 2;
        const h = w + (frameText ? textH : 0);
        return (
          <div ref={ref} className="inline-block">
            <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg">
              <rect width={w} height={h} fill="white" />
              <circle cx={cx} cy={cy} r={radius + 3} fill="none" stroke={color} strokeWidth="3" />
              <defs>
                <clipPath id="circle-clip">
                  <circle cx={cx} cy={cy} r={radius} />
                </clipPath>
              </defs>
              <foreignObject x={cx - size / 2} y={cy - size / 2} width={size} height={size} clipPath="url(#circle-clip)">
                <div>{qrElement}</div>
              </foreignObject>
              {frameText && (
                <text x={w / 2} y={w + textH - 8} textAnchor="middle" fontSize="16" fontWeight="bold" fill={color} fontFamily="Arial, sans-serif">
                  {frameText}
                </text>
              )}
            </svg>
          </div>
        );
      }
      case 'phone': {
        const phoneW = size + 40;
        const phoneH = size + 80;
        const w = phoneW + 20;
        const h = phoneH + (frameText ? textH + 10 : 10);
        const cx = w / 2;
        return (
          <div ref={ref} className="inline-block">
            <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg">
              <rect width={w} height={h} fill="white" />
              <rect x={10} y={5} width={phoneW} height={phoneH} rx="20" fill="none" stroke={color} strokeWidth="3" />
              <rect x={cx - 20} y={14} width={40} height={5} rx="2.5" fill={color} />
              <foreignObject x={30} y={35} width={size} height={size}>
                <div>{qrElement}</div>
              </foreignObject>
              <circle cx={cx} cy={phoneH - 12} r="10" fill="none" stroke={color} strokeWidth="2" />
              {frameText && (
                <text x={cx} y={phoneH + textH} textAnchor="middle" fontSize="16" fontWeight="bold" fill={color} fontFamily="Arial, sans-serif">
                  {frameText}
                </text>
              )}
            </svg>
          </div>
        );
      }
      case 'phone-dark': {
        const phoneW = size + 40;
        const phoneH = size + 80;
        const w = phoneW + 20;
        const h = phoneH + (frameText ? textH + 10 : 10);
        const cx = w / 2;
        return (
          <div ref={ref} className="inline-block">
            <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg">
              <rect width={w} height={h} fill="white" />
              <rect x={10} y={5} width={phoneW} height={phoneH} rx="20" fill={color} />
              <rect x={cx - 20} y={14} width={40} height={5} rx="2.5" fill="white" opacity="0.5" />
              <rect x={22} y={30} width={size + 16} height={size + 16} rx="4" fill="white" />
              <foreignObject x={30} y={38} width={size} height={size}>
                <div>{qrElement}</div>
              </foreignObject>
              <circle cx={cx} cy={phoneH - 12} r="10" fill="none" stroke="white" strokeWidth="2" opacity="0.7" />
              {frameText && (
                <text x={cx} y={phoneH + textH} textAnchor="middle" fontSize="16" fontWeight="bold" fill={color} fontFamily="Arial, sans-serif">
                  {frameText}
                </text>
              )}
            </svg>
          </div>
        );
      }
      case 'clipboard': {
        const boardW = size + 40;
        const boardH = size + 60 + (frameText ? textH : 0);
        const w = boardW + 10;
        const h = boardH + 25;
        const cx = w / 2;
        return (
          <div ref={ref} className="inline-block">
            <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg">
              <rect width={w} height={h} fill="white" />
              <rect x={5} y={20} width={boardW} height={boardH} rx="8" fill="white" stroke={color} strokeWidth="3" />
              <rect x={cx - 30} y={5} width={60} height={30} rx="6" fill={color} />
              <circle cx={cx} cy={15} r="6" fill="white" />
              <foreignObject x={25} y={40} width={size} height={size}>
                <div>{qrElement}</div>
              </foreignObject>
              {frameText && (
                <text x={cx} y={size + 40 + textH + 5} textAnchor="middle" fontSize="16" fontWeight="bold" fill={color} fontFamily="Arial, sans-serif">
                  {frameText}
                </text>
              )}
            </svg>
          </div>
        );
      }
      case 'tablet': {
        const tabW = size + 60;
        const tabH = size + 30;
        const w = tabW + 20;
        const h = tabH + 16;
        return (
          <div ref={ref} className="inline-block">
            <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg">
              <rect width={w} height={h} fill="white" />
              <rect x={3} y={5} width={tabW} height={tabH} rx="8" fill="none" stroke={color} strokeWidth="3" />
              <rect x={tabW + 3} y={tabH / 2 - 8} width={4} height={16} rx="2" fill={color} />
              <foreignObject x={30} y={20} width={size} height={size}>
                <div>{qrElement}</div>
              </foreignObject>
              <circle cx={14} cy={tabH / 2 + 5} r="5" fill="none" stroke={color} strokeWidth="1.5" />
            </svg>
          </div>
        );
      }
      default:
        return (
          <div ref={ref} className="bg-gray-50 rounded-xl p-3 inline-block border border-gray-100">
            {qrElement}
          </div>
        );
    }
  };

  return renderFrame();
}
