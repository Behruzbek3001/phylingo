import { describe, expect, it } from 'vitest';
import { PIKO_LOOKS, nextLook } from '../src/components/pikoPoses';
import { proseToSpeech, mathToSpeech } from '../src/components/MathText';
import { splitSentences } from '../src/services/narration';

describe('Piko looks rotate per context', () => {
  it('the next visit shows a different variant when one exists, and wraps around', () => {
    const mem = new Map<string, string>();
    const r = (k: string) => mem.get(k) ?? null;
    const w = (k: string, v: string) => void mem.set(k, v);
    const seen = [nextLook('home', r, w), nextLook('home', r, w), nextLook('home', r, w), nextLook('home', r, w)];
    expect(seen[0]).not.toEqual(seen[1]);
    expect(seen[1]).not.toEqual(seen[2]);
    expect(seen[3]).toEqual(seen[0]);
    // A context with one variant keeps it.
    expect(nextLook('welcome', r, w)).toEqual(nextLook('welcome', r, w));
  });
  it('every context keeps the same character: only moods and poses vary', () => {
    for (const looks of Object.values(PIKO_LOOKS)) expect(looks.length).toBeGreaterThan(0);
    expect(PIKO_LOOKS.lab.some((l) => l.pose === 'goggles')).toBe(true);
    expect(PIKO_LOOKS.olympiad.every((l) => l.pose === 'notebook')).toBe(true);
    expect(PIKO_LOOKS.milestone[0].mood).toBe('celebrating');
    expect(PIKO_LOOKS.completion.every((l) => l.mood !== 'celebrating')).toBe(true);
  });
});

describe('Piko speaks units and math in the learner’s language', () => {
  it('English and Uzbek unit and operator words', () => {
    expect(proseToSpeech('a = 9.8 m/s² downwards', 'en')).toContain('9.8 metres per second squared');
    expect(proseToSpeech('a = 9.8 m/s² pastga', 'uz')).toContain('9.8 metr taqsim sekund kvadrat');
    expect(proseToSpeech('Δx = 40 m', 'uz')).toBe('oʻzgarish x teng 40 metr');
    expect(mathToSpeech('F = m × a', { F: 'kuch', m: 'massa', a: 'tezlanish' }, 'uz')).toBe('Kuch teng massa karra tezlanish');
    expect(mathToSpeech('F = m × a', { F: 'force', m: 'mass', a: 'acceleration' }, 'en')).toBe('Force equals mass times acceleration');
  });
  it('sentences with formulas are marked for slower reading, questions for a pause', () => {
    const s = splitSentences('The ruler balances. What happens if we double the distance? F = 20 N.', 'en');
    expect(s.map((x) => [x.math, x.question])).toEqual([[false, false], [false, true], [true, false]]);
  });
});
