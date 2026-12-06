import { describe, expect, it } from 'vitest';
import { HELP_ARTICLES, HELP_TOPICS } from '../src/data/helpArticles';
import { UZ } from '../src/i18n/uz';
import { helpArticles, searchHelp } from '../src/pages/Help';
import { CATEGORY_LABEL, STATUS_LABEL } from '../src/pages/Support';
import { REPORT_TYPE_LABEL } from '../src/components/ReportDialog';

describe('Help Center (v6)', () => {
  it('covers the required topics', () => {
    const topics = new Set(HELP_ARTICLES.map((a) => a.topic));
    for (const t of ['lessons', 'streaks', 'hearts', 'voice', 'tutor', 'account', 'friends', 'battles', 'plans', 'support']) expect(topics.has(t as never), t).toBe(true);
    for (const id of ['unlock', 'friend-streak', 'hearts', 'tutor-fallback', 'privacy', 'friend-link', 'battle-disconnect', 'plans']) expect(HELP_ARTICLES.some((a) => a.id === id), id).toBe(true);
  });
  it('has every article, topic and label in Uzbek', () => {
    const strings = new Set<string>();
    for (const a of HELP_ARTICLES) {
      strings.add(a.q);
      for (const p of a.a) strings.add(typeof p === 'string' ? p : p.text);
      if (a.link) strings.add(a.link.label);
    }
    for (const t of HELP_TOPICS) strings.add(t.label);
    for (const m of [CATEGORY_LABEL, STATUS_LABEL, REPORT_TYPE_LABEL]) for (const v of Object.values(m)) strings.add(v);
    const missing = [...strings].filter((s) => !UZ[s]);
    expect(missing, missing.join('\n')).toEqual([]);
  });
  it('searches both languages, ignoring apostrophe variants', () => {
    const all = helpArticles(null);
    expect(searchHelp(all, 'hearts')[0].id).toBe('hearts');
    expect(searchHelp(all, 'jon')[0].id).toBe('hearts');
    expect(searchHelp(all, "do'st").map((x) => x.id)).toContain('friend-link');
    expect(searchHelp(all, 'AI offline').map((x) => x.id)).toContain('tutor-fallback');
    expect(searchHelp(all, 'xyzzy')).toEqual([]);
  });
  it('lets staff replace an article and add a new one', () => {
    const all = helpArticles([
      { id: 'hearts', en: { q: 'Hearts, explained', a: 'One.\n\nTwo.' }, uz: { q: 'Yuraklar', a: 'Bir.' } },
      { id: 'exam-week', en: { q: 'Exam week', a: 'Text' }, uz: { q: 'Imtihon haftasi', a: 'Matn' } },
    ]);
    const h = all.find((x) => x.id === 'hearts')!;
    expect(h.q.en).toBe('Hearts, explained');
    expect(h.a.en).toEqual(['One.', 'Two.']);
    expect(all.some((x) => x.id === 'exam-week')).toBe(true);
  });
});
