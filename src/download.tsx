import { drawLogoOnCanvas } from './downloadRahmen';

// ─── Download Helpers ────────────────────────────────────────────────────────

export function handleDownloadPNG(
  ref: React.RefObject<HTMLDivElement | null>,
  filename: string,
  sizeCm: number,
  dpi: number,
  currentLogoSrc?: string | null,
  currentLogoSize?: number,
  onError?: (msg: string) => void
) {
  const container = ref.current;
  if (!container) return;
  const svgs = container.querySelectorAll('svg');
  const svgElement = svgs.length > 1 ? svgs[svgs.length - 1] : svgs[0];
  if (!svgElement) return;

  // Minimum pixel safeguard: at least `modules * 4` pixels per side
  const basePx = Math.round(sizeCm * dpi / 2.54);
  const viewBox = svgElement.getAttribute('viewBox');
  let modules = 33;
  if (viewBox) {
    const parts = viewBox.split(/\s+/);
    if (parts.length >= 4) modules = parseInt(parts[2]) || 33;
  }
  const minPx = modules * 4;
  const printPx = Math.max(basePx, minPx);

  const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;
  clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clonedSvg.setAttribute('width', String(printPx));
  clonedSvg.setAttribute('height', String(printPx));

  // Remove <image> elements - browsers won't render them when SVG is loaded as image src
  const images = clonedSvg.querySelectorAll('image');
  images.forEach(img => img.remove());

  const svgData = new XMLSerializer().serializeToString(clonedSvg);
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = printPx;
    canvas.height = printPx;
    const ctx = canvas.getContext('2d');
    if (!ctx) { URL.revokeObjectURL(url); return; }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, printPx, printPx);
    ctx.drawImage(img, 0, 0, printPx, printPx);

    // Draw logo on top if present
    if (currentLogoSrc) {
      const logoPct = (currentLogoSize || 22) / 100;
      const logoDrawSize = printPx * logoPct;
      await drawLogoOnCanvas(ctx, currentLogoSrc, printPx / 2, printPx / 2, logoDrawSize);
    }

    canvas.toBlob((blob) => {
      if (blob) {
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(downloadUrl);
      }
    }, 'image/png');
    URL.revokeObjectURL(url);
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    onError?.('Fehler beim Export');
  };
  img.src = url;
}

export function handleDownloadSVG(
  ref: React.RefObject<HTMLDivElement | null>,
  filename: string,
  sizeCm: number,
  dpi: number
) {
  const container = ref.current;
  if (!container) return;
  const svgs = container.querySelectorAll('svg');
  const svgElement = svgs.length > 1 ? svgs[svgs.length - 1] : svgs[0];
  if (!svgElement) return;

  // Minimum pixel safeguard: at least `modules * 4` pixels per side
  const basePx = Math.round(sizeCm * dpi / 2.54);
  const origViewBox = svgElement.getAttribute('viewBox');
  let modules = 33;
  if (origViewBox) {
    const parts = origViewBox.split(/\s+/);
    if (parts.length >= 4) modules = parseInt(parts[2]) || 33;
  }
  const minPx = modules * 4;
  const printPx = Math.max(basePx, minPx);

  const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;
  clonedSvg.setAttribute('width', `${sizeCm}cm`);
  clonedSvg.setAttribute('height', `${sizeCm}cm`);
  clonedSvg.setAttribute('viewBox', origViewBox || `0 0 ${printPx} ${printPx}`);
  const svgData = new XMLSerializer().serializeToString(clonedSvg);
  const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function handleDownloadJPEG(
  ref: React.RefObject<HTMLDivElement | null>,
  filename: string,
  sizeCm: number,
  dpi: number,
  currentLogoSrc?: string | null,
  currentLogoSize?: number,
  onError?: (msg: string) => void
) {
  const container = ref.current;
  if (!container) return;
  const svgs = container.querySelectorAll('svg');
  const svgElement = svgs.length > 1 ? svgs[svgs.length - 1] : svgs[0];
  if (!svgElement) return;
  const basePx = Math.round(sizeCm * dpi / 2.54);
  const viewBox = svgElement.getAttribute('viewBox');
  let modules = 33;
  if (viewBox) {
    const parts = viewBox.split(/\s+/);
    if (parts.length >= 4) modules = parseInt(parts[2]) || 33;
  }
  const minPx = modules * 4;
  const printPx = Math.max(basePx, minPx);
  const margin = Math.round(printPx * 0.04);
  const totalPx = printPx + margin * 2;
  const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;
  clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

  // Remove <image> elements - browsers won't render them when SVG is loaded as image src
  const imageEls = clonedSvg.querySelectorAll('image');
  imageEls.forEach(img => img.remove());

  clonedSvg.setAttribute('width', String(printPx));
  clonedSvg.setAttribute('height', String(printPx));
  const svgData = new XMLSerializer().serializeToString(clonedSvg);
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = totalPx;
    canvas.height = totalPx;
    const ctx = canvas.getContext('2d');
    if (!ctx) { URL.revokeObjectURL(url); return; }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, totalPx, totalPx);
    ctx.drawImage(img, margin, margin, printPx, printPx);

    // Draw logo on top if present
    if (currentLogoSrc) {
      const logoPct = (currentLogoSize || 22) / 100;
      const logoDrawSize = printPx * logoPct;
      const centerX = margin + printPx / 2;
      const centerY = margin + printPx / 2;
      await drawLogoOnCanvas(ctx, currentLogoSrc, centerX, centerY, logoDrawSize);
    }

    canvas.toBlob((blob) => {
      if (blob) {
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(downloadUrl);
      }
    }, 'image/jpeg', 1.0);
    URL.revokeObjectURL(url);
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    onError?.('Fehler beim Export');
  };
  img.src = url;
}

