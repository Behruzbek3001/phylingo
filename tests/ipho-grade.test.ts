import { describe, expect, it } from 'vitest';
import { IPHO_CHECKS, gradeIpho, readNumber } from '../src/data/iphoChecks';
import { IPHO_PAPERS, iphoParts } from '../src/data/ipho';
import { existsSync } from 'node:fs';
import { IPHO_PAGES } from '../src/data/iphoChecks';

const T3 = IPHO_CHECKS['ipho2016-t3'];
const g = (part: string, input: string) => gradeIpho(T3[part], input).status;

describe('IPhO 2016 automatic grading (v7)', () => {
  it('reads numbers with units, prefixes and scientific notation', () => {
    expect(readNumber('5.50 T', 'T')?.value).toBeCloseTo(5.5);
    expect(readNumber('218 ns', 's')?.value).toBeCloseTo(218e-9);
    expect(readNumber('5.13 kW', 'W')?.value).toBeCloseTo(5130);
    expect(readNumber('3.63e-11', '')?.value).toBeCloseTo(3.63e-11, 15);
    expect(readNumber('3,63 × 10⁻¹¹', '')?.value).toBeCloseTo(3.63e-11, 15);
    expect(readNumber('Δ = 3.63·10^-11', '')?.value).toBeCloseTo(3.63e-11, 15);
    expect(readNumber('5.5 kg', 'T')).toBeNull();
  });
  it('accepts the official values within the significant figures, and rejects others', () => {
    expect(g('A.2', '3.63e-11')).toBe('correct');
    expect(g('A.2', '3.6e-11')).toBe('correct');
    expect(g('A.2', '7.26e-11')).toBe('wrong');
    expect(g('A.3', '5.50 T')).toBe('correct');
    expect(g('A.3', '5.5')).toBe('correct');
    expect(g('A.3', '0.0901 T')).toBe('wrong'); // the classical (wrong) result
    expect(g('A.5', '5.13 kW')).toBe('correct');
    expect(g('A.5', '5130 W')).toBe('correct');
    expect(g('A.6', '218 ns')).toBe('correct');
    expect(g('A.6', '194 ns')).toBe('wrong'); // the classical approximation
    expect(g('B.2', '1.28 m')).toBe('correct');
    expect(g('B.2', '128 cm')).toBe('unreadable'); // only the asked unit with SI prefixes of it
  });
  it('accepts equivalent forms of an expression, never a different one', () => {
    expect(g('A.1', 'v = c*sqrt(1 - (m_p*c^2/(m_p*c^2 + V*e))^2)')).toBe('correct');
    expect(g('A.1', 'c √(1 − (m_p c²)²/(m_p c² + V e)²)')).toBe('correct');
    expect(g('A.1', 'sqrt(2*e*V/m_p)')).toBe('wrong'); // the classical result
    expect(g('B.1', 'm = p/c*sqrt(t^2*c^2/l^2 - 1)')).toBe('correct');
    expect(g('B.1', 'p*sqrt(t^2/l^2 - 1/c^2)')).toBe('correct');
    expect(g('B.1', 'p*t/l')).toBe('wrong');
    expect(g('A.4', 'a^2 q^2/(6*pi*c^3*ε0)')).toBe('correct'); // any constant factor
    expect(g('A.4', 'a*q^2/(c^3*ε0)')).toBe('wrong');
    expect(gradeIpho(T3['A.1'], 'x + y').status).toBe('unreadable');
  });
  it('checks only parts that exist, and every paper has its pages', () => {
    const t3 = IPHO_PAPERS.find((p) => p.id === 'ipho2016-t3')!;
    const ids = iphoParts(t3).map((p) => p.id);
    for (const k of Object.keys(T3)) expect(ids, k).toContain(k);
    for (const p of IPHO_PAPERS) {
      const pages = IPHO_PAGES[p.id];
      expect(pages, p.id).toBeDefined();
      for (const n of [...pages.problem, ...pages.general]) expect(existsSync(`public/ipho/2016/p${n}.webp`), `${p.id} p${n}`).toBe(true);
    }
  });
});

import { ARCHIVE_SUMMARY, IPHO_ARCHIVE } from '../src/data/iphoArchive';
describe('IPhO archive inventory 1967–2026 (v7)', () => {
  it('lists every year once, numbers the 56 olympiads and explains each gap', () => {
    expect(IPHO_ARCHIVE.map((y) => y.year)).toEqual(Array.from({ length: 60 }, (_, i) => 1967 + i));
    expect(ARCHIVE_SUMMARY.held).toBe(56);
    expect(IPHO_ARCHIVE.find((y) => y.year === 2016)?.edition).toBe(47);
    expect(IPHO_ARCHIVE.find((y) => y.year === 2026)?.edition).toBe(56);
    expect(IPHO_ARCHIVE.filter((y) => y.edition === null).map((y) => y.year)).toEqual([1973, 1978, 1980, 2020]);
    for (const y of IPHO_ARCHIVE) {
      if (y.year !== 2016) expect(y.gap, String(y.year)).toBeTruthy();
      for (const f of y.files) expect(f.url).toMatch(/^https:\/\/www\.jpho\.jp\/international\/media-download\//);
    }
    expect(IPHO_ARCHIVE.find((y) => y.year === 2016)?.inApp).toHaveLength(5);
  });
});
