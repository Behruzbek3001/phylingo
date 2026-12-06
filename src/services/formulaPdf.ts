import type { FormulaRecord } from '../data/formulas';

/**
 * v8 downloadable formula library: draws A4 pages on a canvas (so Uzbek text, Greek letters and
 * subscripts render with the device fonts) and wraps them in a small PDF. The PDF holds one JPEG
 * image per page; no library and no server is needed, and it works offline.
 */

/** A4 at 150 dpi. */
export const PAGE_W = 1240;
export const PAGE_H = 1754;
const MARGIN = 96;

/** Minimal PDF writer: one full-page JPEG per page. Pure, so it is unit-tested. */
export function jpegPagesToPdf(pages: { jpeg: Uint8Array; width: number; height: number }[], title = 'PhyLingo'): Uint8Array {
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let length = 0;
  const push = (b: Uint8Array | string) => {
    const bytes = typeof b === 'string' ? enc.encode(b) : b;
    chunks.push(bytes);
    length += bytes.length;
  };
  // Objects: 1 catalog, 2 pages, 3 info, then per page: page, content, image.
  const n = pages.length;
  const pageObj = (i: number) => 4 + i * 3;
  const object = (id: number, body: () => void) => {
    offsets[id] = length;
    push(`${id} 0 obj\n`);
    body();
    push('\nendobj\n');
  };
  push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  object(1, () => push('<< /Type /Catalog /Pages 2 0 R >>'));
  object(2, () => push(`<< /Type /Pages /Count ${n} /Kids [${pages.map((_, i) => `${pageObj(i)} 0 R`).join(' ')}] >>`));
  // Info strings in PDFDocEncoding: keep ASCII only.
  const safe = title.replace(/[^\x20-\x7E]/g, '').replace(/[()\\]/g, '');
  object(3, () => push(`<< /Title (${safe}) /Producer (PhyLingo) >>`));
  pages.forEach((p, i) => {
    // A4 in points.
    const w = 595.28;
    const h = 841.89;
    const id = pageObj(i);
    const draw = `q ${w} 0 0 ${h} 0 0 cm /Im0 Do Q`;
    object(id, () => push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Im0 ${id + 2} 0 R >> >> /Contents ${id + 1} 0 R >>`));
    object(id + 1, () => push(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`));
    object(id + 2, () => {
      push(`<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`);
      push(p.jpeg);
      push('\nendstream');
    });
  });
  const total = 4 + n * 3;
  const xref = length;
  let table = `xref\n0 ${total}\n0000000000 65535 f \n`;
  for (let id = 1; id < total; id++) table += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  push(table);
  push(`trailer\n<< /Size ${total} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  const out = new Uint8Array(length);
  let at = 0;
  for (const c of chunks) {
    out.set(c, at);
    at += c.length;
  }
  return out;
}

/** Splits "V_s / V_p" and "x^2" into runs drawn normally, lowered or raised. */
export function mathRuns(expr: string): { text: string; shift: 0 | 1 | -1 }[] {
  const out: { text: string; shift: 0 | 1 | -1 }[] = [];
  const re = /([_^])(\{[^}]*\}|\([^)]*\)|-?[A-Za-z0-9α-ωΑ-Ω₀-₉.]+)/g;
  let last = 0;
  for (const m of expr.matchAll(re)) {
    if (m.index! > last) out.push({ text: expr.slice(last, m.index), shift: 0 });
    let body = m[2];
    if (body.startsWith('{')) body = body.slice(1, -1);
    out.push({ text: body.replace(/-/g, '−'), shift: m[1] === '_' ? 1 : -1 });
    last = m.index! + m[0].length;
  }
  if (last < expr.length) out.push({ text: expr.slice(last), shift: 0 });
  return out;
}

const plain = (s: string) => s.replace(/\*\*([^*]+)\*\*/g, '$1');

export interface SheetLabels {
  title: string;
  subtitle: string;
  variables: string;
  valid: string;
  page: string; // "Page {n} of {m}"
  category: (c: string) => string;
  lesson: (title: string) => string;
}

const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif';
const INK = '#14213d';
const MUTED = '#5b6478';
const ACCENT = '#5b3fd6';

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width > width && line) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function drawMath(ctx: CanvasRenderingContext2D, expr: string, x: number, y: number, size: number) {
  let at = x;
  for (const r of mathRuns(expr)) {
    const s = r.shift ? size * 0.68 : size;
    ctx.font = `600 ${s}px ${FONT}`;
    ctx.fillText(r.text, at, y + (r.shift === 1 ? size * 0.28 : r.shift === -1 ? -size * 0.38 : 0));
    at += ctx.measureText(r.text).width;
  }
  return at - x;
}

/** Renders the formulas, grouped by category, onto as many A4 pages as needed. */
export function renderSheet(list: FormulaRecord[], labels: SheetLabels, makeCanvas: () => HTMLCanvasElement = () => document.createElement('canvas')): HTMLCanvasElement[] {
  const pages: HTMLCanvasElement[] = [];
  let ctx!: CanvasRenderingContext2D;
  let y = 0;
  const inner = PAGE_W - MARGIN * 2;
  const newPage = () => {
    const c = makeCanvas();
    c.width = PAGE_W;
    c.height = PAGE_H;
    ctx = c.getContext('2d')!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, PAGE_W, PAGE_H);
    ctx.textBaseline = 'alphabetic';
    pages.push(c);
    y = MARGIN;
    if (pages.length === 1) {
      ctx.fillStyle = ACCENT;
      ctx.font = `800 52px ${FONT}`;
      ctx.fillText(labels.title, MARGIN, y + 40);
      ctx.fillStyle = MUTED;
      ctx.font = `400 24px ${FONT}`;
      y += 84;
      for (const l of wrap(ctx, labels.subtitle, inner)) {
        ctx.fillText(l, MARGIN, y);
        y += 32;
      }
      y += 16;
    }
  };
  // Measures one formula block so it never splits across pages.
  const layout = (f: FormulaRecord) => {
    ctx.font = `400 19px ${FONT}`;
    const meaning = wrap(ctx, plain(f.meaning), inner - 24);
    ctx.font = `400 17px ${FONT}`;
    const vars = f.vars.map((v) => wrap(ctx, `${plain(v.meaning)}${v.unit ? ` [${v.unit}]` : ''}`, inner - 180));
    ctx.font = `italic 400 17px ${FONT}`;
    const valid = f.valid ? wrap(ctx, `${labels.valid}: ${plain(f.valid)}`, inner - 24) : [];
    const h = 34 + 70 + meaning.length * 25 + 6 + vars.reduce((a, v) => a + v.length * 23 + 3, 0) + (valid.length ? 8 + valid.length * 23 : 0) + 26;
    return { meaning, vars, valid, h };
  };
  newPage();
  let category = '';
  for (const f of list) {
    const block = layout(f);
    const head = f.category !== category ? 70 : 0;
    if (y + head + block.h > PAGE_H - MARGIN) newPage();
    if (head) {
      category = f.category;
      ctx.fillStyle = ACCENT;
      ctx.font = `800 30px ${FONT}`;
      ctx.fillText(labels.category(category), MARGIN, y + 40);
      ctx.fillRect(MARGIN, y + 54, inner, 3);
      y += head;
    }
    ctx.fillStyle = INK;
    ctx.font = `700 22px ${FONT}`;
    ctx.fillText(f.name, MARGIN, y + 26);
    const nameW = ctx.measureText(f.name).width;
    ctx.fillStyle = MUTED;
    ctx.font = `400 16px ${FONT}`;
    let src = labels.lesson(f.lessonTitle);
    while (src.length > 8 && ctx.measureText(src).width > inner - nameW - 40) src = src.slice(0, -2).trimEnd() + '…';
    ctx.fillText(src, PAGE_W - MARGIN - ctx.measureText(src).width, y + 26);
    y += 34;
    ctx.fillStyle = '#f3f0ff';
    ctx.fillRect(MARGIN, y, inner, 46);
    ctx.fillStyle = INK;
    drawMath(ctx, f.expr, MARGIN + 18, y + 32, 25);
    y += 46 + 24;
    ctx.fillStyle = INK;
    ctx.font = `400 19px ${FONT}`;
    for (const l of block.meaning) {
      ctx.fillText(l, MARGIN + 12, y);
      y += 25;
    }
    y += 6;
    f.vars.forEach((v, i) => {
      ctx.fillStyle = ACCENT;
      drawMath(ctx, v.sym, MARGIN + 24, y, 18);
      ctx.fillStyle = MUTED;
      ctx.font = `400 17px ${FONT}`;
      for (const l of block.vars[i]) {
        ctx.fillText(l, MARGIN + 168, y);
        y += 23;
      }
      y += 3;
    });
    if (block.valid.length) {
      y += 8;
      ctx.fillStyle = '#8a5a00';
      ctx.font = `italic 400 17px ${FONT}`;
      for (const l of block.valid) {
        ctx.fillText(l, MARGIN + 12, y);
        y += 23;
      }
    }
    ctx.fillStyle = '#e4e7ef';
    ctx.fillRect(MARGIN, y - 6, inner, 1);
    y += 20;
  }
  pages.forEach((c, i) => {
    const g = c.getContext('2d')!;
    g.fillStyle = MUTED;
    g.font = `400 18px ${FONT}`;
    const text = labels.page.replace('{n}', String(i + 1)).replace('{m}', String(pages.length));
    g.fillText(text, PAGE_W - MARGIN - g.measureText(text).width, PAGE_H - 48);
    g.fillText('phylingo.vercel.app', MARGIN, PAGE_H - 48);
  });
  return pages;
}

const canvasJpeg = (c: HTMLCanvasElement) =>
  new Promise<Uint8Array>((resolve, reject) =>
    c.toBlob((b) => (b ? b.arrayBuffer().then((a) => resolve(new Uint8Array(a)), reject) : reject(new Error('Could not draw the page'))), 'image/jpeg', 0.8),
  );

/** Builds the PDF and starts the download. */
export async function downloadFormulaPdf(list: FormulaRecord[], labels: SheetLabels, filename: string) {
  if (document.fonts?.ready) await document.fonts.ready;
  const canvases = renderSheet(list, labels);
  const pages = [];
  for (const c of canvases) pages.push({ jpeg: await canvasJpeg(c), width: c.width, height: c.height });
  const pdf = jpegPagesToPdf(pages, labels.title);
  const url = URL.createObjectURL(new Blob([pdf as BlobPart], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return canvases.length;
}
