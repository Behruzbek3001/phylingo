import { AvatarArt, DEFAULT_AVATAR_ID, NEW_AVATARS } from '../data/avatars';
import { track } from '../services/analytics';
import { SIGNED_OUT_NOTICE_KEY } from '../services/auth';
import { useState, type ReactNode } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { actions, session, useProgress } from '../state/store';
import { Avatar } from '../components/Avatar';
import { Piko, type PikoMood } from '../components/Piko';
import { AVATAR_COLORS } from './Settings';
import { AccountPanel } from './Account';
import { PlacementResult, PlacementTest } from './Placement';
import { START_LEVELS, placementFromSelfAssessment } from '../data/diagnostic';
import { COURSES, getLesson } from '../data/curriculum';
import { GOAL_MINUTES } from '../state/config';
import { LANGUAGES, useT } from '../i18n';
import type { DiagnosticResult, Profile } from '../types';

type Step = 'welcome' | 'name' | 'goal' | 'experience' | 'daily' | 'start' | 'test' | 'result' | 'summary';
/** Steps that count towards the progress bar (the placement check has its own). */
const ORDER: Step[] = ['welcome', 'name', 'goal', 'experience', 'daily', 'start', 'summary'];

/**
 * Every goal a learner can hold. Older ids (exams, competitions) stay so goals saved before v4
 * are still recognised and can be changed in Settings.
 */
export const LEARNING_GOALS = [
  { id: 'school', label: 'School and exams' },
  { id: 'university', label: 'University preparation' },
  { id: 'engineering', label: 'Aerospace and space' },
  { id: 'scratch', label: 'Curiosity and everyday life' },
  { id: 'competitions', label: 'Olympiads and competitions' },
  { id: 'exams', label: 'Prepare for examinations' },
  { id: 'other', label: 'Another goal' },
];
/** v7: why the recommended first lesson fits the goal the learner chose. */
const GOAL_REASON: Record<string, string> = {
  school: 'It follows the order most school courses use, so it lines up with your classes and exams.',
  university: 'University physics builds on these ideas first, so it is the right base to prepare from.',
  engineering: 'Aerospace needs this physics first: it is the foundation the flight and space lessons build on.',
  scratch: 'It explains something you see every day, with no background needed.',
  competitions: 'Olympiad problems build on these ideas, so it is the right place to make them solid.',
  exams: 'It covers ideas that examinations test first.',
  other: 'It is the first lesson that matches your level.',
};
/** The goals offered during onboarding, one choice each. */
const ONBOARDING_GOALS = ['school', 'university', 'engineering', 'scratch', 'other'];
/** A goal also suggests which course to show first; it never locks anything. */
const GOAL_INTERESTS: Record<string, string[]> = { engineering: ['aerospace'], university: ['advanced'], competitions: ['mechanics'] };

export const DIFFICULTIES: { id: NonNullable<Profile['difficulty']>; label: string; note: string }[] = [
  { id: 'gentle', label: 'Gentle', note: 'Practice leans towards easier questions.' },
  { id: 'balanced', label: 'Balanced', note: 'An even mix of question difficulty.' },
  { id: 'challenging', label: 'Challenging', note: 'Practice leans towards harder questions.' },
];

/** Courses a student can name as an interest. Foundations is everyone's starting point, so it is not listed. */
export const INTEREST_COURSES = COURSES.filter((c) => c.id !== 'foundations');

/** How each starting level is phrased as an answer to Piko's question. */
const EXPERIENCE_TEXT: Record<string, string> = {
  beginner: 'I’m starting from the beginning.',
  some: 'I know some basics.',
  intermediate: 'I’m comfortable with school physics.',
  advanced: 'I’m ready for advanced topics.',
};

function AnswerCard({ active, onClick, title, note, icon }: { active: boolean; onClick: () => void; title: string; note?: string; icon?: ReactNode }) {
  return (
    <button className={`ob-answer ${active ? 'active' : ''}`} role="radio" aria-checked={active} onClick={onClick}>
      {icon && <span className="ob-answer-icon">{icon}</span>}
      <span className="ob-answer-text">
        <strong>{title}</strong>
        {note && <span className="small muted">{note}</span>}
      </span>
      <span className="ob-answer-check" aria-hidden="true">
        {active && <Check size={16} strokeWidth={3} />}
      </span>
    </button>
  );
}