export function handleDownloadFrameJPEG(
  ref: React.RefObject<HTMLDivElement | null>,
  filename: string,
  scaleFactor: number,
  currentLogoSrc?: string | null,
  currentLogoSize?: number,
  onError?: (msg: string) => void
) {
  const container = ref.current;
  if (!container) return;

  const allSvgs = container.querySelectorAll('svg');
  const outerSvg = container.querySelector(':scope > svg') as SVGSVGElement | null || (allSvgs.length > 0 ? allSvgs[0] : null);
  if (!outerSvg) return;

  const innerQrSvg = allSvgs.length > 1 ? allSvgs[allSvgs.length - 1] : null;

  const clonedSvg = outerSvg.cloneNode(true) as SVGSVGElement;
  const origW = parseFloat(outerSvg.getAttribute('width') || '300');
  const origH = parseFloat(outerSvg.getAttribute('height') || '300');
  const pw = Math.round(origW * scaleFactor);
  const ph = Math.round(origH * scaleFactor);
  clonedSvg.setAttribute('width', String(pw));
  clonedSvg.setAttribute('height', String(ph));

  // Replace foreignObject elements with embedded SVG content
  const foreignObjects = clonedSvg.querySelectorAll('foreignObject');
  foreignObjects.forEach(fo => {
    if (innerQrSvg) {
      const foX = parseFloat(fo.getAttribute('x') || '0');
      const foY = parseFloat(fo.getAttribute('y') || '0');
      const foW = parseFloat(fo.getAttribute('width') || '256');
      const foH = parseFloat(fo.getAttribute('height') || '256');

      const qrClone = innerQrSvg.cloneNode(true) as SVGSVGElement;
      const qrImages = qrClone.querySelectorAll('image');
      qrImages.forEach(imgEl => imgEl.remove());

      const nestedSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      nestedSvg.setAttribute('x', String(foX));
      nestedSvg.setAttribute('y', String(foY));
      nestedSvg.setAttribute('width', String(foW));
      nestedSvg.setAttribute('height', String(foH));
      const vb = qrClone.getAttribute('viewBox') || `0 0 ${foW} ${foH}`;
      nestedSvg.setAttribute('viewBox', vb);

      while (qrClone.firstChild) {
        nestedSvg.appendChild(qrClone.firstChild);
      }

      const clipPath = fo.getAttribute('clip-path');
      if (clipPath) {
        nestedSvg.setAttribute('clip-path', clipPath);
      }

      fo.parentNode?.replaceChild(nestedSvg, fo);
    } else {
      fo.remove();
    }
  });

  const svgData = new XMLSerializer().serializeToString(clonedSvg);
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = pw;
    canvas.height = ph;
    const ctx = canvas.getContext('2d');
    if (!ctx) { URL.revokeObjectURL(url); return; }
    // JPEG has no transparency - fill with white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, pw, ph);
    ctx.drawImage(img, 0, 0, pw, ph);

    // Draw logo on top if present - position over QR area
    if (currentLogoSrc && innerQrSvg) {
      const foEl = outerSvg.querySelector('foreignObject');
      const foX = foEl ? parseFloat(foEl.getAttribute('x') || '0') : 0;
      const foY = foEl ? parseFloat(foEl.getAttribute('y') || '0') : 0;
      const foW = foEl ? parseFloat(foEl.getAttribute('width') || '256') : 256;
      const foH = foEl ? parseFloat(foEl.getAttribute('height') || '256') : 256;

      const logoPct = (currentLogoSize || 22) / 100;
      const logoDrawSize = foW * logoPct * scaleFactor;
      const qrCenterX = (foX + foW / 2) * scaleFactor;
      const qrCenterY = (foY + foH / 2) * scaleFactor;

      await drawLogoOnCanvas(ctx, currentLogoSrc, qrCenterX, qrCenterY, logoDrawSize);
    }

    canvas.toBlob((blob) => {
      if (blob) {
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(downloadUrl);
      }
    }, 'image/jpeg', 1.0);
    URL.revokeObjectURL(url);
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    onError?.('Fehler beim Export');
  };
  img.src = url;
}
