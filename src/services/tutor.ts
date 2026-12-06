/**
 * Browser side of the AI tutor. The app never holds a model API key: it talks to the PhyLingo
 * tutor server (server/), whose address is set at build time with VITE_TUTOR_ENDPOINT. Without
 * that, or when the server is unreachable, the Tutor page uses the built-in study helper instead
 * and says so.
 */
import type { ProgressState } from '../types';
import { getCourse, getLesson, getQuestion } from '../data/curriculum';
import { PLACEMENT_LEVELS } from '../data/diagnostic';
import { LEARNING_GOALS } from '../pages/Onboarding';
import { currentMistakes, learningStage, nextLesson, weakestTopics } from '../state/selectors';
import { liveToken } from './liveApi';

export type TutorMode = 'explain' | 'solve' | 'hint' | 'diagnose' | 'practice' | 'plan';
export type ErrorCategory = 'conceptual' | 'formula' | 'algebra' | 'calculation' | 'unit' | 'sign' | 'graph' | 'vector' | 'none';

export interface TutorTurn {
  role: 'user' | 'assistant';
  content: string;
}
export interface TutorContext {
  level?: string;
  course?: string;
  lesson?: string;
  weakTopics?: string[];
  goals?: string[];
  recentMistakes?: { topic?: string; question: string }[];
}
export interface TutorRequest {
  mode: TutorMode;
  language: 'en' | 'uz';
  message: string;
  hintLevel?: 1 | 2 | 3 | 4;
  history?: TutorTurn[];
  context?: TutorContext;
}
export interface TutorReply {
  text: string;
  mode: TutorMode;
  model: string;
  truncated: boolean;
  category?: ErrorCategory | null;
}

export type TutorErrorCode =
  | 'not-configured'
  | 'offline'
  | 'network'
  | 'timeout'
  | 'rate-limited'
  | 'daily-limit'
  | 'refused'
  | 'bad-request'
  | 'origin-not-allowed'
  | 'server'
  | 'aborted';

export class TutorError extends Error {
  constructor(
    public code: TutorErrorCode,
    message: string,
    public retryAfter?: number,
  ) {
    super(message);
  }
  /** Worth offering a "Try again" button for. */
  get retryable() {
    return ['network', 'timeout', 'rate-limited', 'server', 'offline'].includes(this.code);
  }
}

const env = import.meta.env as Record<string, string | undefined>;
/** e.g. /api/tutor (on Vercel) or https://tutor.example.com/tutor: the POST address. Health is checked at <endpoint>/health. */
export const TUTOR_ENDPOINT = (env.VITE_TUTOR_ENDPOINT ?? '').trim();
export const tutorConfigured = () => TUTOR_ENDPOINT !== '';
// The tutor server answers health checks under its own address (…/tutor/health), which also keeps it
// apart from the live league's /api/health when both run as one Vercel function.
const healthUrl = () => TUTOR_ENDPOINT.replace(/\/+$/, '') + '/health';

export const MESSAGE_LIMIT = 2000;
export const REQUEST_TIMEOUT_MS = 100_000;

export interface TutorHealth {
  ok: boolean;
  configured: boolean;
  model?: string;
  provider?: string;
}

/** Asks the server whether it is up and has a key. Never throws. */
export async function checkTutor(timeoutMs = 6000): Promise<TutorHealth> {
  if (!tutorConfigured()) return { ok: false, configured: false };
  try {
    const res = await fetch(healthUrl(), { signal: AbortSignal.timeout(timeoutMs), cache: 'no-store' });
    if (!res.ok) return { ok: false, configured: false };
    const j = (await res.json()) as Partial<TutorHealth>;
    return { ok: !!j.ok, configured: !!j.configured, model: j.model, provider: j.provider };
  } catch {
    return { ok: false, configured: false };
  }
}

const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((ok, fail) => {
    const id = setTimeout(ok, ms);
    signal?.addEventListener('abort', () => (clearTimeout(id), fail(new TutorError('aborted', 'Cancelled'))), { once: true });
  });