/** Piko with a speech bubble: the question of the screen. */
function Ask({ mood = 'idle', children }: { mood?: PikoMood; children: ReactNode }) {
  return (
    <div className="ob-ask">
      <Piko mood={mood} size={96} />
      <div className="ob-bubble" role="heading" aria-level={1}>
        {children}
      </div>
    </div>
  );
}

/** v12: where new learners heard about PhyLingo. Ids are stable (they are counted); labels are translated. */
export const HEARD_FROM = [
  { id: 'friend', label: 'A friend or classmate' },
  { id: 'teacher', label: 'A teacher or school' },
  { id: 'telegram', label: 'Telegram' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'search', label: 'Google or another search' },
  { id: 'other', label: 'Somewhere else' },
] as const;

export function Onboarding() {
  const t = useT();
  const s = useProgress();
  const [step, setStep] = useState<Step>('welcome');
  const [history, setHistory] = useState<Step[]>([]);
  const [name, setName] = useState(session?.name ?? '');
  const [heardFrom, setHeardFrom] = useState<string | null>(null);
  const [glyph] = useState('λ');
  const [color] = useState(AVATAR_COLORS[0]);
  const [goal, setGoal] = useState<string | null>(null);
  const [experience, setExperience] = useState<string | null>(null);
  const [dailyGoal, setDailyGoal] = useState<number | null>(null);
  const [start, setStart] = useState<'test' | 'self' | null>(null);
  // v8: after the one-time sign-out round, the sign-in panel opens straight away with a short note.
  const [signedOut] = useState(() => {
    try {
      return localStorage.getItem(SIGNED_OUT_NOTICE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [showSignIn, setShowSignIn] = useState(signedOut);
  const [avatarId, setAvatarId] = useState<string>(DEFAULT_AVATAR_ID);
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const interests = goal ? (GOAL_INTERESTS[goal] ?? []) : [];
  const selfLevel = START_LEVELS.find((l) => l.id === experience) ?? START_LEVELS[0];

  const go = (to: Step) => {
    setHistory((h) => [...h, step]);
    setStep(to);
  };
  const back = () => {
    const prev = history[history.length - 1];
    if (!prev) return;
    setHistory((h) => h.slice(0, -1));
    setStep(prev);
  };

  const finish = () => {
    track('signup', heardFrom ?? 'unanswered');
    const placement = result ?? placementFromSelfAssessment(selfLevel.level, interests);
    // Open the first lesson as soon as the app appears.
    const path = `/lesson/${placement.recommendedLessonId}`;
    if (location.protocol === 'file:') location.hash = '#' + path;
    else window.history.replaceState(null, '', path);
    actions.finishOnboarding(
      { username: name.trim() || 'Learner', avatarGlyph: glyph, avatarColor: color, avatarId, goals: goal ? [goal] : [], experience: experience ?? 'beginner', interests, difficulty: 'balanced', ...(heardFrom ? { heardFrom } : {}) },
      { dailyGoal: dailyGoal ?? 40 },
      placement,
    );
  };

  const progressStep: Step = step === 'test' || step === 'result' ? 'start' : step;
  const pct = ORDER.indexOf(progressStep) / (ORDER.length - 1);

  const footer = (enabled: boolean, onNext: () => void, label = t('Continue')) => (
    <div className="ob-footer">
      <button className="btn btn-primary btn-lg ob-continue" disabled={!enabled} onClick={onNext}>
        {label}
      </button>
    </div>
  );

  const goalLabel = (id: string | null) => t(LEARNING_GOALS.find((g) => g.id === id)?.label ?? 'Another goal');
  const startLesson = getLesson((result ?? placementFromSelfAssessment(selfLevel.level, interests)).recommendedLessonId);
  const minutes = GOAL_MINUTES.find((g) => g.xp === dailyGoal)?.minutes;

  return (
    <div className="onboarding ob">
      <div className="ob-top">
        <button className="btn btn-ghost btn-icon" onClick={back} disabled={history.length === 0 || step === 'test'} aria-label={t('Back')}>
          <ArrowLeft size={22} />
        </button>
        <div className="progress ob-progress" role="progressbar" aria-label={t('Setup progress')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct * 100)}>
          <div style={{ width: `${Math.max(4, pct * 100)}%` }} />
        </div>
        <div className="segmented">
          {LANGUAGES.map((l) => (
            <button key={l.id} className={s.settings.language === l.id ? 'active' : ''} onClick={() => actions.updateSettings({ language: l.id })} lang={l.id} aria-pressed={s.settings.language === l.id}>
              {l.id.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <main className="ob-body" data-ob-step={step}>
        {step === 'welcome' && (
          <div className="ob-welcome">
            <Piko mood="happy" pose="wave" size={150} label={t('Piko, the PhyLingo robot')} />
            <h1 className="ob-bubble big">{t('Hi! I’m Piko. Ready to explore physics together?')}</h1>
            <button className="btn btn-primary btn-lg ob-continue" onClick={() => go('name')}>
              {t('Let’s start')}
            </button>
            {!session &&
              (showSignIn ? (
                <div style={{ width: '100%', maxWidth: 420 }}>
                  {signedOut && (
                    <p className="viz-note small" role="status" data-signed-out-notice>
                      {t('We signed everyone out once so you can add a password. Sign in again as before: all your progress is kept. Then you can add a password on this page.')}
                    </p>
                  )}
                  <AccountPanel compact />
                </div>
              ) : (
                <button className="btn btn-ghost btn-sm" onClick={() => setShowSignIn(true)}>
                  {t('I already have an account')}
                </button>
              ))}
            {session && <p className="small muted">{t('Signed in as {name}', { name: session.name })}</p>}
          </div>
        )}

        {step === 'name' && (
          <>
            <Ask mood="happy">{t('What should I call you?')}</Ask>
            <div className="ob-content stack">
              <div className="row" style={{ gap: 14 }}>
                <Avatar glyph={glyph} color={color} avatarId={avatarId} size={56} />
                <input className="input input-lg" autoFocus placeholder={t('Your name')} aria-label={t('Your name')} value={name} maxLength={24} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && go('goal')} />
              </div>
              {/* v8: the new avatars (Piko in colours and the explorers), not the old symbols. */}
              <div className="stack-sm">
                <span className="small muted">{t('Choose your avatar')}</span>
                <div className="ob-avatar-grid" role="radiogroup" aria-label={t('Choose your avatar')} data-ob-avatars>
                  {NEW_AVATARS.slice(0, 16).map((a) => (
                    <button key={a.id} type="button" role="radio" aria-checked={a.id === avatarId} className={`ob-avatar ${a.id === avatarId ? 'active' : ''}`} onClick={() => setAvatarId(a.id)} title={t(a.label)} aria-label={t(a.label)}>
                      <AvatarArt def={a} size={52} />
                    </button>
                  ))}
                </div>
              </div>
              {/* v12: one optional question, counted anonymously so we know which channels work. */}
              <div className="stack-sm" data-ob-heard>
                <span className="small muted">{t('How did you hear about PhyLingo? (optional)')}</span>
                <div className="chip-row" role="radiogroup" aria-label={t('How did you hear about PhyLingo?')}>
                  {HEARD_FROM.map((h) => (
                    <button key={h.id} type="button" role="radio" aria-checked={heardFrom === h.id} className={`chip ${heardFrom === h.id ? 'active' : ''}`} onClick={() => setHeardFrom(heardFrom === h.id ? null : h.id)} data-heard={h.id}>
                      {t(h.label)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {footer(true, () => go('goal'))}
          </>
        )}

        {step === 'goal' && (
          <>
            <Ask mood="idle">{t('What would you like to use physics for?')}</Ask>
            <div className="ob-answers" role="radiogroup" aria-label={t('What would you like to use physics for?')}>
              {ONBOARDING_GOALS.map((id) => (
                <AnswerCard key={id} active={goal === id} onClick={() => setGoal(id)} title={goalLabel(id)} />
              ))}
            </div>
            {footer(!!goal, () => go('experience'))}
          </>
        )}

        {step === 'experience' && (
          <>
            <Ask mood="thinking">{t('How much physics have you studied?')}</Ask>
            <div className="ob-answers" role="radiogroup" aria-label={t('How much physics have you studied?')}>
              {START_LEVELS.map((l) => (
                <AnswerCard key={l.id} active={experience === l.id} onClick={() => setExperience(l.id)} title={t(EXPERIENCE_TEXT[l.id])} />
              ))}
            </div>
            {footer(!!experience, () => go('daily'))}
          </>
        )}

        {step === 'daily' && (
          <>
            <Ask mood="encouraging">{t('How much time would you like to spend learning each day?')}</Ask>
            <div className="ob-answers" role="radiogroup" aria-label={t('How much time would you like to spend learning each day?')}>
              {GOAL_MINUTES.map((g) => (
                <AnswerCard key={g.xp} active={dailyGoal === g.xp} onClick={() => setDailyGoal(g.xp)} title={t('{n} minutes', { n: g.minutes })} note={t('About {xp} XP a day', { xp: g.xp })} />
              ))}
            </div>
            <p className="tiny faint ob-content">{t('This is an optional study target, counted in XP (a lesson earns about 20 XP). Your streak needs only one finished curriculum lesson a day.')}</p>
            {footer(!!dailyGoal, () => go('start'))}
          </>
        )}

        {step === 'start' && (
          <>
            <Ask mood="encouraging">{t('Shall I check where you should start?')}</Ask>
            <div className="ob-answers" role="radiogroup" aria-label={t('Shall I check where you should start?')}>
              <AnswerCard active={start === 'test'} onClick={() => setStart('test')} title={t('Yes, give me a short placement check')} note={t('About 4 minutes. It never costs hearts.')} />
              <AnswerCard
                active={start === 'self'}
                onClick={() => setStart('self')}
                title={experience === 'beginner' ? t('No, start from the first lesson') : t('No, start from my chosen level')}
                note={t('{course}: {lesson}', { course: t(getLesson(selfLevel.lessonId)?.course.title ?? ''), lesson: t(getLesson(selfLevel.lessonId)?.lesson.title ?? '') })}
              />
            </div>
            {footer(!!start, () => {
              if (start === 'test') go('test');
              else {
                setResult(null);
                go('summary');
              }
            })}
          </>
        )}

        {step === 'test' && (
          <div className="ob-content">
            <PlacementTest
              interests={interests}
              onSkip={back}
              onDone={(r) => {
                setResult(r);
                go('result');
              }}
            />
          </div>
        )}

        {step === 'result' && result && (
          <div className="ob-content">
            <PlacementResult result={result} onStart={() => go('summary')} startLabel={t('Continue')} />
          </div>
        )}

        {step === 'summary' && (
          <>
            <Ask mood="celebrating">{t('Your first lesson is ready!')}</Ask>
            <dl className="ob-summary">
              <div>
                <dt>{t('Your goal')}</dt>
                <dd>{goalLabel(goal)}</dd>
              </div>
              <div>
                <dt>{t('Starting point')}</dt>
                <dd>
                  {startLesson ? `${t(startLesson.course.short)} · ${t(startLesson.lesson.title)}` : '—'}
                  <span className="tiny faint" style={{ display: 'block' }} data-start-reason>
                    {t(GOAL_REASON[goal ?? 'other'] ?? GOAL_REASON.other)}{' '}
                    {result ? t('Your placement check showed this is the first lesson you have not mastered yet.') : t('It matches the level you chose. You can take the placement check later in Settings.')}
                  </span>
                </dd>
              </div>
              <div>
                <dt>{t('Study target (optional)')}</dt>
                <dd>{minutes ? t('{n} minutes ({xp} XP)', { n: minutes, xp: dailyGoal ?? 40 }) : t('{n} XP / day', { n: dailyGoal ?? 40 })}</dd>
              </div>
            </dl>
            {footer(true, finish, t('Start learning'))}
          </>
        )}
      </main>
    </div>
  );
}
