import { lessonAvailability } from '../state/daily';
import { resetTime } from '../utils/date';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Crown, Lock, Play, Star, BookOpen, FlaskConical, Clock, ChevronDown, BookMarked, Zap, Gift, PackageOpen, Flag, Trophy } from 'lucide-react';
import type { Course, LessonStatus, Unit } from '../types';
import { actions, useProgress } from '../state/store';
import { sounds } from '../utils/sound';
import { lessonStatus, SIM_FOR_LESSON, unitStatus, type UnitActivityStatus } from '../state/selectors';
import { previousLessonInCourse } from '../data/curriculum';
import { masteryScore } from '../state/mastery';
import { getExperiment } from '../lab/experiments';
import { useT } from '../i18n';
import { lessonLevelProgress, levelMinutes } from '../lesson/buildSteps';
import { CHALLENGE_PASS_ACCURACY, XP } from '../state/config';

const STATUS_LABEL: Record<LessonStatus, string> = { locked: 'Locked', available: 'Start', 'in-progress': 'Continue', completed: 'Completed', mastered: 'Mastered' };

/** Zig-zag path of lesson nodes, grouped by unit, each unit ending with its review and challenge. */
export function LearningPath({ course, focusUnit }: { course: Course; focusUnit?: string | null }) {
  const progress = useProgress();
  const navigate = useNavigate();
  const t = useT();
  const [open, setOpen] = useState<string | null>(null);
  const nodeRefs = useRef(new Map<string, HTMLButtonElement>());
  // Closing the details returns focus to the lesson that opened them.
  const close = () => {
    const id = open;
    setOpen(null);
    if (id) requestAnimationFrame(() => nodeRefs.current.get(id)?.focus());
  };
  const current = course.units.flatMap((u) => u.lessons).find((l) => ['in-progress', 'available'].includes(lessonStatus(progress, l.id)))?.id;
  // Only the unit the learner is working in starts open, so a course is never one endless list.
  const currentUnit = course.units.find((u) => u.lessons.some((l) => l.id === current))?.id ?? course.units[0]?.id;
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(currentUnit ? [currentUnit] : []));
  const toggle = (id: string) => setExpanded((cur) => {
    const next = new Set(cur);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  });
  // v10: Home opens at the lesson to do next, not at the top of the course.
  useEffect(() => {
    if (focusUnit || !current) return;
    const id = requestAnimationFrame(() => nodeRefs.current.get(current)?.scrollIntoView({ block: 'center' }));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id]);
  // A unit opened from search is expanded and brought into view.
  useEffect(() => {
    if (!focusUnit || !course.units.some((u) => u.id === focusUnit)) return;
    setExpanded((cur) => new Set([...cur, focusUnit]));
    requestAnimationFrame(() => document.getElementById(`unit-section-${focusUnit}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }));
  }, [focusUnit, course]);
  let n = 0;
  return (
    <div className="path">
      {course.units.map((unit, ui) => {
        const us = unitStatus(progress, unit);
        const sims = [...new Set(unit.lessons.map((l) => SIM_FOR_LESSON[l.id]).filter(Boolean))].map((id) => getExperiment(id)).filter(Boolean);
        const isExpanded = expanded.has(unit.id);
        if (!isExpanded) n += unit.lessons.length;
        return (
          <section key={unit.id} id={`unit-section-${unit.id}`} className="path-unit" aria-label={t(unit.title)}>
            <header className="unit-banner" style={{ ['--unit' as string]: course.color }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="eyebrow" style={{ color: 'inherit', opacity: 0.85 }}>
                  {t('Unit {n}', { n: ui + 1 })} · {t('{done} of {total} lessons', { done: us.done, total: us.total })}
                </div>
                <h3>{t(unit.title)}</h3>
                <p className="small">{t(unit.description)}</p>
              </div>
              <div className="stack-sm" style={{ alignItems: 'flex-end' }}>
                {us.mastered ? (
                  <span className="badge mastered">
                    <Crown size={12} /> {t('Unit mastered')}
                  </span>
                ) : us.allDone ? (
                  <span className="badge success">{t('Lessons done')}</span>
                ) : null}
                <button className="btn btn-secondary btn-sm unit-guide" onClick={() => navigate(`/guide/${unit.id}`)} data-unit-guide={unit.id}>
                  <BookMarked size={15} /> {t('Guidebook')}
                </button>
                <button className="btn btn-ghost btn-sm unit-toggle" onClick={() => toggle(unit.id)} aria-expanded={isExpanded} aria-controls={`unit-${unit.id}`}>
                  {isExpanded ? t('Hide lessons') : t('Show lessons')} <ChevronDown size={15} style={{ transform: isExpanded ? 'rotate(180deg)' : undefined }} />
                </button>
              </div>
            </header>
            {isExpanded && (
              <div id={`unit-${unit.id}`}>
                <ol className="path-nodes">
                  {unit.lessons.map((lesson, li) => {
                    const status = lessonStatus(progress, lesson.id);
                    // v7: the same availability as Home and the lesson page (one lesson a day).
                    const avail = lessonAvailability(progress, lesson.id, status !== 'locked');
                    const tomorrowAt = avail.kind === 'tomorrow' ? resetTime(avail.unlockAt) : null;
                    const offset = [0, 1, 0, -1][n++ % 4];
                    const lp = progress.lessons[lesson.id];
                    const isOpen = open === lesson.id;
                    const lv = lessonLevelProgress(lesson, lp);
                    return (
                      <Fragment key={lesson.id}>
                      <li className={`path-row ${isOpen ? 'open' : ''}`}>
                        <div className="path-node" style={{ ['--offset' as string]: offset }}>
                          {lesson.id === current && !isOpen && (
                            <button className="start-bubble" onClick={() => navigate(`/lesson/${lesson.id}`)} data-start-bubble={lesson.id} style={{ ['--unit' as string]: course.color }}>
                              {status === 'in-progress' ? t('CONTINUE') : t('START')}
                              <span className="start-bubble-sub">
                                {t('Level {n} of {of}', { n: lv.level, of: lv.levels })} · +{lv.level < lv.levels ? XP.level : XP.lessonFirst} XP
                              </span>
                            </button>
                          )}
                          <button
                            ref={(el) => {
                              if (el) nodeRefs.current.set(lesson.id, el);
                            }}
                            className={`node node-${status} ${lesson.id === current ? 'node-current' : ''}`}
                            style={{ ['--unit' as string]: course.color }}
                            onClick={() => setOpen(isOpen ? null : lesson.id)}
                            aria-label={`${t(lesson.title)}: ${tomorrowAt ? t('Opens at {time}', { time: tomorrowAt }) : t(STATUS_LABEL[status])}`}
                            data-availability={avail.kind}
                            aria-expanded={isOpen}
                            aria-controls={isOpen ? `pop-${lesson.id}` : undefined}
                          >
                            {status === 'locked' && <Lock size={26} />}
                            {status === 'available' && <Star size={28} fill="currentColor" />}
                            {status === 'in-progress' && <Play size={28} fill="currentColor" />}
                            {status === 'completed' && <Check size={32} strokeWidth={3.5} />}
                            {status === 'mastered' && <Crown size={30} fill="currentColor" />}
                            {status === 'in-progress' && lp && (
                              <svg className="node-ring" viewBox="0 0 100 100" aria-hidden="true">
                                <circle cx="50" cy="50" r="46" pathLength={1} strokeDasharray={`${lessonLevelProgress(lesson, lp).pct} 1`} />
                              </svg>
                            )}
                          </button>
                          <span className="node-title">{t(lesson.title)}</span>
                          {tomorrowAt && (
                            <span className="node-when tiny" data-unlock-time={tomorrowAt}>
                              <Clock size={11} /> {t('Opens at {time}', { time: tomorrowAt })}
                            </span>
                          )}
                        </div>
                        {isOpen && (
                          <div id={`pop-${lesson.id}`} className="node-pop" role="region" aria-label={t(lesson.title)} onKeyDown={(e) => e.key === 'Escape' && close()}>
                            <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                              <div style={{ minWidth: 0 }}>
                                <div className="node-pop-title">{t(lesson.title)}</div>
                                <div className="small muted">{t(lesson.tagline)}</div>
                              </div>
                              <span className={`badge ${status === 'mastered' ? 'mastered' : status === 'completed' ? 'success' : status === 'locked' || tomorrowAt ? '' : 'primary'}`}>{tomorrowAt ? t('Opens at {time}', { time: tomorrowAt }) : t(STATUS_LABEL[status])}</span>
                            </div>
                            <div className="small faint row" style={{ gap: 10, flexWrap: 'wrap' }}>
                              {status !== 'completed' && status !== 'mastered' && (
                                <span className="row level-line" style={{ gap: 4 }} data-level={lv.level}>
                                  <strong>{t('Level {n} of {of}', { n: lv.level, of: lv.levels })}</strong>
                                </span>
                              )}
                              <span className="row" style={{ gap: 4 }}>
                                <Clock size={13} /> {t('about {n} min', { n: levelMinutes(lesson, lv.level) })}
                              </span>
                              <span className="row" style={{ gap: 4, color: 'var(--xp)' }}>
                                <Zap size={13} /> +{lv.level < lv.levels ? XP.level : XP.lessonFirst} XP
                              </span>
                              {lp && lp.answered > 0 && <span>{t('Accuracy {acc}% · mastery {m}/100', { acc: Math.round((lp.correct / lp.answered) * 100), m: masteryScore(progress, lesson.id) })}</span>}
                            </div>
                            {tomorrowAt ? (
                              <p className="small muted" data-tomorrow>
                                {t('One curriculum lesson a day: this one opens at {time}. Until then you can review, practise or use the laboratory.', { time: tomorrowAt })}
                              </p>
                            ) : status === 'locked' ? (
                              <p className="small muted">
                                {previousLessonInCourse(lesson.id) ? t('Finish “{title}” to unlock this lesson.', { title: t(previousLessonInCourse(lesson.id)!.title) }) : t('Finish the previous lesson to unlock this one.')}
                              </p>
                            ) : (
                              <div className="row-wrap">
                                <button className="btn btn-primary btn-sm node-start" style={{ flex: 1 }} onClick={() => navigate(`/lesson/${lesson.id}`)}>
                                  {status === 'in-progress' ? <Play size={16} /> : <BookOpen size={16} />}
                                  {status === 'completed' || status === 'mastered' ? t('Replay lesson') : lp?.resume ? t('Continue level {n}', { n: lv.level }) : t('Start level {n}', { n: lv.level })}
                                </button>
                                {(status === 'completed' || status === 'mastered') && (
                                  <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/practice/session?mode=lesson&lesson=${lesson.id}`)}>
                                    {t('Practise')}
                                  </button>
                                )}
                              </div>
                            )}
                            <button className="btn btn-ghost btn-sm node-pop-close" onClick={close}>
                              {t('Close')}
                            </button>
                          </div>
                        )}
                      </li>
                      {li === chestAfter(unit) && <ChestNode unit={unit} afterLessonId={lesson.id} offset={[0, 1, 0, -1][n % 4]} />}
                      </Fragment>
                    );
                  })}
                </ol>
                <UnitActivities unit={unit} review={us.review} challenge={us.challenge} reviewBest={us.reviewBest} challengeBest={us.challengeBest} color={course.color} />
                {sims.length > 0 && (
                  <div className="unit-labs" aria-label={t('Experiments for this unit')}>
                    <span className="tiny faint">{t('Experiments for this unit')}</span>
                    <div className="row-wrap" style={{ gap: 6 }}>
                      {sims.map((s) => (
                        <button key={s!.id} className="chip sm" onClick={() => navigate(`/lab/${s!.id}`)}>
                          <FlaskConical size={13} /> {t(s!.title)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

/** v10: one treasure chest per unit, halfway along its lessons (units of three or more lessons). */
const chestAfter = (unit: Unit) => (unit.lessons.length >= 3 ? Math.floor(unit.lessons.length / 2) - 1 : -1);

/** v10: a treasure chest on the path, like Duolingo's: it opens once the lesson before it is finished. */
function ChestNode({ unit, afterLessonId, offset }: { unit: Unit; afterLessonId: string; offset: number }) {
  const t = useT();
  const progress = useProgress();
  const id = `chest:${unit.id}`;
  const opened = (progress.chests ?? []).includes(id);
  const ready = !opened && (progress.lessons[afterLessonId]?.completions ?? 0) > 0;
  const [got, setGot] = useState<number | null>(null);
  const open = () => {
    if (!ready) return;
    const xp = actions.openChest(id, afterLessonId);
    if (xp > 0) {
      sounds.xp();
      setGot(xp);
    }
  };
  return (
    <li className="path-row chest-row">
      <div className="path-node" style={{ ['--offset' as string]: offset }}>
        <button className={`chest-node ${opened ? 'opened' : ready ? 'ready' : 'locked'}`} onClick={open} disabled={!ready} data-chest={id} aria-label={opened ? t('Treasure chest (opened)') : ready ? t('Open the treasure chest') : t('Treasure chest: finish the lesson before it to open')}>
          {opened ? <PackageOpen size={34} /> : <Gift size={34} />}
        </button>
        {got !== null && (
          <span className="chest-reward" role="status">
            +{got} XP
          </span>
        )}
      </div>
    </li>
  );
}

function UnitActivities({ unit, review, challenge, reviewBest, challengeBest, color }: { unit: Unit; review: UnitActivityStatus; challenge: UnitActivityStatus; reviewBest?: number; challengeBest?: number; color: string }) {
  const navigate = useNavigate();
  const t = useT();
  const items = [
    { kind: 'review', status: review, icon: <Flag size={30} />, title: 'Unit review', best: reviewBest, xp: XP.unitReview, locked: t('Finish every lesson in this unit to unlock'), desc: t('A mixed recap of the whole unit. No hearts lost.') },
    { kind: 'challenge', status: challenge, icon: <Trophy size={30} />, title: 'Unit challenge', best: challengeBest, xp: XP.unitChallenge, locked: t('Complete the unit review to unlock'), desc: t('Harder questions, one attempt each. {n}% to pass.', { n: Math.round(CHALLENGE_PASS_ACCURACY * 100) }) },
  ] as const;
  return (
    <div className="unit-activities checkpoints">
      {items.map((it) => (
        <button key={it.kind} className={`unit-activity checkpoint ${it.kind} ${it.status}`} style={{ ['--unit' as string]: color }} disabled={it.status === 'locked'} onClick={() => navigate(`/unit/${unit.id}/${it.kind}`)} aria-label={`${t(it.title)}: ${t(unit.title)}`}>
          <span className="unit-activity-icon">{it.status === 'done' ? <Check size={30} strokeWidth={3} /> : it.icon}{it.status === 'locked' && <span className="checkpoint-lock"><Lock size={14} /></span>}</span>
          <span className="checkpoint-text">
            <strong style={{ display: 'block' }}>{t(it.title)}</strong>
            <span className="small muted">{it.status === 'locked' ? it.locked : it.status === 'done' ? t('Completed · best {n}% · tap to repeat', { n: Math.round((it.best ?? 0) * 100) }) : it.desc}</span>
          </span>
          {it.status === 'available' && <span className="badge xp">+{it.xp} XP</span>}
        </button>
      ))}
    </div>
  );
}

export function PathLegend() {
  const t = useT();
  const items: { s: LessonStatus; icon: React.ReactNode; label: string }[] = [
    { s: 'locked', icon: <Lock size={12} />, label: 'Locked' },
    { s: 'available', icon: <Star size={12} fill="currentColor" />, label: 'Available' },
    { s: 'in-progress', icon: <Play size={12} fill="currentColor" />, label: 'In progress' },
    { s: 'completed', icon: <Check size={12} strokeWidth={3} />, label: 'Completed' },
    { s: 'mastered', icon: <Crown size={12} fill="currentColor" />, label: 'Mastered' },
  ];
  return (
    <div className="path-legend">
      {items.map(({ s, icon, label }) => (
        <span key={s} className="legend-item">
          <span className={`legend-dot node-${s}`}>{icon}</span>
          {t(label)}
        </span>
      ))}
    </div>
  );
}
