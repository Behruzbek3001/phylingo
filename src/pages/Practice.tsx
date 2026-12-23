import { Link } from 'react-router-dom';
import { Brain, Calculator, CalendarClock, Heart, RotateCcw, ChevronRight, BookOpen, Sigma, PencilRuler, Award, GraduationCap, FlaskConical, Swords, MessagesSquare, Hammer, Compass } from 'lucide-react';
import { useProgress } from '../state/store';
import { errorBreakdown, heartsInfo, openMistakes, recentlyMastered, reviewQueue, topicStats, type ReviewItem } from '../state/selectors';
import { MISTAKE_BATCH, PRACTICE_MODES } from '../lesson/practice';
import { ERROR_CLASS_ADVICE, ERROR_CLASS_LABEL } from '../lesson/labels';
import { RecommendationsCard } from '../components/Widgets';
import { useNow } from '../utils/hooks';
import { Piko } from '../components/Piko';
import { useT, type TFn } from '../i18n';
import { getQuestion, getLesson } from '../data/curriculum';
import { MASTERY, REVIEW_INTERVALS } from '../state/config';
import { EXPERIMENTS } from '../lab/experiments';

/** v5: everything beyond the daily lesson lives here, one tap away. */
const HUB = [
  { id: 'olympiad', to: '/practice/olympiad', icon: GraduationCap, color: '#7c3aed', title: 'Olympiad Prep', note: 'IPhO past papers, then build-up problems with hints and marking schemes' },
  { id: 'solver', to: '/solver', icon: PencilRuler, color: '#2563eb', title: 'Problem Solver', note: 'Step-by-step calculations' },
  { id: 'battle', to: '/battle', icon: Swords, color: '#dc2626', title: 'Battle Piko', note: 'Five quick questions against the computer' },
  { id: 'tutor', to: '/tutor', icon: MessagesSquare, color: '#ea580c', title: 'Ask the tutor', note: 'Explanations, hints and mistake checks' },
  { id: 'formulas', to: '/formulas', icon: Sigma, color: '#0891b2', title: 'Formula Library', note: 'Every formula with its meaning and units' },
  { id: 'create', to: '/projects', icon: Hammer, color: '#b45309', title: 'Engineering projects', note: 'Apply physics to a design problem' },
  { id: 'placement', to: '/placement', icon: Compass, color: '#4b5563', title: 'Placement test', note: 'Find the right starting point' },
] as const;

const LEVEL_LABEL = { new: 'New', learning: 'Learning', developing: 'Developing', proficient: 'Proficient', mastered: 'Mastered' } as const;

function dueText(i: ReviewItem, t: TFn) {
  return i.inDays < 0 ? t('{n} [[day|days]] overdue', { n: -i.inDays }) : i.inDays === 0 ? t('due today') : t('in {n} [[day|days]]', { n: i.inDays });
}

