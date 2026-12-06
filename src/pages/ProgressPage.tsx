import { formatMonth, formatDuration, parseDayKey, WEEKDAY_SHORT } from '../utils/date';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Target, Zap, TrendingUp, TrendingDown, Flame, FlaskConical, Layers, Dumbbell, Snowflake, ChevronLeft, ChevronRight } from 'lucide-react';
import { useProgress } from '../state/store';
import { COURSES } from '../data/curriculum';
import { EXPERIMENTS } from '../lab/experiments';
import { courseProgress, experimentsCompleted, thisWeekDays, lessonStatus, levelInfo, monthCalendar, overallAccuracy, scoredAnswers, overallProgress, streakInfo, strongestTopics, topicStats, totalStudySeconds, unitsCompleted, unitStatus, weakestTopics, weeklyAccuracy } from '../state/selectors';
import { StatTile } from '../components/StatTile';
import { Chart } from '../components/Chart';
import { Icon } from '../components/Icon';
import { useT, useLang } from '../i18n';

type Metric = 'xp' | 'lessons' | 'minutes';

export function ProgressPage() {
  const s = useProgress();
  const t = useT();
  const lang = useLang();
  const [metric, setMetric] = useState<Metric>('xp');
  const [monthOffset, setMonthOffset] = useState(0);
  // v11: Monday to Sunday, the same week the calendar below uses.
  const week = thisWeekDays(s);
  const strong = strongestTopics(s);
  const weak = weakestTopics(s);
  const topics = topicStats(s).sort((a, b) => b.mastery - a.mastery);
  const level = levelInfo(s.xp);
  const overall = overallProgress(s);
  const units = unitsCompleted(s);
  const month = monthCalendar(s, monthOffset);
  const acc = weeklyAccuracy(s, 8);
  const accPoints = acc.map((w, i) => (w.accuracy === null ? null : ([i + 1, Math.round(w.accuracy * 100)] as [number, number]))).filter((p): p is [number, number] => p !== null);
  const value = (d: (typeof week)[number]) => (metric === 'xp' ? d.xp : metric === 'lessons' ? d.lessons : Math.round(d.seconds / 60));
  const max = Math.max(1, ...week.map(value), metric === 'xp' ? s.settings.dailyGoal : 0);
  // The optional study target (XP), not the streak requirement.
  const targetMet = (d: (typeof week)[number]) => d.xp >= s.settings.dailyGoal;
  const goalDays = week.filter(targetMet).length;
  const maxXp = Math.max(1, ...month.cells.map((c) => c?.xp ?? 0));
  const monthName = formatMonth(month.label, lang);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{t('Your progress')}</h1>
          <p className="muted">{t('Every number on this page is calculated from your own stored activity.')}</p>
        </div>
      </div>

      <div className="stats-row">
        <StatTile icon={<Zap size={22} fill="currentColor" />} value={s.xp} label={t('Total XP · level {n}', { n: level.level })} color="var(--xp)" soft="var(--xp-soft)" />
        <StatTile icon={<BookOpen size={22} />} value={`${overall.done}/${overall.total}`} label={t('Lessons completed')} color="var(--primary)" soft="var(--primary-soft)" />
        <StatTile icon={<Layers size={22} />} value={`${units.done}/${units.total}`} label={t('Units completed')} color="var(--info)" soft="var(--info-soft)" />
        <StatTile icon={<FlaskConical size={22} />} value={`${experimentsCompleted(s)}/${EXPERIMENTS.length}`} label={t('Experiments completed')} color="var(--mastered)" soft="var(--mastered-soft)" />
        <StatTile icon={<Dumbbell size={22} />} value={s.practiceSessions} label={t('Practice sessions')} color="var(--primary)" soft="var(--primary-soft)" />
        <StatTile icon={<Target size={22} />} value={scoredAnswers(s) ? `${Math.round(overallAccuracy(s) * 100)}%` : '—'} label={scoredAnswers(s) ? t('Accuracy') : t('No answers yet')} color="var(--success)" soft="var(--success-soft)" />
        <StatTile icon={<Flame size={22} />} value={`${streakInfo(s).current} / ${s.streak.longest}`} label={t('Streak (current / longest)')} color="var(--streak)" soft="var(--streak-soft)" />
        <StatTile icon={<Clock size={22} />} value={formatDuration(totalStudySeconds(s))} label={t('Time learning')} color="var(--info)" soft="var(--info-soft)" />
      </div>

      <div className="grid-main" style={{ marginTop: 24 }}>
        <div className="stack" style={{ gap: 20, minWidth: 0 }}>
          <div className="card">
            <div className="card-header" style={{ flexWrap: 'wrap' }}>
              <h3>{t('This week')}</h3>
              <div className="segmented">
                {(['xp', 'lessons', 'minutes'] as const).map((m) => (
                  <button key={m} className={metric === m ? 'active' : ''} onClick={() => setMetric(m)}>
                    {t({ xp: 'XP', lessons: 'Lessons', minutes: 'Minutes' }[m])}
                  </button>
                ))}
              </div>
            </div>
            <div className="bar-chart" role="img" aria-label={t('{metric} per day this week, Monday to Sunday', { metric: t({ xp: 'XP', lessons: 'Lessons', minutes: 'Minutes' }[metric]) })}>
              {week.map((d) => {
                const dow = (parseDayKey(d.key).getDay() + 6) % 7;
                const v = value(d);
                return (
                  <div key={d.key} className="bar-col">
                    <span className="tiny" style={{ fontWeight: 700 }}>{v || ''}</span>
                    <div className="bar-track">
                      <div style={{ height: `${(v / max) * 100}%`, background: metric === 'xp' && targetMet(d) ? 'var(--xp)' : 'var(--primary)' }} />
                      {metric === 'xp' && <div className="goal-line" style={{ bottom: `${(s.settings.dailyGoal / max) * 100}%` }} />}
                    </div>
                    <span className="tiny faint">{t(WEEKDAY_SHORT[dow])}</span>
                  </div>
                );
              })}
            </div>
            <p className="small faint" style={{ marginTop: 10 }}>
              {metric === 'xp' ? t('Optional study target reached on {n} days this week (dashed line = target, amber = reached). Your streak only needs one level a day.', { n: goalDays }) : metric === 'lessons' ? t('Lessons completed per day.') : t('Minutes of active learning per day.')}
            </p>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 style={{ textTransform: 'capitalize' }}>{monthName}</h3>
              <div className="row" style={{ gap: 4 }}>
                <button className="icon-btn sm" onClick={() => setMonthOffset(monthOffset - 1)} aria-label={t('Previous month')}>
                  <ChevronLeft size={16} />
                </button>
                <button className="icon-btn sm" onClick={() => setMonthOffset(Math.min(0, monthOffset + 1))} disabled={monthOffset === 0} aria-label={t('Next month')}>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
            <div className="calendar">
              {WEEKDAY_SHORT.map((d) => (
                <span key={d} className="tiny faint cal-head">
                  {t(d)}
                </span>
              ))}
              {month.cells.map((c, i) =>
                c ? (
                  <span key={c.key} className={`cal-cell ${c.future ? 'future' : ''} ${c.goalMet ? 'goal' : ''}`} title={`${c.key}: ${c.xp} XP`} style={c.xp ? { background: `color-mix(in srgb, var(--primary) ${20 + (c.xp / maxXp) * 70}%, var(--surface-2))`, color: c.xp / maxXp > 0.45 ? 'var(--primary-text)' : undefined } : undefined}>
                    {c.frozen && !c.xp ? <Snowflake size={12} /> : c.day}
                  </span>
                ) : (
                  <span key={`b${i}`} />
                ),
              )}
            </div>
            <div className="readouts" style={{ marginTop: 14 }}>
              <div className="readout">
                <span className="readout-label">{t('Active days')}</span>
                <span className="readout-value">{month.active}</span>
              </div>
              <div className="readout">
                <span className="readout-label">{t('Consistency')}</span>
                <span className="readout-value">{Math.round(month.consistency * 100)}%</span>
              </div>
              <div className="readout">
                <span className="readout-label">{t('Lessons')}</span>
                <span className="readout-value">{month.lessons}</span>
              </div>
              <div className="readout">
                <span className="readout-label">{t('Experiments')}</span>
                <span className="readout-value">{month.experiments}</span>
              </div>
              <div className="readout">
                <span className="readout-label">XP</span>
                <span className="readout-value">{month.xp}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>{t('Accuracy over time')}</h3>
              <span className="small faint">{t('per week, last 8 weeks')}</span>
            </div>
            {accPoints.length ? (
              <Chart width={720} series={[{ points: accPoints, color: 'var(--chart-1)' }, { points: accPoints, dots: true, color: 'var(--chart-1)' }]} xLabel={t('week (8 = this week)')} yLabel={t('accuracy (%)')} xMax={8} yMax={100} height={190} />
            ) : (
              <p className="small muted">{t('Answer some questions and your weekly accuracy will be plotted here.')}</p>
            )}
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 14 }}>{t('Courses')}</h3>
            <div className="stack">
              {COURSES.map((c) => {
                const p = courseProgress(s, c);
                const lessons = c.units.flatMap((u) => u.lessons);
                let cor = 0;
                let ans = 0;
                for (const l of lessons) {
                  cor += s.lessons[l.id]?.correct ?? 0;
                  ans += s.lessons[l.id]?.answered ?? 0;
                }
                const mastered = lessons.filter((l) => lessonStatus(s, l.id) === 'mastered').length;
                const unitsDone = c.units.filter((u) => unitStatus(s, u).allDone).length;
                return (
                  <div key={c.id} className="row" style={{ gap: 14 }}>
                    <span className="stat-icon" style={{ background: `color-mix(in srgb, ${c.color} 15%, transparent)`, color: c.color, width: 38, height: 38 }}>
                      <Icon name={c.icon} size={18} />
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
                        <strong className="small">{t(c.title)}</strong>
                        <span className="tiny faint">
                          {t('{done}/{total} lessons · {u}/{ut} units · {m} mastered', { done: p.done, total: p.total, u: unitsDone, ut: c.units.length, m: mastered })}
                          {/* v11: no figure until a lesson in the course is finished (a few answers say little). */}
                          {` · ${p.done > 0 && ans ? `${Math.round((cor / ans) * 100)}% ${t('accuracy')}` : `${t('accuracy')} —`}`}
                        </span>
                      </div>
                      <div className="progress" style={{ marginTop: 6 }}>
                        <div style={{ width: `${p.pct * 100}%`, background: c.color }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="stack">
          <div className="card">
            <h3 className="row" style={{ gap: 8, marginBottom: 12 }}>
              <TrendingUp size={18} color="var(--success)" /> {t('Strongest topics')}
            </h3>
            {strong.length ? <TopicList items={strong} /> : <p className="small muted">{t('Answer a few more questions and your strengths will show up here.')}</p>}
          </div>
          <div className="card">
            <h3 className="row" style={{ gap: 8, marginBottom: 12 }}>
              <TrendingDown size={18} color="var(--danger)" /> {t('Needs review')}
            </h3>
            {weak.length ? <TopicList items={weak} practice /> : <p className="small muted">{t('No weak spots detected yet. Keep it up!')}</p>}
          </div>
          <div className="card">
            <div className="card-header">
              <h3>{t('Topic mastery')}</h3>
              <Link to="/practice" className="card-link">
                {t('Details')}
              </Link>
            </div>
            {topics.length ? (
              <div className="stack-sm">
                {topics.slice(0, 8).map((tp) => (
                  <div key={tp.lessonId}>
                    <div className="row small" style={{ justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 600 }}>{t(tp.title)}</span>
                      <span className="faint">{tp.mastery}</span>
                    </div>
                    <div className="progress" style={{ height: 6, marginTop: 3 }}>
                      <div style={{ width: `${tp.mastery}%`, background: tp.color }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="small muted">{t('Mastery appears after you answer questions on a topic.')}</p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function TopicList({ items, practice }: { items: ReturnType<typeof strongestTopics>; practice?: boolean }) {
  const t = useT();
  return (
    <div className="stack-sm">
      {items.map((tp) => (
        <Link key={tp.lessonId} to={practice ? `/practice/session?mode=lesson&lesson=${tp.lessonId}` : `/lesson/${tp.lessonId}`} className="rec-item">
          <span style={{ width: 6, alignSelf: 'stretch', borderRadius: 3, background: tp.color }} />
          <span style={{ flex: 1 }}>
            <span style={{ fontWeight: 700, display: 'block' }} className="small">
              {t(tp.title)}
            </span>
            <span className="tiny faint">
              {t(tp.courseTitle)} · {t('{n} answers', { n: tp.answered })}
              {tp.openMistakes ? ` · ${t('{n} open mistakes', { n: tp.openMistakes })}` : ''}
            </span>
          </span>
          <strong className="small" style={{ color: tp.accuracy >= 0.8 ? 'var(--success)' : 'var(--danger)' }}>
            {Math.round(tp.accuracy * 100)}%
          </strong>
        </Link>
      ))}
    </div>
  );
}
