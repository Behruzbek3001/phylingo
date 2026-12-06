import { describe, expect, it } from 'vitest';
import { buildIndex, searchIndex } from '../src/components/SearchModal';
import { translate } from '../src/i18n';
import { fold, matchScore } from '../src/utils/search';

const en = (k: string, v?: Record<string, string | number>) => translate('en', k, v);
const uz = (k: string, v?: Record<string, string | number>) => translate('uz', k, v);

describe('bilingual search', () => {
  it('folds case and Uzbek apostrophes', () => {
    expect(fold("Do'st")).toBe(fold('Doʻst'));
    expect(fold('O‘zbek')).toBe('ozbek');
  });
  it('IPhO finds Olympiad Prep first, in either language', () => {
    for (const t of [en, uz]) {
      const r = searchIndex(buildIndex(t), 'IPhO');
      expect(r[0]?.to).toBe('/practice/olympiad');
    }
  });
  it('tezlik finds speed and velocity material from an English interface', () => {
    const r = searchIndex(buildIndex(en), 'tezlik');
    expect(r.length).toBeGreaterThan(0);
    expect(r.slice(0, 8).some((x) => /speed|velocity/i.test(x.title))).toBe(true);
  });
  it('an alias ranks just below a direct title match', () => {
    expect(matchScore('Speed and velocity', '', 'speed')).toBeGreaterThan(matchScore('Speed and velocity', '', 'tezlik'));
    expect(matchScore('Speed', '', 'xyzzy')).toBe(0);
  });
  it('“IPhO 2016 collider” opens Theory T3', () => {
    for (const t of [en, uz]) expect(searchIndex(buildIndex(t), 'IPhO 2016 collider')[0]?.to).toBe('/practice/olympiad/ipho/ipho2016-t3');
  });
});
