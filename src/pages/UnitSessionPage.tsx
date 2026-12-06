import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { getUnit } from '../data/curriculum';
import { actions, progressStore, useProgress } from '../state/store';
import { unitStatus } from '../state/selectors';
import { LessonPlayer, type SessionResult } from '../lesson/LessonPlayer';
import { CompletionScreen } from '../lesson/CompletionScreen';
import { buildUnitChallenge, buildUnitReview } from '../lesson/buildSteps';
import type { LessonSummary } from '../state/engine';
import { CHALLENGE_PASS_ACCURACY } from '../state/config';
import { Blocker } from './LessonPage';
import { useT } from '../i18n';

/** Unit review (/unit/:id/review) and unit challenge (/unit/:id/challenge). */
export function UnitSessionPage() {
  const { unitId = '', kind = 'review' } = useParams();
  const ref = getUnit(unitId);
  const progress = useProgress();
  const t = useT();
  const isChallenge = kind === 'challenge';
  const [steps] = useState(() => (ref ? (isChallenge ? buildUnitChallenge(ref.unit) : buildUnitReview(ref.unit, progressStore.get())) : []));
  const [done, setDone] = useState<{ summary: LessonSummary; seconds: number } | null>(null);
  // Decide access once on entry, so finishing does not flip the page into a "locked" state.
  const [status] = useState(() => (ref ? unitStatus(progressStore.get(), ref.unit) : null));

  if (!ref || !status || (kind !== 'review' && kind !== 'challenge')) return <Navigate to="/" replace />;
  const title = `${t(isChallenge ? 'Unit challenge' : 'Unit review')}: ${t(ref.unit.title)}`;

  if (done) {
    const passed = done.summary.passed !== false;
    return (
      <CompletionScreen
        title={isChallenge ? (passed ? t('Challenge passed!') : t('Not passed yet')) : t('Unit review complete!')}
        subtitle={title}
        summary={done.summary}
        seconds={done.seconds}
        passed={passed}
        note={
          isChallenge
            ? passed
              ? undefined
              : t('You need {n}% to pass. Practise the unit and try again — there is no penalty.', { n: Math.round(CHALLENGE_PASS_ACCURACY * 100) })
            : t('The unit challenge is now unlocked.')
        }
        primary={{ label: t('Continue'), to: '/' }}
        secondary={isChallenge ? (passed ? undefined : { label: t('Try again'), to: `/unit/${unitId}/challenge?retry=${Date.now()}` }) : { label: t('Start unit challenge'), to: `/unit/${unitId}/challenge` }}
      />
    );
  }

  const locked = isChallenge ? status.challenge === 'locked' : status.review === 'locked';
  if (locked) {
    return (
      <Blocker icon={<Lock size={48} />} title={t(isChallenge ? 'The unit challenge is locked' : 'The unit review is locked')} body={t(isChallenge ? 'Complete the unit review first.' : 'Complete every lesson in this unit first ({done} of {total} done).', { done: status.done, total: status.total })}>
        {isChallenge && status.review === 'available' && (
          <Link className="btn btn-primary" to={`/unit/${unitId}/review`}>
            {t('Start unit review')}
          </Link>
        )}
      </Blocker>
    );
  }

  const finish = (r: SessionResult) => {
    const summary = actions.completeUnitActivity({ unitId, kind: isChallenge ? 'challenge' : 'review', correct: r.correct, answered: r.answered, seconds: r.seconds, lessonIds: ref.unit.lessons.map((l) => l.id) });
    setDone({ summary, seconds: r.seconds });
  };
  void progress;
  return <LessonPlayer steps={steps} mode="unit" title={title} exitTo="/" onFinish={finish} />;
}
