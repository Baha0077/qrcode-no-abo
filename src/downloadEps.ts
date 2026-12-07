export async function handleDownloadEPS(
  ref: React.RefObject<HTMLDivElement | null>,
  filename: string,
  sizeCm: number,
  fgColor: string,
  logoSrc?: string | null,
  isFrameMode?: boolean
) {
  const container = ref.current;
  if (!container) return;
  let svgElement: SVGSVGElement | null;
  if (isFrameMode) {
    // In frame mode the outer SVG is the frame decoration; we need the INNER QR SVG
    const svgs = container.querySelectorAll('svg');
    svgElement = svgs.length > 1 ? (svgs[svgs.length - 1] as SVGSVGElement) : (svgs[0] as SVGSVGElement | null);
  } else {
    svgElement = container.querySelector('svg');
  }
  if (!svgElement) return;

  const sizePt = sizeCm * 28.3465;
  const vbAttr = svgElement.getAttribute('viewBox') || '0 0 256 256';
  const viewBox = vbAttr.split(/\s+/).map(Number);
  const vbWidth = viewBox[2];
  const vbHeight = viewBox[3];
  const scale = sizePt / vbWidth;

  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    return { r, g, b };
  };
  const fg = hexToRgb(fgColor);

  const overlap = sizePt * 0.001;
  const toEpsPath = (x: number, y: number, w: number, h: number): string => {
    const epsX = x * scale;
    const epsY = sizePt - ((y + h) * scale);
    const epsW = w * scale + overlap;
    const epsH = h * scale + overlap;
    return `${epsX.toFixed(6)} ${epsY.toFixed(6)} m ${epsW.toFixed(6)} 0 rl 0 ${epsH.toFixed(6)} rl ${(-epsW).toFixed(6)} 0 rl cp`;
  };

  const moduleLines: string[] = [];
  const paths = svgElement.querySelectorAll('path');
  paths.forEach((path) => {
    const fill = path.getAttribute('fill') || '';
    if (fill.toUpperCase() === '#FFFFFF' || fill === 'white' || fill === 'none' || fill === 'transparent') return;
    const d = path.getAttribute('d');
    if (!d) return;
    const subpaths = d.split(/(?=M)/);
    for (const sp of subpaths) {
      const trimmed = sp.trim();
      if (!trimmed) continue;
      const commands = trimmed.match(/[MmLlHhVvZz][^MmLlHhVvZz]*/g);
      if (!commands) continue;
      let startX = 0, startY = 0, pw = 0, ph = 0;
      let valid = false;
      for (const cmd of commands) {
        const type = cmd[0];
        const numStr = cmd.slice(1).trim();
        if (type === 'z' || type === 'Z') { valid = true; continue; }
        if (!numStr) continue;
        const nums = numStr.split(/[\s,]+/).map(Number);
        if (type === 'M') { startX = nums[0]; startY = nums[1]; }
        else if (type === 'h' && pw === 0) { pw = nums[0]; }
        else if (type === 'H' && pw === 0) { pw = nums[0] - startX; }
        else if (type === 'v' && ph === 0) { ph = nums[0]; }
        else if (type === 'V' && ph === 0) { ph = nums[0] - startY; }
      }
      if (!valid || pw === 0 || ph === 0) continue;
      let rx = startX, ry = startY, rw = pw, rh = ph;
      if (rw < 0) { rx += rw; rw = -rw; }
      if (rh < 0) { ry += rh; rh = -rh; }
      if (rw >= vbWidth * 0.9 && rh >= vbHeight * 0.9) continue;
      moduleLines.push(toEpsPath(rx, ry, rw, rh));
    }
  });

  let logoEps = '';
  if (logoSrc) {
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = logoSrc;
      });
      const logoPixels = 256;
      const canvas = document.createElement('canvas');
      canvas.width = logoPixels;
      canvas.height = logoPixels;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, logoPixels, logoPixels);
      const aspect = img.width / img.height;
      let drawW = logoPixels, drawH = logoPixels;
      if (aspect > 1) drawH = logoPixels / aspect;
      else drawW = logoPixels * aspect;
      const drawX = (logoPixels - drawW) / 2;
      const drawY = (logoPixels - drawH) / 2;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      const imageData = ctx.getImageData(0, 0, logoPixels, logoPixels);
      const pixels = imageData.data;
      let hexData = '';
      for (let i = 0; i < pixels.length; i += 4) {
        hexData += pixels[i].toString(16).padStart(2, '0');
        hexData += pixels[i + 1].toString(16).padStart(2, '0');
        hexData += pixels[i + 2].toString(16).padStart(2, '0');
      }
      const logoSizePt = sizePt * 0.22; // EPS uses fixed 22%
      const logoX = (sizePt - logoSizePt) / 2;
      const logoY = (sizePt - logoSizePt) / 2;
      const padding = logoSizePt * 0.05;
      logoEps = `
% Logo white background
1 1 1 setrgbcolor
${(logoX - padding).toFixed(2)} ${(logoY - padding).toFixed(2)} ${(logoSizePt + padding * 2).toFixed(2)} ${(logoSizePt + padding * 2).toFixed(2)} rectfill

% Embedded logo image
gsave
${logoX.toFixed(2)} ${logoY.toFixed(2)} translate
${logoSizePt.toFixed(2)} ${logoSizePt.toFixed(2)} scale
${logoPixels} ${logoPixels} 8 [${logoPixels} 0 0 -${logoPixels} 0 ${logoPixels}]
<${hexData}>
false 3 colorimage
grestore`;
    } catch (e) {
      console.warn('Could not embed logo in EPS:', e);
    }
  }

  const epsContent = [
    '%!PS-Adobe-3.0 EPSF-3.0',
    '%%LanguageLevel: 2',
    '%%BoundingBox: 0 0 ' + Math.ceil(sizePt) + ' ' + Math.ceil(sizePt),
    '%%HiResBoundingBox: 0 0 ' + sizePt.toFixed(6) + ' ' + sizePt.toFixed(6),
    '%%Title: QR-Code ' + sizeCm + 'cm (Vector)',
    '%%Creator: qrcode-no-abo.de QR-Code Generator',
    '%%EndComments',
    '',
    '/m { moveto } def',
    '/rl { rlineto } def',
    '/cp { closepath } def',
    '/rf { rectfill } def',
    '',
    '1 1 1 setrgbcolor',
    '0 0 ' + sizePt.toFixed(6) + ' ' + sizePt.toFixed(6) + ' rf',
    '',
    fg.r.toFixed(6) + ' ' + fg.g.toFixed(6) + ' ' + fg.b.toFixed(6) + ' setrgbcolor',
    'newpath',
    ...moduleLines,
    'fill',
    '',
    ...(logoEps ? [logoEps] : []),
    '%%EOF'
  ].join('\n');

  const blob = new Blob([epsContent], { type: 'application/postscript' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
