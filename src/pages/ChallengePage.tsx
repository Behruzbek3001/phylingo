import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Award, Lock } from 'lucide-react';
import { getCourse } from '../data/curriculum';
import { actions, progressStore } from '../state/store';
import { courseRequirements } from '../state/certificates';
import { CERTIFICATES, WEEKLY_MIXED_PASS } from '../state/config';
import type { LessonSummary } from '../state/engine';
import { LessonPlayer, type SessionResult } from '../lesson/LessonPlayer';
import { CompletionScreen } from '../lesson/CompletionScreen';
import { buildCourseFinal, buildDailyChallenge, buildWeeklyMixed } from '../lesson/practice';
import { Blocker } from './LessonPage';
import { dayKey, weekId } from '../utils/date';
import { useT } from '../i18n';
import { loadSession, stepsFromSaved, type SavedSession } from '../lesson/sessionResume';

type Kind = 'daily' | 'weekly' | 'final';

/**
 * The daily challenge (/challenge/daily), the weekly mixed challenge (/challenge/weekly) and a
 * course's final assessment (/course/:courseId/final). None of them costs hearts.
 */
export function ChallengePage({ kind }: { kind: Kind }) {
  const t = useT();
  const { courseId = '' } = useParams();
  const course = kind === 'final' ? getCourse(courseId) : undefined;
  // Decide everything once on entry, so finishing does not rebuild the session underneath the result.
  const [entry] = useState((): { steps: ReturnType<typeof buildDailyChallenge>; req: ReturnType<typeof courseRequirements> | null; session?: { key: string; saved: SavedSession | null } } => {
    const s = progressStore.get();
    // v9: the daily and weekly challenges continue where the student left off (same day / week).
    if (kind === 'daily' || kind === 'weekly') {
      const key = kind === 'daily' ? `daily:${dayKey()}` : `weekly:${weekId()}`;
      const saved = loadSession(key);
      const restored = saved && stepsFromSaved(saved);
      if (saved && restored) return { steps: restored, req: null, session: { key, saved } };
      return { steps: kind === 'daily' ? buildDailyChallenge(s, dayKey()) : buildWeeklyMixed(s, weekId()), req: null, session: { key, saved: null } };
    }
    if (!course) return { steps: [], req: null };
    const req = courseRequirements(s, course.id);
    return { steps: req.ready ? buildCourseFinal(course, s.courseFinals[course.id]?.attempts ?? 0) : [], req };
  });
  const [done, setDone] = useState<{ summary: LessonSummary; seconds: number; certificate: boolean } | null>(null);

  if (kind === 'final' && !course) return <Navigate to="/" replace />;

  const title = kind === 'daily' ? t('Daily challenge') : kind === 'weekly' ? t('Weekly mixed challenge') : `${t('Final assessment')}: ${t(course!.title)}`;
  const back = kind === 'final' ? '/' : '/compete';

  if (kind === 'final' && entry.req && !entry.req.ready) {
    return (
      <Blocker icon={<Lock size={48} />} title={t('The final assessment is locked')} body={t('Complete every lesson of the course first ({done} of {total} done).', { done: entry.req.lessons[0], total: entry.req.lessons[1] })}>
        <Link className="btn btn-primary" to={`/?course=${course!.id}`}>
          {t('Go to the course')}
        </Link>
      </Blocker>
    );
  }

  if (done) {
    const passed = done.summary.passed !== false;
    const pass = Math.round((kind === 'final' ? CERTIFICATES.passScore : WEEKLY_MIXED_PASS) * 100);
    return (
      <CompletionScreen
        title={kind === 'daily' ? t('Daily challenge complete!') : passed ? (kind === 'final' ? t('Final assessment passed!') : t('Challenge passed!')) : t('Not passed yet')}
        subtitle={title}
        summary={done.summary}
        seconds={done.seconds}
        passed={passed}
        note={
          kind === 'daily'
            ? t('A new challenge arrives tomorrow.')
            : passed
              ? kind === 'final' && !done.certificate
                ? t('The certificate also needs every unit challenge of the course to be passed.')
                : undefined
              : t('You need {n}% to pass. There is no penalty for trying again.', { n: pass })
        }
        primary={{ label: t('Continue'), to: back }}
        secondary={done.certificate ? { label: t('View your certificate'), to: `/certificates/course-${course!.id}` } : passed ? undefined : { label: t('Try again'), to: `${location.pathname}?retry=${Date.now()}` }}
      >
        {done.certificate && (
          <p className="viz-note row" style={{ gap: 8 }}>
            <Award size={18} /> {t('You have earned a certificate for this course.')}
          </p>
        )}
      </CompletionScreen>
    );
  }

  const finish = (r: SessionResult) => {
    const input = { correct: r.correct, answered: r.answered, seconds: r.seconds, answers: r.answers };
    const summary = kind === 'daily' ? actions.completeDailyChallenge(input) : kind === 'weekly' ? actions.completeWeeklyMixed(input) : actions.completeCourseFinal({ ...input, courseId: course!.id });
    setDone({ summary, seconds: r.seconds, certificate: kind === 'final' && !!progressStore.get().certificates[`course-${course!.id}`] });
  };
  return <LessonPlayer steps={entry.steps} mode="unit" title={title} exitTo={back} onFinish={finish} session={entry.session} />;
}
