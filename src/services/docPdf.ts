import { PAGE_H, PAGE_W, jpegPagesToPdf, mathRuns } from './formulaPdf';

/**
 * v9: a small document renderer for downloadable PDFs (the unit guidebook). Content is a list of
 * blocks; each is measured, wrapped and drawn on A4 canvases, then packed into a PDF with the same
 * image-per-page writer as the formula library, so Uzbek, Greek letters and subscripts all render
 * with the device fonts and nothing is sent to a server.
 */
export type DocBlock =
  | { kind: 'title'; text: string }
  | { kind: 'subtitle'; text: string }
  | { kind: 'heading'; text: string; sub?: string }
  | { kind: 'section'; text: string }
  | { kind: 'idea'; heading: string; body: string }
  | { kind: 'para'; text: string; italic?: boolean }
  | { kind: 'bullets'; items: string[] }
  | { kind: 'chips'; items: string[] }
  | { kind: 'formula'; name: string; expr: string; vars: { sym: string; text: string }[]; note?: string }
  | { kind: 'rule' };

const MARGIN = 96;
const INNER = PAGE_W - MARGIN * 2;
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif';
const INK = '#14213d';
const MUTED = '#5b6478';
const ACCENT = '#5b3fd6';

/** Removes the app's light markup: **bold**, $math$ and underscores used for subscripts stay readable. */
export const plainText = (s: string) => s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\$([^$]+)\$/g, '$1');

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
  const out: string[] = [];
  for (const para of text.split('\n')) {
    let line = '';
    for (const w of para.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${w}` : w;
      if (ctx.measureText(next).width > width && line) {
        out.push(line);
        line = w;
      } else line = next;
    }
    if (line) out.push(line);
  }
  return out;
}

function drawMath(ctx: CanvasRenderingContext2D, expr: string, x: number, y: number, size: number, weight = 600) {
  let at = x;
  for (const r of mathRuns(expr)) {
    const s = r.shift ? size * 0.68 : size;
    ctx.font = `${weight} ${s}px ${FONT}`;
    ctx.fillText(r.text, at, y + (r.shift === 1 ? size * 0.28 : r.shift === -1 ? -size * 0.38 : 0));
    at += ctx.measureText(r.text).width;
  }
  return at - x;
}

interface Laid {
  h: number;
  draw: (ctx: CanvasRenderingContext2D, y: number) => void;
}

/** Measures one block on a scratch context and returns its height and a drawing function. */
function layout(ctx: CanvasRenderingContext2D, b: DocBlock): Laid {
  const text = (font: string, color: string, lines: string[], lh: number, x = MARGIN) => (c: CanvasRenderingContext2D, y: number) => {
    c.font = font;
    c.fillStyle = color;
    lines.forEach((l, i) => c.fillText(l, x, y + lh * (i + 1) - lh * 0.25));
  };
  switch (b.kind) {
    case 'title': {
      ctx.font = `800 50px ${FONT}`;
      const lines = wrap(ctx, b.text, INNER);
      return { h: lines.length * 60 + 8, draw: text(`800 50px ${FONT}`, ACCENT, lines, 60) };
    }
    case 'subtitle': {
      ctx.font = `400 24px ${FONT}`;
      const lines = wrap(ctx, plainText(b.text), INNER);
      return { h: lines.length * 32 + 18, draw: text(`400 24px ${FONT}`, MUTED, lines, 32) };
    }
    case 'heading': {
      ctx.font = `800 32px ${FONT}`;
      const lines = wrap(ctx, b.text, INNER);
      ctx.font = `400 21px ${FONT}`;
      const sub = b.sub ? wrap(ctx, plainText(b.sub), INNER) : [];
      const h = 26 + lines.length * 40 + sub.length * 28 + 16;
      return {
        h,
        draw: (c, y) => {
          c.fillStyle = ACCENT;
          c.fillRect(MARGIN, y + 8, INNER, 4);
          text(`800 32px ${FONT}`, INK, lines, 40)(c, y + 24);
          text(`400 21px ${FONT}`, MUTED, sub, 28)(c, y + 24 + lines.length * 40);
        },
      };
    }
    case 'section': {
      return { h: 46, draw: text(`800 23px ${FONT}`, ACCENT, [b.text.toUpperCase()], 32, MARGIN) as Laid['draw'] };
    }
    case 'idea': {
      ctx.font = `700 21px ${FONT}`;
      const head = wrap(ctx, plainText(b.heading), INNER - 20);
      ctx.font = `400 20px ${FONT}`;
      const body = wrap(ctx, plainText(b.body), INNER - 20);
      return {
        h: head.length * 28 + body.length * 28 + 14,
        draw: (c, y) => {
          text(`700 21px ${FONT}`, INK, head, 28, MARGIN + 12)(c, y);
          text(`400 20px ${FONT}`, INK, body, 28, MARGIN + 12)(c, y + head.length * 28);
        },
      };
    }
    case 'para': {
      const font = `${b.italic ? 'italic ' : ''}400 20px ${FONT}`;
      ctx.font = font;
      const lines = wrap(ctx, plainText(b.text), INNER - 12);
      return { h: lines.length * 28 + 12, draw: text(font, b.italic ? MUTED : INK, lines, 28, MARGIN + 12) };
    }
    case 'bullets': {
      ctx.font = `400 20px ${FONT}`;
      const items = b.items.map((it) => wrap(ctx, plainText(it), INNER - 52));
      const h = items.reduce((a, l) => a + l.length * 28 + 6, 0) + 8;
      return {
        h,
        draw: (c, y) => {
          let at = y;
          for (const lines of items) {
            c.fillStyle = ACCENT;
            c.beginPath();
            c.arc(MARGIN + 22, at + 15, 5, 0, Math.PI * 2);
            c.fill();
            text(`400 20px ${FONT}`, INK, lines, 28, MARGIN + 40)(c, at);
            at += lines.length * 28 + 6;
          }
        },
      };
    }
    case 'chips': {
      ctx.font = `600 18px ${FONT}`;
      const rows: { x: number; w: number; t: string }[][] = [[]];
      let x = MARGIN + 12;
      for (const t of b.items) {
        const w = ctx.measureText(t).width + 28;
        if (x + w > MARGIN + INNER && rows[rows.length - 1].length) {
          rows.push([]);
          x = MARGIN + 12;
        }
        rows[rows.length - 1].push({ x, w, t });
        x += w + 10;
      }
      return {
        h: rows.length * 44 + 8,
        draw: (c, y) => {
          rows.forEach((row, i) =>
            row.forEach((chip) => {
              c.fillStyle = '#f0ecff';
              c.fillRect(chip.x, y + i * 44 + 4, chip.w, 34);
              c.fillStyle = ACCENT;
              c.font = `600 18px ${FONT}`;
              c.fillText(chip.t, chip.x + 14, y + i * 44 + 27);
            }),
          );
        },
      };
    }
    case 'formula': {
      ctx.font = `400 18px ${FONT}`;
      const vars = b.vars.map((v) => ({ sym: v.sym, lines: wrap(ctx, plainText(v.text), INNER - 200) }));
      ctx.font = `italic 400 18px ${FONT}`;
      const note = b.note ? wrap(ctx, plainText(b.note), INNER - 24) : [];
      const h = 30 + 56 + 10 + vars.reduce((a, v) => a + v.lines.length * 25 + 4, 0) + (note.length ? note.length * 25 + 8 : 0) + 16;
      return {
        h,
        draw: (c, y) => {
          c.fillStyle = MUTED;
          c.font = `400 18px ${FONT}`;
          c.fillText(plainText(b.name), MARGIN + 12, y + 22);
          c.fillStyle = '#f3f0ff';
          c.fillRect(MARGIN, y + 30, INNER, 56);
          c.fillStyle = INK;
          drawMath(c, b.expr, MARGIN + 18, y + 68, 27);
          let at = y + 30 + 56 + 10;
          for (const v of vars) {
            c.fillStyle = ACCENT;
            drawMath(c, v.sym, MARGIN + 24, at + 20, 19);
            text(`400 18px ${FONT}`, MUTED, v.lines, 25, MARGIN + 180)(c, at);
            at += v.lines.length * 25 + 4;
          }
          if (note.length) text(`italic 400 18px ${FONT}`, '#8a5a00', note, 25, MARGIN + 12)(c, at + 4);
        },
      };
    }
    case 'rule':
      return {
        h: 24,
        draw: (c, y) => {
          c.fillStyle = '#e4e7ef';
          c.fillRect(MARGIN, y + 11, INNER, 2);
        },
      };
  }
}

/** Lays the blocks out on A4 canvases. Headings stay with the block after them. */
export function renderDoc(blocks: DocBlock[], footer: { page: string; site: string }, makeCanvas: () => HTMLCanvasElement = () => document.createElement('canvas')): HTMLCanvasElement[] {
  const pages: HTMLCanvasElement[] = [];
  let ctx!: CanvasRenderingContext2D;
  let y = 0;
  const bottom = PAGE_H - MARGIN - 40;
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
  };
  newPage();
  const laid = blocks.map((b) => ({ b, l: layout(ctx, b) }));
  laid.forEach(({ b, l }, i) => {
    // Keep a heading or section title together with what follows it.
    const keep = (b.kind === 'heading' || b.kind === 'section') && laid[i + 1] ? Math.min(laid[i + 1].l.h, 200) : 0;
    if (y + l.h + keep > bottom && y > MARGIN) newPage();
    l.draw(ctx, y);
    y += l.h;
  });
  pages.forEach((c, i) => {
    const g = c.getContext('2d')!;
    g.fillStyle = MUTED;
    g.font = `400 18px ${FONT}`;
    const text = footer.page.replace('{n}', String(i + 1)).replace('{m}', String(pages.length));
    g.fillText(text, PAGE_W - MARGIN - g.measureText(text).width, PAGE_H - 48);
    g.fillText(footer.site, MARGIN, PAGE_H - 48);
  });
  return pages;
}

const canvasJpeg = (c: HTMLCanvasElement) =>
  new Promise<Uint8Array>((resolve, reject) =>
    c.toBlob((b) => (b ? b.arrayBuffer().then((a) => resolve(new Uint8Array(a)), reject) : reject(new Error('Could not draw the page'))), 'image/jpeg', 0.82),
  );

/** Saves bytes as a file download (works on desktop and mobile browsers). */
export function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 15_000);
}

/** Renders the blocks and downloads them as a PDF file. Returns the page count. */
export async function downloadDocPdf(blocks: DocBlock[], footer: { page: string; site: string }, title: string, filename: string) {
  if (document.fonts?.ready) await document.fonts.ready;
  const canvases = renderDoc(blocks, footer);
  const pages = [];
  for (const c of canvases) pages.push({ jpeg: await canvasJpeg(c), width: c.width, height: c.height });
  const pdf = jpegPagesToPdf(pages, title);
  saveBlob(new Blob([pdf as BlobPart], { type: 'application/pdf' }), filename);
  return canvases.length;
}
