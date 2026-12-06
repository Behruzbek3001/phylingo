import { createPortal } from 'react-dom';
import { MathText } from './MathText';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, FlaskConical, Layers, Search, Sigma, Wrench, X } from 'lucide-react';
import { ALL_LESSONS, COURSES } from '../data/curriculum';
import { FORMULAS, formulaSlug } from '../data/formulas';
import { EXPERIMENTS } from '../lab/experiments';
import { PROBLEM_TEMPLATES } from '../data/problems';
import { translate, useT, type TFn } from '../i18n';
import { matchScore } from '../utils/search';
import { IPHO_PAPERS } from '../data/ipho';
import { Piko } from './Piko';

type Kind = 'lesson' | 'course' | 'formula' | 'lab' | 'tool';
interface Entry {
  kind: Kind;
  title: string;
  sub: string;
  to: string;
  /** Lower-cased text the query is matched against. */
  hay: string;
}

const KIND_META: Record<Kind, { label: string; icon: typeof Search }> = {
  lesson: { label: 'Lessons', icon: BookOpen },
  course: { label: 'Courses and units', icon: Layers },
  formula: { label: 'Formulas', icon: Sigma },
  lab: { label: 'Laboratory', icon: FlaskConical },
  tool: { label: 'Practice and tools', icon: Wrench },
};

function buildIndex(t: TFn): Entry[] {
  const e: Entry[] = [];
  // Matched in both languages whatever the interface language: the text, its Uzbek translation and any extra words.
  const uz = (x: string) => translate('uz', x);
  const add = (kind: Kind, title: string, sub: string, to: string, extra = '') => e.push({ kind, title, sub, to, hay: `${title} ${sub} ${extra} ${uz(title)} ${uz(sub)}` });
  for (const c of COURSES) {
    add('course', t(c.title), t('Course'), '/?course=' + c.id, `${c.title} ${c.description} ${t(c.description)}`);
    for (const u of c.units) add('course', t(u.title), `${t('Unit')} · ${t(c.title)}`, `/?course=${c.id}&unit=${u.id}`, `${u.title} ${u.description} ${t(u.description)}`);
  }
  for (const { lesson, course, unit } of ALL_LESSONS) {
    add('lesson', t(lesson.title), `${t(course.title)} · ${t(unit.title)}`, `/lesson/${lesson.id}`, `${lesson.title} ${uz(lesson.title)} ${lesson.tagline} ${uz(lesson.tagline)} ${lesson.concepts.map((c) => c.heading).join(' ')} ${(lesson.definitions ?? []).map((d) => d.term).join(' ')}`);
  }
  for (const f of FORMULAS) add('formula', f.name, `${f.expr} · ${t(f.category)}`, `/formulas/${formulaSlug(f.id)}`, `${f.category} ${f.meaning} ${f.vars.map((v) => v.meaning).join(' ')}`);
  for (const x of EXPERIMENTS) add('lab', t(x.title), `${t(x.category)} · ${t('Experiment')}`, `/lab/${x.id}`, `${x.title} ${x.category} ${x.tagline} ${t(x.tagline)} ${x.objective}`);
  for (const p of IPHO_PAPERS) add('tool', `${p.code}: ${t(p.title)}`, `IPhO ${p.year} · ${t(p.host)}`, `/practice/olympiad/ipho/${p.id}`, `IPhO ${p.year} ${p.title} ${p.code} ${p.exam} ${p.sections.map((x) => x.title).join(' ')} olympiad olimpiada`);
  add('tool', t('Olympiad Prep'), t('IPhO past papers and practice'), '/practice/olympiad', 'IPhO international physics olympiad olimpiada past papers competition');
  add('tool', t('Help Center'), t('Answers, reports and suggestions'), '/help', 'help faq support yordam savol report suggestion');
  add('tool', t('Problem Solver'), t('Step-by-step numerical problems'), '/solver', PROBLEM_TEMPLATES.map((p) => `${p.title} ${p.topic}`).join(' '));
  add('tool', t('Formula Library'), t('All formulas'), '/formulas', 'formula sheet equations');
  add('tool', t('Scheduled review'), t('Practice'), '/practice', 'spaced repetition review due');
  add('tool', t('Mistakes review'), t('Practice'), '/practice/session?mode=mistakes', 'errors wrong answers');
  add('tool', t('Smart practice'), t('Practice'), '/practice/session?mode=quick', 'adaptive quiz');
  add('tool', t('Calculation drill'), t('Practice'), '/practice/session?mode=calc', 'numerical numbers');
  add('tool', t('Laboratory'), t('All experiments'), '/lab', 'simulations experiments virtual lab');
  add('tool', t('Progress'), t('Statistics and analytics'), '/progress', 'stats charts accuracy mastery');
  add('tool', t('Settings'), t('Theme, language, daily goal, data'), '/settings', 'dark mode language export import reset uzbek');
  add('tool', t('Achievements'), t('Achievements and certificates'), '/achievements', 'badges trophies');
  add('tool', t('Certificates'), t('Achievements and certificates'), '/certificates', 'certificate award streak pdf print');
  add('tool', t('Tutor'), t('Explanations, hints and mistake checks'), '/tutor', 'ai tutor help explain hint solve mistake ask question');
  add('tool', t('Engineering projects'), t('Apply physics to a design problem'), '/projects', 'project engineering design build rocket satellite');
  add('tool', t('Daily challenge'), t('Compete'), '/challenge/daily', 'daily challenge today');
  add('tool', t('Physics battle'), t('Compete'), '/battle', 'battle duel match timed piko');
  add('tool', t('Placement test'), t('Find your level'), '/placement', 'placement test level diagnostic assessment');
  add('tool', t('Account'), t('Sign in or sign up'), '/account', 'google apple login register');
  return e;
}

