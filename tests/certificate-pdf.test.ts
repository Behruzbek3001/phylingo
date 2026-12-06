import { describe, expect, it } from 'vitest';
import { buildImagePdf } from '../src/services/certificate';

/** A minimal JPEG-shaped payload: the PDF writer copies it byte for byte into a DCTDecode stream. */
const fakeJpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 4, 5, 0xff, 0xd9]);

async function bytes(b: Blob) {
  return new Uint8Array(await b.arrayBuffer());
}
const latin1 = (u: Uint8Array) => Array.from(u, (c) => String.fromCharCode(c)).join('');

describe('certificate PDF writer', () => {
  it('writes a single-page A4 landscape PDF whose cross-reference table points at every object', async () => {
    const pdf = await bytes(buildImagePdf(fakeJpeg, 2000, 1414, 'Consistency Starter — Test', new Date(Date.UTC(2026, 10, 13, 9, 5, 7))));
    const text = latin1(pdf);
    expect(text.startsWith('%PDF-1.4\n')).toBe(true);
    expect(text.trimEnd().endsWith('%%EOF')).toBe(true);
    expect(text).toContain('/MediaBox [0 0 841.89 595.28]');
    expect(text).toContain('/Width 2000 /Height 1414');
    expect(text).toContain('/Filter /DCTDecode /Length 11');
    expect(text).toContain('/CreationDate (D:20261113090507Z)');
    // Non-ASCII title characters are replaced, so the string stays valid PDF syntax.
    expect(text).toContain('/Title (Consistency Starter ? Test)');

    const startxref = Number(/startxref\n(\d+)\n%%EOF/.exec(text)![1]);
    expect(text.slice(startxref, startxref + 4)).toBe('xref');
    const entries = text.slice(startxref).split('\n').slice(3, 9);
    entries.forEach((line, i) => {
      const off = Number(line.slice(0, 10));
      expect(text.slice(off, off + `${i + 1} 0 obj`.length)).toBe(`${i + 1} 0 obj`);
    });
    // The image bytes are embedded unchanged.
    const at = text.indexOf('stream\n', text.indexOf('/DCTDecode')) + 'stream\n'.length;
    expect(Array.from(pdf.slice(at, at + fakeJpeg.length))).toEqual(Array.from(fakeJpeg));
  });
});