export function Practice() {
  const s = useProgress();
  const t = useT();
  const now = useNow();
  const hearts = heartsInfo(s, now);
  const mistakes = openMistakes(s).sort((a, b) => b.count - a.count);
  const queue = reviewQueue(s);
  const topics = topicStats(s).sort((a, b) => a.mastery - b.mastery);
  const mastered = recentlyMastered(s);
  const errors = errorBreakdown(s).filter((e) => e.cls !== 'unclassified');
  const anyDone = Object.values(s.lessons).some((l) => l.completions > 0);
  const modes = [
    { mode: 'review', icon: <CalendarClock size={24} />, color: 'var(--info)', soft: 'var(--info-soft)', disabled: !queue.due.length, meta: queue.due.length ? t('{n} [[topic|topics]] due', { n: queue.due.length }) : t('Nothing due') },
    { mode: 'mistakes', icon: <RotateCcw size={24} />, color: 'var(--danger)', soft: 'var(--danger-soft)', disabled: !mistakes.length, meta: mistakes.length ? t('{n} to fix', { n: mistakes.length }) : t('No open mistakes') },
    { mode: 'quick', icon: <Brain size={24} />, color: 'var(--primary)', soft: 'var(--primary-soft)', disabled: !anyDone, meta: anyDone ? t('Weighted to weak topics') : t('Finish a lesson to unlock') },
    { mode: 'calc', icon: <Calculator size={24} />, color: 'var(--xp)', soft: 'var(--xp-soft)', disabled: !anyDone, meta: t('Numerical problems') },
  ] as const;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{t('Practice')}</h1>
          <p className="muted">{t('Built from your own answers: what is due, what went wrong, and what to do next. Practice never costs hearts — each session earns one back.')}</p>
        </div>
        <div className="card card-tight row" style={{ gap: 10 }}>
          <div className="row" style={{ gap: 3 }}>
            {Array.from({ length: hearts.max }, (_, i) => (
              <Heart key={i} size={20} color="var(--heart)" fill={i < hearts.current ? 'var(--heart)' : 'none'} />
            ))}
          </div>
          <span className="small muted">{hearts.full ? t('Hearts full') : t('Next heart in {n} min', { n: Math.ceil(hearts.msToNext / 60000) })}</span>
        </div>
      </div>

      {/* v10: one main button, like Duolingo's Practice. It picks for the student. */}
      <section className="card practice-start" data-practice-start>
        <Piko mood="happy" pose="none" size={84} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={{ margin: 0 }}>{t('Review')}</h2>
          <p className="muted" style={{ margin: '4px 0 0' }}>
            {queue.due.length
              ? t('{n} [[lesson|lessons]] due for review', { n: queue.due.length })
              : mistakes.length
                ? t('Fix {n} of your mistakes', { n: Math.min(MISTAKE_BATCH, mistakes.length) })
                : anyDone
                  ? t('A short mix, weighted to your weaker topics')
                  : t('Finish your first level and review opens here')}
          </p>
        </div>
        {anyDone || mistakes.length ? (
          <Link to="/practice/session?mode=auto" className="btn btn-primary btn-lg practice-start-btn">
            {t('Start review')}
          </Link>
        ) : (
          <Link to="/" className="btn btn-secondary btn-lg">
            {t('Go to the path')}
          </Link>
        )}
      </section>

      <Link to="/lab" className="hub-tile practice-labs" data-hub="lab">
        <span className="hub-icon"><FlaskConical size={25} /></span>
        <span className="hub-text">
          <strong>{t('Laboratory')}</strong>
          <span className="small muted">{t('{n} interactive [[experiment|experiments]]', {n: EXPERIMENTS.length})} · {t('Guided experiment')} / {t('Free exploration')}</span>
        </span>
        <span className="btn btn-secondary">{t('Open laboratory')}</span>
        <ChevronRight size={18} className="hub-chevron" />
      </Link>

      <details className="practice-more" data-practice-more>
        <summary>
          <span>{t('More')}</span>
          <span className="small muted">{t('Choose a mode, Olympiad Prep, the Formula Library and more')}</span>
        </summary>

      <h2 className="section-title">{t('Review what you have learned')}</h2>
      <div className="grid-4">
        {modes.map((m) => {
          const meta = PRACTICE_MODES[m.mode];
          const inner = (
            <>
              <span className="stat-icon" style={{ background: m.soft, color: m.color, width: 48, height: 48 }}>
                {m.icon}
              </span>
              <h3>{t(meta.title)}</h3>
              <p className="small muted" style={{ flex: 1 }}>
                {t(meta.description)}
              </p>
              <span className="badge">{m.meta}</span>
            </>
          );
          return m.disabled ? (
            <div key={m.mode} className="card practice-card disabled" aria-disabled="true">
              {inner}
            </div>
          ) : (
            <Link key={m.mode} to={`/practice/session?mode=${m.mode}`} className="card practice-card interactive">
              {inner}
            </Link>
          );
        })}
      </div>

      <h2 className="section-title" style={{ marginTop: 24 }}>{t('More ways to practise')}</h2>
      <nav className="practice-hub" aria-label={t('More ways to practise')}>
        {HUB.map((h) => (
          <Link key={h.to} to={h.to} className="hub-tile" data-hub={h.id}>
            <span className="hub-icon" style={{ color: h.color, background: `color-mix(in srgb, ${h.color} 14%, transparent)` }}>
              <h.icon size={22} />
            </span>
            <span className="hub-text">
              <strong>{t(h.title)}</strong>
              <span className="small muted">{t(h.note, { n: EXPERIMENTS.length })}</span>
            </span>
            <ChevronRight size={18} className="hub-chevron" />
          </Link>
        ))}
      </nav>

      <div className="grid-main" style={{ marginTop: 24 }}>
        <div className="stack" style={{ gap: 20, minWidth: 0 }}>
          <div className="card">
            <div className="card-header">
              <h3>{t('Review schedule')}</h3>
              {queue.due.length > 0 && (
                <Link to="/practice/session?mode=review" className="btn btn-primary btn-sm">
                  {t('Start review')}
                </Link>
              )}
            </div>
            <p className="small muted" style={{ marginBottom: 12 }}>
              {t('Each completed lesson comes back after {a}, {b}, {c}, {d} and {e} days. A good review moves it one step along; a weak one brings it back tomorrow.', { a: REVIEW_INTERVALS[0], b: REVIEW_INTERVALS[1], c: REVIEW_INTERVALS[2], d: REVIEW_INTERVALS[3], e: REVIEW_INTERVALS[4] })}
            </p>
            {queue.due.length + queue.upcoming.length === 0 ? (
              <p className="small faint">{t('Complete a lesson and it will be scheduled for review here.')}</p>
            ) : (
              <div className="stack-sm">
                {[...queue.overdue, ...queue.dueToday, ...queue.upcoming].map((i) => (
                  <Link key={i.lessonId} to={`/practice/session?mode=lesson&lesson=${i.lessonId}`} className="rec-item">
                    <span style={{ width: 6, alignSelf: 'stretch', borderRadius: 3, background: i.color }} />
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ fontWeight: 700, display: 'block' }} className="small">
                        {t(i.title)}
                      </span>
                      <span className="tiny faint">
                        {t(i.courseTitle)} · {t('review stage {n} of {max}', { n: i.stage + 1, max: REVIEW_INTERVALS.length })}
                      </span>
                    </span>
                    <span className={`badge ${i.inDays < 0 ? 'danger' : i.inDays === 0 ? 'info' : ''}`}>{dueText(i, t)}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <div className="card-header">
              <h3>{t('Topic mastery')}</h3>
              <span className="small faint">{t('{n} [[topic|topics]] practised', { n: topics.length })}</span>
            </div>
            <p className="small muted" style={{ marginBottom: 12 }}>
              {t('Mastery combines overall accuracy (40%), your most recent answers (35%) and review stage (25%). It needs at least {n} answers to count fully.', { n: MASTERY.fullConfidenceAnswers })}
            </p>
            {topics.length ? (
              <div className="stack-sm">
                {topics.map((tp) => (
                  <Link key={tp.lessonId} to={`/practice/session?mode=lesson&lesson=${tp.lessonId}`} className="rec-item">
                    <span className="rec-icon" style={{ background: `color-mix(in srgb, ${tp.color} 15%, transparent)`, color: tp.color }}>
                      <BookOpen size={18} />
                    </span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                        <span style={{ fontWeight: 700 }} className="small">
                          {t(tp.title)}
                        </span>
                        <span className={`badge ${tp.level === 'mastered' ? 'mastered' : tp.level === 'proficient' ? 'success' : tp.level === 'learning' ? 'danger' : ''}`}>{t(LEVEL_LABEL[tp.level])}</span>
                      </span>
                      <span className="row" style={{ gap: 8, marginTop: 4 }}>
                        <span className="progress" style={{ flex: 1, height: 6 }}>
                          <span style={{ display: 'block', height: '100%', borderRadius: 'inherit', width: `${tp.mastery}%`, background: tp.color }} />
                        </span>
                        <span className="tiny faint" style={{ minWidth: 92, textAlign: 'right' }}>
                          {tp.mastery}/100 · {Math.round(tp.accuracy * 100)}% {t('accuracy')}
                        </span>
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="empty">
                <Piko mood="encouraging" size={72} />
                <p>{t('Complete your first lesson and its topic will appear here.')}</p>
                <Link to="/" className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>
                  {t('Go to lessons')}
                </Link>
              </div>
            )}
          </div>
        </div>

        <aside className="stack">
          <RecommendationsCard />
          <div className="card">
            <div className="card-header">
              <h3>{t('Your mistakes')}</h3>
              {mistakes.length > 0 && (
                <Link to="/practice/session?mode=mistakes" className="card-link">
                  {t('Review all')}
                </Link>
              )}
            </div>
            {errors.length > 0 && (
              <div className="stack-sm" style={{ marginBottom: 14 }}>
                <div className="eyebrow">{t('Most common kind of mistake')}</div>
                <div className="viz-note warn">
                  <strong>{t(ERROR_CLASS_LABEL[errors[0].cls])}</strong> ({errors[0].count}×) — {t(ERROR_CLASS_ADVICE[errors[0].cls])}
                </div>
                <div className="row-wrap" style={{ gap: 6 }}>
                  {errors.slice(1, 5).map((e) => (
                    <span key={e.cls} className="badge">
                      {t(ERROR_CLASS_LABEL[e.cls])} · {e.count}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {mistakes.length ? (
              <div className="stack-sm">
                {mistakes.slice(0, 5).map((m) => {
                  const q = getQuestion(m.questionId)?.question;
                  return (
                    <div key={m.questionId} className="mistake-item">
                      <RotateCcw size={14} />
                      <div style={{ minWidth: 0 }}>
                        <div className="small" style={{ fontWeight: 600 }}>
                          {q?.prompt}
                        </div>
                        {m.lastResponse && (
                          <div className="tiny">
                            <span style={{ color: 'var(--danger)' }}>{t('You answered')}: {m.lastResponse}</span>
                          </div>
                        )}
                        <div className="tiny faint">
                          {t(getLesson(m.lessonId)?.lesson.title ?? '')} · {t('missed {n}×', { n: m.count })}
                          {m.errorClass && m.errorClass !== 'unclassified' ? ` · ${t(ERROR_CLASS_LABEL[m.errorClass])}` : ''}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="small muted">{t('No open mistakes. Questions you miss are collected here with your answer and the kind of error.')}</p>
            )}
          </div>
          {mastered.length > 0 && (
            <div className="card">
              <h3 className="row" style={{ gap: 8, marginBottom: 10 }}>
                <Award size={18} color="var(--mastered)" /> {t('Recently mastered')}
              </h3>
              <div className="row-wrap" style={{ gap: 6 }}>
                {mastered.map((m) => (
                  <span key={m.lessonId} className="badge mastered">
                    {t(m.title)}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
      </details>
    </div>
  );
}
