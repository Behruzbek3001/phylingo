import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { UZ } from '../src/i18n/uz';

/** v7: simulator controls, result labels, diagram captions and descriptions exist in Uzbek. */
function strings(): string[] {
  const out = new Set<string>();
  for (const dir of ['src/visuals', 'src/sims']) {
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.tsx'))) {
      const s = readFileSync(`${dir}/${f}`, 'utf8');
      for (const re of [/tNow\('((?:[^'\\]|\\.)+)'\)/g, /\bt\('((?:[^'\\]|\\.)+)'/g, /<Slider[^>]*?\blabel="([^"]+)"/g, /<Arrow[^>]*?\blabel="([^"]+)"/g, /<Toggle[^>]*?\blabel="([^"]+)"/g, /\{\s*label:\s*'((?:[^'\\]|\\.)+)'/g])
        for (const m of s.matchAll(re)) out.add(m[1].replace(/\\'/g, "'"));
    }
  }
  // Symbols, numbers and units stay as they are in every language.
  return [...out].filter((x) => /[a-zʻ’]{4,}/.test(x.replace(/\b(sin|cos|tan|max|min)\b/g, '')));
}

describe('simulators and diagrams in Uzbek', () => {
  it('every control label, readout, caption and description is translated', () => {
    const missing = strings().filter((x) => !UZ[x]);
    expect(missing, missing.join('\n')).toEqual([]);
  });
});
