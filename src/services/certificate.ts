import { PIKO_SVG } from '../components/Piko';

/**
 * Draws a certificate on a canvas and exports it as PDF or PNG, entirely in the browser.
 * The PDF is written by hand (one page holding the rendered image), so no PDF library is needed
 * and any name the browser can display — Latin, Cyrillic, with any diacritics — prints correctly.
 */
export interface CertificateData {
  /** e.g. "Master of Mechanics" */
  title: string;
  name: string;
  /** e.g. "for completing the course … and passing its final assessment" */
  statement: string;
  /** Extra line, e.g. "Final assessment: 87%". */
  detail?: string;
  date: string;
  serial: string;
  /**
   * v5: what kind of achievement, so each kind looks different (frame, colours and a motif), not
   * only in colour: mastery (laurel rings), consistency (a row of day marks), applied (graph paper
   * and a plotted curve), experimental (a wave trace and apparatus), olympiad (concentric orbits).
   */
  design?: CertDesign;
  labels: {
    heading: string;
    awardedTo: string;
    issued: string;
    certificateId: string;
    /** v8: the founder's signature block replaces the ID on the certificate image (the ID stays on the web page). */
    founder?: string;
    issuer: string;
    disclaimer: string;
    tagline: string;
  };
}

export type CertDesign = 'mastery' | 'consistency' | 'applied' | 'experimental' | 'olympiad';
const DESIGNS: Record<CertDesign, { frame: string; line: string; accent: string; paper: string }> = {
  mastery: { frame: '#0b1f3a', line: '#b8892b', accent: '#0f766e', paper: '#fffdf8' },
  consistency: { frame: '#9a3412', line: '#f59e0b', accent: '#c2410c', paper: '#fffaf3' },
  applied: { frame: '#1e3a8a', line: '#60a5fa', accent: '#1d4ed8', paper: '#fbfdff' },
  experimental: { frame: '#14532d', line: '#84cc16', accent: '#15803d', paper: '#fbfef8' },
  olympiad: { frame: '#3b0764', line: '#c084fc', accent: '#7e22ce', paper: '#fdfbff' },
};