/** Ranks a match: title prefix > title word > anywhere; aliases (IPhO → Olympiad, tezlik → speed) count slightly less. */
export function searchIndex(index: Entry[], query: string, filter: Kind | 'all' = 'all') {
  if (!query.trim()) return [];
  return index
    .filter((e) => filter === 'all' || e.kind === filter)
    .map((e) => ({ e, s: matchScore(`${e.title} ${translate('en', e.title)}`, e.hay, query) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 30)
    .map((x) => x.e);
}
export { buildIndex };

export function SearchModal({ onClose }: { onClose: () => void }) {
  const t = useT();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Kind | 'all'>('all');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const index = useMemo(() => buildIndex(t), [t]);

  const results = useMemo(() => searchIndex(index, query, filter), [query, filter, index]);

  useEffect(() => setActive(0), [query, filter]);
  useEffect(() => input.current?.focus(), []);
  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const open = (e: Entry) => {
    onClose();
    navigate(e.to);
  };
  const onKey = (ev: React.KeyboardEvent) => {
    if (ev.key === 'Escape') onClose();
    else if (ev.key === 'ArrowDown') (ev.preventDefault(), setActive((a) => Math.min(results.length - 1, a + 1)));
    else if (ev.key === 'ArrowUp') (ev.preventDefault(), setActive((a) => Math.max(0, a - 1)));
    else if (ev.key === 'Enter' && results[active]) open(results[active]);
  };
  // v7: suggestions in the learner's language (the search matches both languages anyway).
  const suggestions = ['Newton', t('energy'), 'λ', t('friction'), t('orbit'), 'Ohm', 'IPhO'];

  return createPortal(
    <div className="modal-backdrop search-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="search-modal" role="dialog" aria-modal="true" aria-label={t('Search')} onKeyDown={onKey}>
        <div className="search-field lg">
          <Search size={20} />
          <input ref={input} className="input" type="search" placeholder={t('Search lessons, formulas, experiments…')} value={query} onChange={(e) => setQuery(e.target.value)} aria-label={t('Search')} aria-controls="search-results" />
          <button className="icon-btn" onClick={onClose} aria-label={t('Close')}>
            <X size={18} />
          </button>
        </div>
        <div className="row-wrap" style={{ gap: 6, padding: '0 16px 10px' }}>
          {(['all', 'lesson', 'formula', 'lab', 'course', 'tool'] as const).map((k) => (
            <button key={k} className={`chip sm ${filter === k ? 'active' : ''}`} onClick={() => setFilter(k)}>
              {k === 'all' ? t('All') : t(KIND_META[k].label)}
            </button>
          ))}
        </div>
        <div className="search-results" id="search-results" ref={listRef} role="listbox">
          {!query.trim() ? (
            <div className="empty">
              <p className="small">{t('Type to search across the whole of PhyLingo.')}</p>
              <div className="row-wrap" style={{ justifyContent: 'center', marginTop: 10, gap: 6 }}>
                {suggestions.map((x) => (
                  <button key={x} className="chip sm" onClick={() => setQuery(x)}>
                    {x}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="empty">
              <Piko mood="confused" size={64} />
              <p>{t('Nothing found for “{q}”.', { q: query })}</p>
              <p className="small faint">{t('Try a shorter word, a symbol such as “F”, or remove the filter.')}</p>
            </div>
          ) : (
            results.map((e, i) => {
              const I = KIND_META[e.kind].icon;
              return (
                <button key={e.to + e.title} role="option" aria-selected={i === active} data-active={i === active} className={`search-result ${i === active ? 'active' : ''}`} onMouseEnter={() => setActive(i)} onClick={() => open(e)}>
                  <span className="rec-icon">
                    <I size={17} />
                  </span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ fontWeight: 700, display: 'block' }}>{e.title}</span>
                    <span className="small muted">{e.kind === 'formula' ? <MathText text={e.sub} /> : e.sub}</span>
                  </span>
                  <span className="badge">{t(KIND_META[e.kind].label)}</span>
                </button>
              );
            })
          )}
        </div>
        <div className="search-foot tiny faint">
          <span>↑ ↓ {t('to move')}</span>
          <span>↵ {t('to open')}</span>
          <span>Esc {t('to close')}</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