async function once(req: TutorRequest, signal: AbortSignal | undefined, timeoutMs: number): Promise<TutorReply> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new TutorError('offline', 'You are offline.');
  const timeout = AbortSignal.timeout(timeoutMs);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  let res: Response;
  try {
    // The leaderboard session (a pseudonymous id) lets the server apply the learner's plan allowance.
    const token = liveToken();
    res = await fetch(TUTOR_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(req), signal: combined, cache: 'no-store' });
  } catch {
    if (signal?.aborted) throw new TutorError('aborted', 'Cancelled');
    if (timeout.aborted) throw new TutorError('timeout', 'The tutor took too long to answer.');
    throw new TutorError('network', 'Could not reach the tutor server.');
  }
  let body: { error?: { code?: string; message?: string } } & Partial<TutorReply> = {};
  try {
    body = await res.json();
  } catch {
    /* handled below */
  }
  if (res.ok && typeof body.text === 'string') return { text: body.text, mode: req.mode, model: body.model ?? '', truncated: !!body.truncated, category: body.category ?? undefined };
  const code = body.error?.code;
  const msg = body.error?.message ?? `Tutor server error (${res.status}).`;
  if (code === 'daily-limit') throw Object.assign(new TutorError('daily-limit', msg), { limit: Number((body.error as { limit?: number })?.limit) || undefined });
  if (res.status === 429) throw new TutorError('rate-limited', msg, Number(res.headers.get('retry-after')) || 20);
  if (code === 'not-configured') throw new TutorError('not-configured', msg);
  if (code === 'refused') throw new TutorError('refused', msg);
  if (code === 'origin-not-allowed' || code === 'origin-required') throw new TutorError('origin-not-allowed', msg);
  if (res.status === 400 || res.status === 413) throw new TutorError('bad-request', msg);
  if (res.status === 504) throw new TutorError('timeout', msg);
  throw new TutorError('server', msg);
}

/**
 * Sends one question. Retries once after a network error, a 5xx or a short rate limit; everything
 * else is reported straight away so the page can show it.
 */
export async function askTutor(req: TutorRequest, opts: { signal?: AbortSignal; timeoutMs?: number } = {}): Promise<TutorReply> {
  if (!tutorConfigured()) throw new TutorError('not-configured', 'No tutor server is configured for this site.');
  const timeoutMs = opts.timeoutMs ?? REQUEST_TIMEOUT_MS;
  try {
    return await once(req, opts.signal, timeoutMs);
  } catch (e) {
    const err = e as TutorError;
    const retry = err.code === 'network' || err.code === 'server' || (err.code === 'rate-limited' && (err.retryAfter ?? 99) <= 5);
    if (!retry) throw err;
    await sleep(err.code === 'rate-limited' ? (err.retryAfter ?? 2) * 1000 : 1200, opts.signal);
    return once(req, opts.signal, timeoutMs);
  }
}

/**
 * The learning context sent with a question: level, where the student is, weak topics, goals and
 * up to three recent mistakes. No name, e-mail, account or device data is included.
 */
export function buildTutorContext(s: ProgressState, lessonId?: string): TutorContext {
  const placement = s.diagnostic?.level ? PLACEMENT_LEVELS.find((l) => l.id === s.diagnostic!.level)?.label : undefined;
  const lesson = lessonId ? getLesson(lessonId)?.lesson : nextLesson(s);
  const recent = currentMistakes(s)
    .sort((a, b) => (b.lastAt > a.lastAt ? 1 : -1))
    .slice(0, 3)
    .flatMap((m) => {
      const q = getQuestion(m.questionId)?.question;
      const l = getLesson(m.lessonId)?.lesson;
      return q ? [{ topic: l?.title, question: q.prompt.slice(0, 380) }] : [];
    });
  return {
    level: placement ? `${placement} (placement test)` : `${learningStage(s).title} (learning stage)`,
    course: getCourse(s.currentCourseId)?.title,
    lesson: lesson?.title,
    weakTopics: weakestTopics(s, 4).map((w) => w.title),
    goals: (s.profile.goals ?? []).map((g) => LEARNING_GOALS.find((x) => x.id === g)?.label ?? g).slice(0, 4),
    recentMistakes: recent,
  };
}
