import {Subjects,Credits,photo} from '../sims/Guide'
import { Explorations } from '../sims/Explorations';
import { useMemo, useState } from 'react';
import { labPassed } from '../state/selectors';
import { Link } from 'react-router-dom';
import { Check, Clock, Search, FlaskConical, Sparkles } from 'lucide-react';
import { EXPERIMENTS, LAB_CATEGORIES } from '../lab/experiments';
import type { ExperimentDef } from '../lab/types';
import { useProgress } from '../state/store';
import { experimentsCompleted, weakestTopics, SIM_FOR_LESSON } from '../state/selectors';

import { useT } from '../i18n';
import { getLesson } from '../data/curriculum';

const DIFFICULTY = ['', 'Introductory', 'Intermediate', 'Advanced'];
type Status = 'not-started' | 'in-progress' | 'completed';
const STATUS_LABEL: Record<Status, string> = { 'not-started': 'Not started', 'in-progress': 'In progress', completed: 'Completed' };

export function Lab() {
  const s = useProgress();
  const t = useT();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [difficulty, setDifficulty] = useState(0);
  const [status, setStatus] = useState<'all' | Status>('all');
  const done = experimentsCompleted(s);
  // Completed means the guided experiment was finished; in progress means the student has worked with the
  // simulation (or recorded data) without finishing. Opening a page alone does not count.
  const statusOf = (id: string): Status => (labPassed(s.experiments[id]) ? 'completed' : (s.experiments[id]?.completions ?? 0) > 0 || s.simsExplored[id] ? 'in-progress' : 'not-started');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXPERIMENTS.filter((e) => {
      if (category !== 'all' && e.category !== category) return false;
      if (difficulty && e.difficulty !== difficulty) return false;
      if (status !== 'all' && statusOf(e.id) !== status) return false;
      if (!q) return true;
      const hay = [e.title, t(e.title), e.tagline, t(e.tagline), e.category, t(e.category), e.objective, ...e.relatedLessons.map((id) => getLesson(id)?.lesson.title ?? ''), ...e.formulas.map((f) => f.expr)].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }, [query, category, difficulty, status, s.experiments, s.simsExplored, t]);

  // Featured: an experiment that supports the student's weakest topic, else the first one not yet completed.
  const featured = useMemo(() => {
    const weak = weakestTopics(s, 3).map((w) => SIM_FOR_LESSON[w.lessonId]).find((id) => id && !(s.experiments[id]?.completions ?? 0));
    return EXPERIMENTS.find((e) => e.id === weak) ?? EXPERIMENTS.find((e) => !e.tier && !(s.experiments[e.id]?.completions ?? 0)) ?? EXPERIMENTS[0];
  }, [s]);
  const recent = s.labRecent.map((id) => EXPERIMENTS.find((e) => e.id === id)).filter((e): e is ExperimentDef => !!e).slice(0, 4);
  const filtering = query || category !== 'all' || difficulty || status !== 'all';

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{t('Laboratory')}</h1>
          <p className="muted">{t('Predict, experiment, measure, analyse, conclude. Every number comes from the physics model, not from a script.')}</p>
        </div>
        <span className="badge primary" style={{ fontSize: '0.85rem', padding: '6px 12px' }}>
          <FlaskConical size={14} /> {t('{done} of {total} experiments completed', { done, total: EXPERIMENTS.length })}
        </span>
      </div>

      {!filtering && <Subjects list={EXPERIMENTS} choose={setCategory} />}
      {!filtering && <Explorations />}
      <Credits />
      {!filtering && (
        <Link to={`/lab/${featured.id}`} className="featured-lab" style={{ ['--sim' as string]: featured.color }}>
          <div className="featured-thumb">
            <img src={photo(featured).src} alt={photo(featured).caption} style={{width:"100%",height:104,borderRadius:12,objectFit:"cover"}} />
          </div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <div className="eyebrow row" style={{ gap: 6 }}>
              <Sparkles size={14} /> {t('Suggested experiment')}
            </div>
            <h2 style={{ margin: '4px 0' }}>{t(featured.title)}</h2>
            <p className="muted">{t(featured.objective)}</p>
          </div>
          <span className="btn btn-primary">{t('Open experiment')}</span>
        </Link>
      )}

      {!filtering && recent.length > 0 && (
        <section style={{ marginTop: 24 }}>
          <h3 style={{ marginBottom: 10 }}>{t('Recently opened')}</h3>
          <div className="row-wrap">
            {recent.map((e) => (
              <Link key={e.id} to={`/lab/${e.id}`} className="chip-link" style={{ ['--sim' as string]: e.color }}>
                <span className="chip-dot" /> {t(e.title)}
                {labPassed(s.experiments[e.id]) && <Check size={14} color="var(--success)" />}
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="card filters" style={{ marginTop: 24 }}>
        <div className="search-field">
          <Search size={18} />
          <input className="input" type="search" placeholder={t('Search experiments, topics or formulas')} value={query} onChange={(e) => setQuery(e.target.value)} aria-label={t('Search experiments')} />
        </div>
        <div className="row-wrap">
          <button className={`chip ${category === 'all' ? 'active' : ''}`} onClick={() => setCategory('all')}>
            {t('All topics')}
          </button>
          {LAB_CATEGORIES.map((c) => (
            <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {t(c)} <span className="faint">{EXPERIMENTS.filter((e) => e.category === c).length}</span>
            </button>
          ))}
        </div>
        <div className="row-wrap">
          <div className="segmented">
            {[0, 1, 2, 3].map((d) => (
              <button key={d} className={difficulty === d ? 'active' : ''} onClick={() => setDifficulty(d)}>
                {d === 0 ? t('Any level') : t(DIFFICULTY[d])}
              </button>
            ))}
          </div>
          <div className="segmented">
            {(['all', 'not-started', 'in-progress', 'completed'] as const).map((v) => (
              <button key={v} className={status === v ? 'active' : ''} onClick={() => setStatus(v)}>
                {t(v === 'all' ? 'Any status' : STATUS_LABEL[v])}
              </button>
            ))}
          </div>
        </div>
      </div>

      {list.length ? (
        <div className="grid-3" style={{ marginTop: 16 }}>
          {list.map((e) => {
            const rec = s.experiments[e.id];
            const st = statusOf(e.id);
            return (
              <Link key={e.id} to={`/lab/${e.id}`} className="card interactive sim-card" style={{ ['--sim' as string]: e.color }}>
                <img src={photo(e).src} loading="lazy" alt={photo(e).caption} style={{width:"100%",height:145,objectFit:e.id==="hooke"?"contain":"cover",borderRadius:12}} />
                <div className="row-wrap" style={{ gap: 6 }}>
                  <span className="badge" style={{ background: `color-mix(in srgb, ${e.color} 14%, transparent)`, color: e.color }}>
                    {t(e.category)}
                  </span>
                  {e.tier && (
                    <span className="badge warning" data-tier={e.tier}>
                      {e.tier === 'pro' ? t('Pro extension') : t('Plus extension')}
                    </span>
                  )}
                  {e.isNew && st === 'not-started' && <span className="badge xp">{t('New')}</span>}
                  {st === 'completed' ? (
                    <span className="badge success">
                      <Check size={12} /> {t('Completed')} · {Math.round((rec?.bestScore ?? 0) * 100)}%
                    </span>
                  ) : st === 'in-progress' ? (
                    <span className="badge info">{t('In progress')}</span>
                  ) : (
                    <span className="badge">{t('Not started')}</span>
                  )}
                </div>
                <h3>{t(e.title)}</h3>
                <p className="small muted clamp-3" style={{ flex: 1 }} title={t(e.tagline)}>
                  {t(e.objective)}
                </p>
                <div className="row small faint" style={{ justifyContent: 'space-between' }}>
                  <span className="row" style={{ gap: 4 }}>
                    <Clock size={13} /> {t('about {n} min', { n: e.minutes })}
                  </span>
                  <span className="row" style={{ gap: 6 }} title={t(DIFFICULTY[e.difficulty])}>
                    {t(DIFFICULTY[e.difficulty])}
                    <span aria-hidden="true">
                      {[1, 2, 3].map((d) => (
                        <span key={d} className={`diff-dot ${d <= e.difficulty ? 'on' : ''}`} />
                      ))}
                    </span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="card empty" style={{ marginTop: 16 }}>
          <Search size={32} />
          <p>{t('No experiments match these filters.')}</p>
          <button className="btn btn-secondary btn-sm" style={{ marginTop: 10 }} onClick={() => (setQuery(''), setCategory('all'), setDifficulty(0), setStatus('all'))}>
            {t('Clear filters')}
          </button>
        </div>
      )}
    </div>
  );
}