/** The background motif of each design: pale, behind the text, so the certificate prints cleanly. */
function motif(ctx: CanvasRenderingContext2D, design: CertDesign, color: string) {
  ctx.save();
  ctx.globalAlpha = 0.13;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 4;
  if (design === 'consistency') {
    // A calendar row of day marks along the bottom and top.
    for (let i = 0; i < 30; i++) {
      for (const y of [238, CERT_H - 300]) {
        ctx.beginPath();
        ctx.arc(180 + i * 56.5, y, 14, 0, Math.PI * 2);
        if (i % 7 === 6) ctx.stroke();
        else ctx.fill();
      }
    }
  } else if (design === 'applied') {
    ctx.lineWidth = 1.5;
    for (let x = 120; x < CERT_W - 120; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 120);
      ctx.lineTo(x, CERT_H - 120);
      ctx.stroke();
    }
    for (let y = 120; y < CERT_H - 120; y += 40) {
      ctx.beginPath();
      ctx.moveTo(120, y);
      ctx.lineTo(CERT_W - 120, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 6;
    ctx.beginPath();
    for (let x = 140; x <= CERT_W - 140; x += 10) {
      const t = (x - 140) / (CERT_W - 280);
      const y = CERT_H - 170 - 260 * t * t;
      if (x === 140) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  } else if (design === 'experimental') {
    ctx.lineWidth = 6;
    for (const y0 of [250, CERT_H - 300]) {
      ctx.beginPath();
      for (let x = 140; x <= CERT_W - 140; x += 6) {
        const y = y0 + 34 * Math.sin((x - 140) / 46) * Math.exp(-(x - 140) / 1500);
        if (x === 140) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // A flask outline in each lower corner.
    for (const x of [230, CERT_W - 230]) {
      ctx.beginPath();
      ctx.moveTo(x - 24, CERT_H - 420);
      ctx.lineTo(x - 24, CERT_H - 360);
      ctx.lineTo(x - 80, CERT_H - 250);
      ctx.lineTo(x + 80, CERT_H - 250);
      ctx.lineTo(x + 24, CERT_H - 360);
      ctx.lineTo(x + 24, CERT_H - 420);
      ctx.stroke();
    }
  } else if (design === 'olympiad') {
    ctx.lineWidth = 3;
    for (const [x, y] of [
      [260, 330],
      [CERT_W - 260, CERT_H - 360],
    ]) {
      for (let r = 50; r <= 210; r += 40) {
        ctx.beginPath();
        ctx.ellipse(x, y, r * 1.3, r * 0.55, -0.4, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Mastery: laurel-like rings of leaves in the lower corners.
    for (const x of [250, CERT_W - 250]) {
      for (let i = 0; i < 14; i++) {
        const a = Math.PI * 0.6 + (i / 13) * Math.PI * 0.8;
        ctx.beginPath();
        ctx.ellipse(x + Math.cos(a) * 150, CERT_H - 380 + Math.sin(a) * 150, 26, 11, a + Math.PI / 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

export const CERT_W = 2000;
export const CERT_H = 1414; // A4 landscape proportions

const NAVY = '#0b1f3a';
const TEAL = '#0f766e';
const GOLD = '#b8892b';
const FONT = '"Plus Jakarta Sans", "Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif';

let pikoImage: Promise<HTMLImageElement> | null = null;
function loadPiko(): Promise<HTMLImageElement> {
  return (pikoImage ??= new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('mascot image failed to load'));
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(PIKO_SVG)}`;
  }));
}

/** Breaks text into lines no wider than maxWidth. */
function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** Shrinks the font until the text fits on one line. */
function fit(ctx: CanvasRenderingContext2D, text: string, weight: number, size: number, maxWidth: number, min = 40): number {
  let s = size;
  do {
    ctx.font = `${weight} ${s}px ${FONT}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    s -= 4;
  } while (s > min);
  return s;
}

function spaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, spacing: number) {
  // letter-spacing is not available on every canvas implementation, so space the letters by hand
  const chars = [...text];
  const width = chars.reduce((a, c) => a + ctx.measureText(c).width + spacing, -spacing);
  let cx = x - width / 2;
  ctx.textAlign = 'left';
  for (const c of chars) {
    ctx.fillText(c, cx, y);
    cx += ctx.measureText(c).width + spacing;
  }
  ctx.textAlign = 'center';
}

export async function drawCertificate(canvas: HTMLCanvasElement, d: CertificateData): Promise<void> {
  canvas.width = CERT_W;
  canvas.height = CERT_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available in this browser');
  try {
    await document.fonts?.ready;
  } catch {
    /* fall back to system fonts */
  }
  const cx = CERT_W / 2;
  const design = d.design ?? 'mastery';
  const P = DESIGNS[design];

  // Paper
  ctx.fillStyle = P.paper;
  ctx.fillRect(0, 0, CERT_W, CERT_H);
  motif(ctx, design, P.accent);
  // Borders: the design's frame, a fine line, corner brackets (a double frame for mastery)
  ctx.strokeStyle = P.frame;
  ctx.lineWidth = design === 'mastery' ? 10 : 16;
  ctx.strokeRect(54, 54, CERT_W - 108, CERT_H - 108);
  ctx.strokeStyle = P.line;
  ctx.lineWidth = 3;
  ctx.strokeRect(84, 84, CERT_W - 168, CERT_H - 168);
  if (design === 'mastery') ctx.strokeRect(94, 94, CERT_W - 188, CERT_H - 188);
  ctx.strokeStyle = P.accent;
  ctx.lineWidth = 12;
  ctx.lineCap = 'square';
  const k = 120;
  for (const [x, y, sx, sy] of [
    [110, 110, 1, 1],
    [CERT_W - 110, 110, -1, 1],
    [110, CERT_H - 110, 1, -1],
    [CERT_W - 110, CERT_H - 110, -1, -1],
  ] as const) {
    ctx.beginPath();
    ctx.moveTo(x + sx * k, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * k);
    ctx.stroke();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  // Wordmark
  ctx.font = `800 64px ${FONT}`;
  const phy = ctx.measureText('Phy').width;
  const lingo = ctx.measureText('Lingo').width;
  const mark = 62;
  const total = mark + 18 + phy + lingo;
  let x = cx - total / 2;
  ctx.fillStyle = TEAL;
  ctx.beginPath();
  ctx.roundRect(x, 196 - 52, mark, mark, 14);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(x + mark / 2, 196 - 52 + mark / 2, 21, 8.5, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#fbbf24';
  ctx.beginPath();
  ctx.ellipse(x + mark / 2, 196 - 52 + mark / 2, 21, 8.5, Math.PI / 3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x + mark / 2, 196 - 52 + mark / 2, 6, 0, Math.PI * 2);
  ctx.fill();
  x += mark + 18;
  ctx.textAlign = 'left';
  ctx.fillStyle = NAVY;
  ctx.fillText('Phy', x, 196);
  ctx.fillStyle = TEAL;
  ctx.fillText('Lingo', x + phy, 196);
  ctx.textAlign = 'center';

  // Heading
  ctx.fillStyle = design === 'mastery' ? GOLD : P.accent;
  ctx.font = `700 34px ${FONT}`;
  spaced(ctx, d.labels.heading.toUpperCase(), cx, 300, 10);

  // Title
  ctx.fillStyle = NAVY;
  const titleSize = fit(ctx, d.title, 800, 118, CERT_W - 420, 60);
  ctx.font = `800 ${titleSize}px ${FONT}`;
  ctx.fillText(d.title, cx, 446);

  // Awarded to
  ctx.fillStyle = '#4b5b6b';
  ctx.font = `500 38px ${FONT}`;
  ctx.fillText(d.labels.awardedTo, cx, 560);

  // Name
  ctx.fillStyle = P.accent;
  const nameSize = fit(ctx, d.name, 800, 104, CERT_W - 520, 52);
  ctx.font = `800 ${nameSize}px ${FONT}`;
  ctx.fillText(d.name, cx, 690);
  const nameWidth = Math.min(CERT_W - 520, Math.max(520, ctx.measureText(d.name).width + 120));
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - nameWidth / 2, 728);
  ctx.lineTo(cx + nameWidth / 2, 728);
  ctx.stroke();

  // Statement
  ctx.fillStyle = NAVY;
  ctx.font = `500 42px ${FONT}`;
  const lines = wrap(ctx, d.statement, CERT_W - 560).slice(0, 3);
  lines.forEach((line, i) => ctx.fillText(line, cx, 830 + i * 60));
  let y = 830 + lines.length * 60;
  if (d.detail) {
    ctx.fillStyle = TEAL;
    ctx.font = `700 36px ${FONT}`;
    ctx.fillText(d.detail, cx, y + 14);
    y += 60;
  }

  // Footer: date · issuer · id
  const fy = CERT_H - 250;
  const col = (label: string, value: string, px: number, mono = false) => {
    ctx.fillStyle = '#6b7a89';
    ctx.font = `600 26px ${FONT}`;
    ctx.fillText(label.toUpperCase(), px, fy);
    ctx.fillStyle = NAVY;
    ctx.font = mono ? `700 34px "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace` : `700 36px ${FONT}`;
    ctx.fillText(value, px, fy + 50);
  };
  col(d.labels.issued, d.date, 430);
  // v8: founder and signature instead of the certificate ID.
  const sx = CERT_W - 430;
  try {
    const sig = await loadSignature();
    const h = 120;
    const w = (sig.width / sig.height) * h;
    ctx.drawImage(sig, sx - w / 2, fy - h - 4, w, h);
  } catch {
    /* the name below still identifies the signer */
  }
  ctx.strokeStyle = '#9aa7b3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(sx - 190, fy + 8);
  ctx.lineTo(sx + 190, fy + 8);
  ctx.stroke();
  ctx.fillStyle = NAVY;
  ctx.font = `700 34px ${FONT}`;
  ctx.fillText(FOUNDER_NAME, sx, fy + 50);
  ctx.fillStyle = '#6b7a89';
  ctx.font = `600 24px ${FONT}`;
  ctx.fillText((d.labels.founder ?? 'Founder').toUpperCase(), sx, fy + 84);
  ctx.fillStyle = NAVY;
  ctx.font = `800 38px ${FONT}`;
  ctx.fillText(d.labels.issuer, cx, fy + 14);
  ctx.fillStyle = TEAL;
  ctx.font = `600 28px ${FONT}`;
  ctx.fillText(d.labels.tagline, cx, fy + 58);

  // Piko, small and off to the side
  try {
    const piko = await loadPiko();
    ctx.globalAlpha = 0.95;
    ctx.drawImage(piko, CERT_W - 330, 150, 170, 170);
    ctx.globalAlpha = 1;
  } catch {
    /* the certificate is complete without the mascot */
  }

  // v8: no small print on the image; the certificate page states what the certificate is.
}

export const FOUNDER_NAME = 'Nabijonov Behruzbek';
let signature: Promise<HTMLImageElement> | null = null;
function loadSignature(): Promise<HTMLImageElement> {
  signature ??= new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      signature = null;
      reject(new Error('signature'));
    };
    img.src = '/images/signature.png';
  });
  return signature;
}

const canvasBlob = (canvas: HTMLCanvasElement, type: string, quality?: number) =>
  new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not export the certificate image'))), type, quality));

export const certificatePng = (canvas: HTMLCanvasElement) => canvasBlob(canvas, 'image/png');

/** Builds a one-page A4-landscape PDF around a JPEG of the canvas. */
export async function certificatePdf(canvas: HTMLCanvasElement, title: string): Promise<Blob> {
  const jpeg = new Uint8Array(await (await canvasBlob(canvas, 'image/jpeg', 0.93)).arrayBuffer());
  return buildImagePdf(jpeg, canvas.width, canvas.height, title);
}

/** Pure PDF assembly, separated so it can be tested without a browser canvas. */
export function buildImagePdf(jpeg: Uint8Array, width: number, height: number, title: string, now = new Date()): Blob {
  const enc = new TextEncoder();
  const PW = 841.89;
  const PH = 595.28;
  const ascii = (s: string) => s.replace(/[^\x20-\x7e]/g, '?').replace(/[\\()]/g, '\\$&');
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = `D:${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
  const content = `q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
  const objects: (string | Uint8Array)[][] = [
    ['<< /Type /Catalog /Pages 2 0 R >>'],
    ['<< /Type /Pages /Kids [3 0 R] /Count 1 >>'],
    [`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`],
    [`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`, jpeg, '\nendstream'],
    [`<< /Length ${content.length} >>\nstream\n${content}\nendstream`],
    [`<< /Title (${ascii(title)}) /Producer (PhyLingo) /Creator (PhyLingo Learning Platform) /CreationDate (${stamp}) >>`],
  ];
  const parts: Uint8Array[] = [];
  let offset = 0;
  const push = (chunk: string | Uint8Array) => {
    const bytes = typeof chunk === 'string' ? enc.encode(chunk) : chunk;
    parts.push(bytes);
    offset += bytes.length;
  };
  push('%PDF-1.4\n%âãÏÓ\n');
  const offsets: number[] = [];
  objects.forEach((body, i) => {
    offsets.push(offset);
    push(`${i + 1} 0 obj\n`);
    body.forEach(push);
    push('\nendobj\n');
  });
  const xref = offset;
  push(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`);
  for (const o of offsets) push(`${String(o).padStart(10, '0')} 00000 n \n`);
  push(`trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts as BlobPart[], { type: 'application/pdf' });
}

export function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
