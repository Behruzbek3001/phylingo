import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MathExpr, MathText, _findFormulas, mathToSpeech } from '../src/components/MathText';

const html = (expr: string) => renderToStaticMarkup(createElement(MathExpr, { expr }));
const prose = (text: string) => renderToStaticMarkup(createElement(MathText, { text }));

describe('formula typesetting', () => {
  it('sets x_final and x_initial as an italic x with an upright word subscript', () => {
    const h = html('Δx = x_final − x_initial');
    expect(h).toContain('Δ<i class="mv">x</i>');
    expect(h).toContain('<i class="mv">x</i><sub class="math-sub-word">final</sub>');
    expect(h).toContain('<i class="mv">x</i><sub class="math-sub-word">initial</sub>');
    expect(h).not.toContain('_');
  });

  it('accepts LaTeX-style subscripts without showing the markup', () => {
    const h = html('\\Delta x = x_{\\text{final}} - x_{\\text{initial}}');
    expect(h).toContain('<sub class="math-sub-word">final</sub>');
    expect(h).toContain('−');
    expect(h).not.toMatch(/\\|text\{|_/);
  });

  it('keeps both minus signs and the units upright in a substitution', () => {
    const h = html('Δx = (−25 m) − (15 m)');
    expect((h.match(/−/g) ?? []).length).toBe(2);
    expect(h).toContain('<span class="math-unit">m</span>');
    expect(h).not.toContain('<i class="mv">m</i>');
  });

  it('italicises variables but not units, numbers, words or function names', () => {
    const h = html('F = m·a = 2 kg × 3 m/s² = 6 N');
    expect(h).toContain('<i class="mv">F</i>');
    expect(h).toContain('<i class="mv">m</i>');
    expect(h).toContain('<i class="mv">a</i>');
    expect(h).toContain('<span class="math-unit">kg</span>');
    expect(h).toContain('<span class="math-unit">m/s²</span>');
    expect(h).toContain('<span class="math-unit">N</span>');
    expect(html('speed = d / t')).toContain('speed = <i class="mv">d</i>');
    expect(html('y = A sin(ωt)')).toContain(' sin(');
    expect(html('KE = ½mv²')).toContain('KE = ½<i class="mv">mv</i>²');
  });

  it('single-letter and numeric subscripts', () => {
    expect(html('v_0')).toContain('<sub>0</sub>');
    expect(html('μ_k')).toContain('<sub><i class="mv">k</i></sub>');
    expect(html('a^-1')).toContain('<sup>−1</sup>');
  });
});

describe('formulas inside running text', () => {
  it('finds the formula in an explanation and stops at the sentence end', () => {
    expect(_findFormulas('Δx = −25 − 15 = −40 m. The negative sign tells us the car moved in the negative direction.')).toEqual(['Δx = −25 − 15 = −40 m']);
  });

  it('separates two formulas joined by a word', () => {
    expect(_findFormulas('A car moves along a straight road from x = 15 m to x = −25 m. What is its displacement?')).toEqual(['x = 15 m', 'x = −25 m']);
  });

  it('drops a trailing remark in brackets', () => {
    expect(_findFormulas('Δx = −40 m (40 m in the negative direction)')).toEqual(['Δx = −40 m']);
  });

  it('finds lone subscripted symbols and leaves ordinary words alone', () => {
    expect(_findFormulas('Subtract x_initial from x_final.')).toEqual(['x_initial', 'x_final']);
    expect(_findFormulas('The car has a speed of 20 m/s and keeps going.')).toEqual([]);
  });

  it('does not turn articles into variables', () => {
    expect(_findFormulas('Write a = F_net / m for a cart.')).toEqual(['a = F_net / m']);
    expect(prose('Write a = F_net / m for a cart.')).toContain('for a cart.');
  });

  it('works in Uzbek text', () => {
    expect(_findFormulas('Δx = −25 − 15 = −40 m. Manfiy ishora mashina manfiy yoʻnalishda harakatlanganini bildiradi.')).toEqual(['Δx = −25 − 15 = −40 m']);
  });

  it('never shows an underscore for a subscript', () => {
    expect(prose('Δx = x_final − x_initial; the sign shows direction.')).not.toMatch(/_/);
  });
});

describe('spoken formulas', () => {
  it('reads the displacement formula and substitution aloud', () => {
    expect(mathToSpeech('Δx = x_final − x_initial')).toBe('Change in x equals x final minus x initial');
    expect(mathToSpeech('Δx = (−25 m) − (15 m)')).toBe('Change in x equals minus 25 metres minus 15 metres');
    expect(mathToSpeech('F = 2 kg × 3 m/s² = 6 N')).toBe('F equals 2 kilograms times 3 metres per second squared equals 6 newtons');
  });
});

describe('formula edge cases from the curriculum', () => {
  it('does not swallow the word before a bracket', () => {
    expect(_findFormulas('A car (C_D = 0.30, A = 2.2 m²) at 30 m/s feels drag.')).toEqual(['C_D = 0.30', 'A = 2.2 m²']);
  });
  it('keeps named quantities with their formula', () => {
    expect(_findFormulas('E = −KE for a circular orbit.')).toEqual(['E = −KE']);
    expect(_findFormulas('Magnification = f_objective / f_eyepiece = 900 / 25 = 36')).toEqual(['Magnification = f_objective / f_eyepiece = 900 / 25 = 36']);
  });
});

describe('Uzbek formulas', () => {
  it('handles ÷ and Δ before a whole word', () => {
    expect(_findFormulas('Zichlik = massa ÷ hajm = 540 ÷ 200 = 2.7 g/cm³ — alyuminiy.')).toEqual(['= 540 ÷ 200 = 2.7 g/cm³']);
    expect(_findFormulas('Qiyalik = koʻtarilish ÷ gorizontal siljish = Δvaziyat ÷ Δvaqt.')).toEqual(['= Δvaziyat ÷ Δvaqt']);
  });
  it('starts a mid-sentence formula at the relation', () => {
    expect(_findFormulas('Arximed kuchi = ρ_suyuqlik V_botgan g')).toEqual(['= ρ_suyuqlik V_botgan g']);
    expect(_findFormulas('Fizik kattalik = son qiymati × birlik.')).toEqual([]);
  });
});

describe('Uzbek subscripts', () => {
  it('keeps a whole Uzbek word in the subscript', () => {
    const h = html('Δx = x_oxirgi − x_boshlangʻich');
    expect(h).toContain('<sub class="math-sub-word">boshlangʻich</sub>');
    expect(h).not.toContain('_');
  });
});
