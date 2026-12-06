import { afterLessonOffers } from '../components/AfterLesson';
import { track } from '../services/analytics';
import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { BookOpen, CalendarClock, Dumbbell, FlaskConical, GraduationCap, Heart, Lock, Swords, WifiOff } from 'lucide-react';
import { getLesson, previousLessonInCourse } from '../data/curriculum';
import { actions, useProgress } from '../state/store';
import { lessonStatus, nextLesson, unitStatus } from '../state/selectors';
import { LessonPlayer, type SessionResult } from '../lesson/LessonPlayer';
import { buildLessonSteps, buildLevelSteps, levelCount } from '../lesson/buildSteps';
import { LessonOpening } from '../lesson/LessonOpening';
import { lessonOpening } from '../data/openings';
import { CompletionScreen } from '../lesson/CompletionScreen';
import type { LessonSummary } from '../state/engine';
import type { LessonResume } from '../types';
import { heartsInfo } from '../state/selectors';
import { useT } from '../i18n';
import { dailyLesson, lessonGate } from '../state/daily';
import { requestLessonPlace } from '../services/daily';
import { ONE_LESSON_A_DAY } from '../state/config';
import { formatDuration, resetTime } from '../utils/date';

export function LessonPage() {
  const { lessonId = '' } = useParams();
  const ref = getLesson(lessonId);
  const progress = useProgress();
  const t = useT();
  const [search] = useSearchParams();
  const [done, setDone] = useState<{ summary: LessonSummary; seconds: number } | null>(null);
  // v10: lessons are played in short levels. Which level: the one asked for (?level=), else the
  // saved place, else the next unfinished level (level 1 to replay a finished lesson). Level 0 is a
  // place saved before levels existed: that sitting continues as the whole lesson.
  const levels = ref ? levelCount(ref.lesson) : 1;
  const [level] = useState(() => {
    const lp = progress.lessons[lessonId];
    const asked = Number(search.get('level'));
    if (asked >= 1 && asked <= levels) return asked;
    if (lp?.resume) return lp.resume.level ?? 0;
    if ((lp?.completions ?? 0) > 0) return 1;
    return Math.min((lp?.levelsDone ?? 0) + 1, levels);
  });
  const savedFor = (r: LessonResume | undefined) => (r && (r.level ?? 0) === level ? r : undefined);
  // Snapshot resume info on entry (and again when the opening is left).
  const [resume, setResume] = useState(() => savedFor(progress.lessons[lessonId]?.resume));
  // v7: every lesson starts with its opening (picture, Piko, prediction) unless it has none. v10: only its first level.
  const [opening, setOpening] = useState(() => level <= 1 && !!lessonOpening(lessonId));
  const steps = useMemo(() => (ref ? (level === 0 ? buildLessonSteps(ref.lesson) : buildLevelSteps(ref.lesson, level)) : []), [ref, level]);
  const gate = useLessonGate(lessonId, !!ref && lessonStatus(progress, lessonId) !== 'locked');
  // v11: anonymous count of levels started (see services/analytics).
  useEffect(() => {
    if (ref) track('level_start', `${lessonId}:${level}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!ref) return <Navigate to="/" replace />;
  const status = lessonStatus(progress, lessonId);

  if (done && (done.summary.level ?? levels) < levels) {
    const n = done.summary.level!;
    return (
      <CompletionScreen
        title={done.summary.perfect ? t('Perfect level!') : t('Level {n} complete!', { n })}
        subtitle={`${t(ref.lesson.title)} · ${t('Level {n} of {of}', { n, of: levels })}`}
        summary={done.summary}
        seconds={done.seconds}
        levelDots={{ done: n, of: levels }}
        primary={{ label: t('Continue: level {n}', { n: n + 1 }), to: `/lesson/${lessonId}?level=${n + 1}` }}
        secondary={{ label: t('Back to the path'), to: '/' }}
      />
    );
  }

  if (done) {
    const nxt = nextLesson(progress, ref.course.id);
    const us = unitStatus(progress, ref.unit);
    // Finishing the last lesson of a unit opens its review.
    const reviewReady = us.review === 'available';
    return (
      <CompletionScreen
        title={done.summary.perfect ? t('Perfect lesson!') : t('Lesson complete!')}
        subtitle={`${t(ref.lesson.title)} · ${t(ref.course.title)}`}
        summary={done.summary}
        seconds={done.seconds}
        note={reviewReady ? t('You finished every lesson in this unit. The unit review is now unlocked.') : undefined}
        primary={{ label: t('Continue'), to: '/' }}
        secondary={reviewReady ? { label: t('Start unit review'), to: `/unit/${ref.unit.id}/review` } : undefined}
      >
        {done.summary.dailyLesson && (
          <div className="stack-sm" style={{ width: '100%' }}>
            <div className="daily-open-grid" data-after-lesson>
              <Link className="daily-open" to={`/lesson/${lessonId}`}><BookOpen size={20} /> {t('Review today’s lesson')}</Link>
              <AfterLessonLinks lessonId={lessonId} />
            </div>
            {nxt && nxt.id !== lessonId && (
              <div className="completion-next">
                {ONE_LESSON_A_DAY ? (
                  <>
                    <div className="eyebrow">{t('Tomorrow’s lesson · unlocks at {time}', { time: resetTime(dailyLesson(actions.snapshot()).nextDayAt) })}</div>
                    <div className="completion-next-title">{t(nxt.title)}</div>
                  </>
                ) : (
                  <>
                    <div className="eyebrow">{t('Up next')}</div>
                    <div className="completion-next-title">{t(nxt.title)}</div>
                    <Link className="btn btn-primary btn-sm" to={`/lesson/${nxt.id}`} data-next-lesson>
                      {t('Start next lesson')}
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </CompletionScreen>
    );
  }

  if (status === 'locked') {
    const prev = previousLessonInCourse(lessonId);
    return (
      <Blocker icon={<Lock size={48} />} title={t('This lesson is locked')} body={t('Complete “{title}” first — each lesson builds on the one before it.', { title: t(prev?.title ?? '') })}>
        {prev && (
          <Link className="btn btn-primary" to={`/lesson/${prev.id}`}>
            {t('Go to {title}', { title: t(prev.title) })}
          </Link>
        )}
      </Blocker>
    );
  }

  if (heartsInfo(progress).current <= 0) {
    return (
      <Blocker icon={<Heart size={48} color="var(--heart)" />} title={t('Out of hearts')} body={t('One heart comes back every 4 hours. Complete a practice session to earn one right now — practice never costs hearts.')}>
        <Link className="btn btn-primary" to="/practice">
          {t('Practice to earn hearts')}
        </Link>
      </Blocker>
    );
  }

  if (gate.state === 'checking') {
    return (
      <div className="completion" aria-busy="true">
        <p className="muted">{t('Checking today’s lessons…')}</p>
      </div>
    );
  }
  if (gate.state === 'blocked') return <DailyLimitScreen todayLesson={gate.lessonId} done={gate.done} nextDayAt={gate.nextDayAt} />;
  if (gate.state === 'offline') return <OfflineLessonScreen />;

  const finish = (r: SessionResult) => {
    const summary = actions.completeLevel({ lessonId, correct: r.correct, answered: r.answered, mistakes: r.mistakes, seconds: r.seconds, level: level || levels, levels });
    track('level_done', `${lessonId}:${level || levels}`);
    if ((level || levels) >= levels) track('lesson_done', lessonId);
    setDone({ summary, seconds: r.seconds });
  };

  if (opening) {
    const at = resume && resume.stepIndex > 0 ? { step: Math.min(resume.stepIndex, steps.length - 1) + 1, of: steps.length } : undefined;
    return (
      <LessonOpening
        lessonId={lessonId}
        title={ref.lesson.title}
        resume={at}
        onStart={() => {
          setResume(savedFor(actions.snapshot().lessons[lessonId]?.resume));
          setOpening(false);
        }}
      />
    );
  }

  return <LessonPlayer steps={steps} mode="lesson" title={ref.lesson.title} lessonId={lessonId} resume={resume} level={level ? { n: level, of: levels } : undefined} exitTo="/" onFinish={finish} onReplayOpening={level <= 1 && lessonOpening(lessonId) ? () => setOpening(true) : undefined} />;
}

export function Blocker({ icon, title, body, children, backTo = '/', backLabel }: { icon: React.ReactNode; title: string; body: string; children?: React.ReactNode; backTo?: string; backLabel?: string }) {
  const t = useT();
  return (
    <div className="completion">
      <div className="completion-inner" style={{ gap: 16 }}>
        <div style={{ color: 'var(--text-3)' }}>{icon}</div>
        <h1>{title}</h1>
        <p className="muted">{body}</p>
        <div className="completion-actions">
          <Link className="btn btn-secondary" to={backTo}>
            {backLabel ?? t('Back to learning path')}
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}

type Gate = { state: 'checking' } | { state: 'open' } | { state: 'blocked'; lessonId: string; done: boolean; nextDayAt: number } | { state: 'offline' };

/**
 * Decides once, on entry, whether this lesson may proceed today (state/daily.ts). Finished lessons
 * are review. Today's reserved lesson always opens, also offline. A new lesson reserves the day:
 * for a signed-in student the server must confirm it, so a second tab or device cannot start
 * another one; offline, only saved work can be resumed.
 */
function useLessonGate(lessonId: string, available: boolean): Gate {
  const [gate, setGate] = useState<Gate>({ state: 'checking' });
  useEffect(() => {
    if (!available) return setGate({ state: 'open' });
    const s = actions.snapshot();
    const local = lessonGate(s, lessonId);
    if (local.kind === 'review') return setGate({ state: 'open' });
    if (local.kind === 'blocked') return setGate({ state: 'blocked', lessonId: local.today.lessonId!, done: local.today.done, nextDayAt: local.today.nextDayAt });
    let alive = true;
    void requestLessonPlace(lessonId, s.settings.timezone).then((server) => {
      if (!alive) return;
      if (server.source === 'server') {
        if (server.ok) {
          if (!server.review) actions.reserveDailyLesson(lessonId, 'server');
          setGate({ state: 'open' });
        } else {
          actions.adoptServerDaily(server.reserved, server.done);
          setGate({ state: 'blocked', lessonId: server.reserved, done: server.done, nextDayAt: server.nextDayAt });
        }
        return;
      }
      if (server.source === 'offline') {
        // Saved work can always be resumed; a brand-new lesson needs the account to count it once.
        if (local.kind === 'today' || s.lessons[lessonId]?.resume) setGate({ state: 'open' });
        else setGate({ state: 'offline' });
        return;
      }
      actions.reserveDailyLesson(lessonId, 'device');
      setGate({ state: 'open' });
    });
    return () => {
      alive = false;
    };
    // Decided once per visit: finishing the lesson must not re-run the check.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, available]);
  return gate;
}

export { resetTime };

/** Shown for any other new lesson once today's curriculum lesson is chosen. Everything else stays open. */
export function DailyLimitScreen({ todayLesson, done, nextDayAt }: { todayLesson: string; done: boolean; nextDayAt: number }) {
  const t = useT();
  const ref = getLesson(todayLesson);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);
  const left = formatDuration(Math.max(60, Math.round((nextDayAt - now) / 1000)));
  return (
    <div className="completion">
      <div className="completion-inner daily-limit" style={{ gap: 16 }}>
        <CalendarClock size={48} color="var(--primary)" />
        <h1>{done ? t('Today’s lesson is done') : t('Today’s lesson is already chosen')}</h1>
        <p className="muted">
          {t('Everyone gets one curriculum lesson a day, on every plan.')} {t('The next one unlocks at {time} (in {left}).', { time: resetTime(nextDayAt), left })}
        </p>
        {ref && (
          <div className="completion-next">
            <div className="eyebrow">{done ? t('Today’s lesson') : t('Continue today’s lesson')}</div>
            <div className="completion-next-title">{t(ref.lesson.title)}</div>
          </div>
        )}
        <div className="daily-open-grid">
          {ref && (
            <Link className="daily-open" to={`/lesson/${todayLesson}`}>
              <BookOpen size={20} /> {done ? t('Review today’s lesson') : t('Continue today’s lesson')}
            </Link>
          )}
          <AfterLessonLinks lessonId={todayLesson} />
          <Link className="daily-open" to="/practice/olympiad"><GraduationCap size={20} /> {t('Olympiad practice')}</Link>
          <Link className="daily-open" to="/friends"><Swords size={20} /> {t('Battle a friend')}</Link>
        </div>
        <Link className="btn btn-secondary" to="/">{t('Back to Home')}</Link>
      </div>
    </div>
  );
}

/** Signed in and offline: a brand-new lesson waits for a connection. */
export function OfflineLessonScreen() {
  const t = useT();
  return (
    <div className="completion">
      <div className="completion-inner" style={{ gap: 16 }}>
        <WifiOff size={48} color="var(--text-3)" />
        <h1>{t('Starting today’s lesson needs a connection')}</h1>
        <p className="muted">{t('Your account counts one curriculum lesson a day, so PhyLingo checks with the server before a new one starts. Lessons you have already started can be resumed offline, and practice, labs and review work without a connection.')}</p>
        <div className="completion-actions">
          <Link className="btn btn-secondary" to="/practice">{t('Practise instead')}</Link>
          <button className="btn btn-primary" onClick={() => location.reload()}>{t('Try again')}</button>
        </div>
      </div>
    </div>
  );
}

/** Practise mistakes (or Smart practice when there are none) and the lesson's related lab. */
function AfterLessonLinks({ lessonId }: { lessonId: string | null }) {
  const t = useT();
  const o = afterLessonOffers(useProgress(), lessonId);
  return (
    <>
      <Link className="daily-open" to={o.practice.to} data-offer="practice">
        <Dumbbell size={20} /> {t(o.practice.label, { n: o.practice.n })}
      </Link>
      <Link className="daily-open" to={o.lab.to} data-offer="lab">
        <FlaskConical size={20} /> {t(o.lab.label, { title: t(o.lab.title) })}
      </Link>
    </>
  );
}
