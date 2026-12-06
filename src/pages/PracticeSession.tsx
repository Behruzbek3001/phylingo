import { useRef, useState } from 'react';
import { track } from '../services/analytics';
import { Link, useSearchParams } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';
import { actions, progressStore } from '../state/store';
import { LessonPlayer, type SessionResult } from '../lesson/LessonPlayer';
import { CompletionScreen } from '../lesson/CompletionScreen';
import { buildPractice, PRACTICE_MODES, resolveAutoMode, type PracticeMode } from '../lesson/practice';
import { getLesson } from '../data/curriculum';
import type { LessonSummary } from '../state/engine';
import { Blocker } from './LessonPage';
import { useT } from '../i18n';

export function PracticeSession() {
  const [params] = useSearchParams();
  const t = useT();
  const raw = params.get('mode') ?? 'quick';
  const requested: PracticeMode = raw in PRACTICE_MODES ? (raw as PracticeMode) : 'quick';
  // v10: "Start review" picks the mode once on entry (due reviews, then mistakes, then weak topics).
  const [mode] = useState<PracticeMode>(() => (requested === 'auto' ? resolveAutoMode(progressStore.get()) : requested));
  const lessonId = params.get('lesson') ?? undefined;
  // One id per session: a duplicated completion restores the heart (and pays XP) only once.
  const sessionId = useRef(`ps-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`);
  // Build once on entry so the question set stays stable while answering.
  const [steps] = useState(() => buildPractice(progressStore.get(), mode, lessonId));
  const [done, setDone] = useState<{ summary: LessonSummary; seconds: number; heartRestored: boolean } | null>(null);

  const title = mode === 'lesson' && lessonId ? t('Practice: {topic}', { topic: t(getLesson(lessonId)?.lesson.title ?? '') }) : t(PRACTICE_MODES[mode].title);

  if (done) {
    return (
      <CompletionScreen
        title={t('Practice complete!')}
        subtitle={title}
        summary={done.summary}
        seconds={done.seconds}
        heartRestored={done.heartRestored}
        note={mode === 'review' || mode === 'lesson' ? t('Your review schedule was updated from this session.') : undefined}
        primary={{ label: t('Continue'), to: '/practice' }}
        secondary={{ label: t('Back to learning'), to: '/' }}
      />
    );
  }

  if (!steps.length) {
    const empty: Record<string, [string, string]> = {
      mistakes: ['No mistakes to review', 'You have cleared every mistake. Try smart practice to keep your skills sharp.'],
      review: ['Nothing is due for review', 'Your schedule is up to date. New reviews appear here as they come due.'],
    };
    const [h, b] = empty[mode] ?? ['Nothing to practise yet', 'Complete your first lesson and its questions will appear in practice sessions.'];
    return (
      <Blocker icon={<Dumbbell size={48} />} title={t(h)} body={t(b)} backTo="/practice" backLabel={t('Back to practice')}>
        <Link className="btn btn-primary" to="/">
          {t('Go to lessons')}
        </Link>
      </Blocker>
    );
  }

  const finish = (r: SessionResult) => {
    track('practice_done', mode);
    const { summary, heartRestored } = actions.completePractice({ sessionId: sessionId.current, correct: r.correct, answered: r.answered, seconds: r.seconds, mode, answers: r.answers });
    setDone({ summary, seconds: r.seconds, heartRestored });
  };

  return <LessonPlayer steps={steps} mode="practice" title={title} exitTo="/practice" onFinish={finish} />;
}
