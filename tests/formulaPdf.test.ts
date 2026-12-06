import { describe, expect, it } from 'vitest';
import { jpegPagesToPdf, mathRuns } from '../src/services/formulaPdf';

describe('v8 downloadable formula library', () => {
  it('writes a valid PDF with one image page per sheet page and a correct xref', () => {
    const fake = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
    const pdf = jpegPagesToPdf([{ jpeg: fake, width: 1240, height: 1754 }, { jpeg: fake, width: 1240, height: 1754 }], 'PhyLingo formula sheet');
    const text = new TextDecoder('latin1').decode(pdf);
    expect(text.startsWith('%PDF-1.4')).toBe(true);
    expect(text.trimEnd().endsWith('%%EOF')).toBe(true);
    expect(text).toContain('/Count 2');
    expect((text.match(/\/Subtype \/Image/g) || []).length).toBe(2);
    const xref = Number(/startxref\n(\d+)/.exec(text)![1]);
    expect(text.slice(xref, xref + 4)).toBe('xref');
    // Every object offset in the table points at "n 0 obj".
    const rows = text.slice(xref).split('\n').slice(3, 3 + 9);
    rows.forEach((r, i) => expect(text.startsWith(`${i + 1} 0 obj\n`, Number(r.slice(0, 10)))).toBe(true));
  });
  it('lays out subscripts and powers for the canvas', () => {
    expect(mathRuns('V_s / V_p = N_s / N_p').filter((r) => r.shift === 1).map((r) => r.text)).toEqual(['s', 'p', 's', 'p']);
    expect(mathRuns('E = m · c^2')).toEqual([{ text: 'E = m · c', shift: 0 }, { text: '2', shift: -1 }]);
    expect(mathRuns('x^{-1}')[1]).toEqual({ text: '−1', shift: -1 });
  });
});
