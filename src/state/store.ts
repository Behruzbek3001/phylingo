import { useSyncExternalStore } from 'react';
import type { DiagnosticResult, LessonResume, ProgressState, Profile, Settings, Toast } from '../types';
import * as engine from './engine';
import { LocalStorageRepository, STORAGE_KEY, accountKey, type ProgressRepository } from './storage';
import { accountId, clearSession, getSession, persistSession, type Account } from '../services/auth';
import { loadContentLanguage } from '../i18n/content/apply';
import { setLang } from '../i18n/lang';
import { exchangeGoogleCredential } from '../services/liveApi';
import { reportLessonComplete } from '../services/daily';
import { trustedNow } from '../utils/clock';
import { levelInfo } from './selectors';
import { sounds } from '../utils/sound';

type Listener = () => void;

/** Minimal observable store. Components subscribe through `useProgress`. */
class Store<T> {
  private listeners = new Set<Listener>();
  constructor(private state: T) {}
  get = () => this.state;
  set = (next: T) => {
    if (next === this.state) return;
    this.state = next;
    this.listeners.forEach((l) => l());
  };
  subscribe = (l: Listener) => {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  };
}

// The active profile is the signed-in account's, or the guest profile on this device.
export const session: Account | null = getSession();
const repo: ProgressRepository = new LocalStorageRepository(session ? accountKey(accountId(session)) : STORAGE_KEY);
const loadedFromDisk = repo.load();
const startState = loadedFromDisk.state ?? engine.createInitialState();
// A signed-in student already has an account: setup is never shown again (repairs accounts saved unfinished).
const initial = engine.tick(session && !startState.onboarded ? { ...startState, onboarded: true } : startState);

export const progressStore = new Store<ProgressState>(initial.state);
export const toastStore = new Store<Toast[]>([]);

// Saving can fail (storage full, or blocked in private browsing). Say so once instead of losing work quietly,
// and say so again if it starts working and later fails again.
let saveOk = true;
function persist() {
  const ok = repo.save(progressStore.get());
  if (!ok && saveOk)
    setTimeout(() => pushToasts([{ kind: 'info', title: 'Progress is not being saved', body: 'This browser is blocking or has run out of storage. Export a backup in Settings before closing the page.', icon: 'TriangleAlert' }]), 0);
  saveOk = ok;
}
progressStore.subscribe(persist);

let toastSeq = 0;
export function pushToasts(toasts: Omit<Toast, 'id'>[]) {
  if (!toasts.length) return;
  const withIds = toasts.map((t) => ({ ...t, id: `t${++toastSeq}` }));
  toastStore.set([...toastStore.get(), ...withIds]);
  for (const t of withIds) setTimeout(() => dismissToast(t.id), 5000);
}
export function dismissToast(id: string) {
  toastStore.set(toastStore.get().filter((t) => t.id !== id));
}

persist();

// ───────────────────────── language ─────────────────────────
// A language other than English loads on demand as one chunk: its interface dictionary and its
// lesson, question, experiment and project text. Once it is in, the store is nudged so every screen
// redraws. Until then (a fraction of a second; instant offline once cached) the text stays English.
let activeLanguage = initial.state.settings.language;
setLang(activeLanguage);
/** Resolves when the learning content matches the saved language. The app waits for it before its first paint. */
export const contentReady: Promise<void> = loadContentLanguage(activeLanguage).catch(() => {
  /* content chunk unavailable (offline on first visit): English stays in place */
});
progressStore.subscribe(() => {
  const next = progressStore.get().settings.language;
  if (next === activeLanguage) return;
  activeLanguage = next;
  setLang(next);
  void loadContentLanguage(next)
    .then(() => progressStore.set({ ...progressStore.get() }))
    .catch(() => pushToasts([{ kind: 'info', title: 'Lesson content could not be loaded in this language', body: 'Check your connection and try again. The interface has been switched.', icon: 'TriangleAlert' }]));
});

// Surface things that happened while away, and be upfront about data upgrades or problems.
setTimeout(() => {
  const startup: Omit<Toast, 'id'>[] = [...initial.toasts];
  if (loadedFromDisk.migratedFrom !== undefined)
    startup.push({ kind: 'info', title: 'Your progress was upgraded', body: 'Everything was kept. A backup of the old data is in Settings → Your data.', icon: 'ShieldCheck' });
  if (loadedFromDisk.corruptCopyKey)
    startup.push({ kind: 'info', title: 'Saved progress could not be read', body: 'A copy was kept. You can download it in Settings → Your data.', icon: 'TriangleAlert' });
  pushToasts(startup);
}, 600);

function apply(result: engine.EngineResult) {
  const before = levelInfo(progressStore.get().xp).level;
  progressStore.set(result.state);
  const after = levelInfo(result.state.xp).level;
  const toasts = after > before ? [...result.toasts, { kind: 'xp' as const, title: 'XP level {n}!', body: 'Your total XP reached a new level.', icon: 'Star', vars: { n: after } }] : result.toasts;
  pushToasts(toasts);
  if (after > before) setTimeout(() => sounds.levelUp(), 900);
}

// ───────────────────────── actions ─────────────────────────

export const actions = {
  /** The current progress, read once (for decisions that must not re-run on every change). */
  snapshot: () => progressStore.get(),
  tick() {
    apply(engine.tick(progressStore.get(), trustedNow()));
  },
  recordAnswer(input: engine.AnswerInput) {
    apply(engine.recordAnswer(progressStore.get(), input, trustedNow()));
  },
  saveResume(lessonId: string, resume: LessonResume | undefined) {
    progressStore.set(engine.saveResume(progressStore.get(), lessonId, resume));
  },
  /** v10: opens a treasure chest on the path. Returns the XP it held (0 if already opened or not reached). */
  openChest(chestId: string, afterLessonId: string) {
    const r = engine.openChest(progressStore.get(), chestId, afterLessonId);
    apply(r);
    return r.xp;
  },
  /** v10: finishes one level of a lesson; the last level completes the lesson. */
  completeLevel(input: engine.LevelResultInput) {
    const r = engine.completeLevel(progressStore.get(), input);
    apply(r);
    if (input.level >= input.levels) void reportLessonComplete(input.lessonId, progressStore.get().settings.timezone);
    return r.summary;
  },
  completeLesson(input: engine.LessonResultInput) {
    const r = engine.completeLesson(progressStore.get(), input);
    apply(r);
    void reportLessonComplete(input.lessonId, progressStore.get().settings.timezone);
    return r.summary;
  },
  /** v8: spends XP on a streak freeze. */
  buyStreakFreeze() {
    const r = engine.buyStreakFreeze(progressStore.get());
    if (r.ok) progressStore.set(r.state);
    return r;
  },
  /** v8: remembers the perks of the plan the server reported. */
  setPlanPerks(perks: NonNullable<ProgressState['planPerks']>) {
    const s = progressStore.get();
    const cur = s.planPerks;
    if (cur && cur.plan === perks.plan && cur.unlimitedHearts === perks.unlimitedHearts && cur.streakFreezes === perks.streakFreezes && (cur.badges ?? []).join() === (perks.badges ?? []).join() && !!cur.onlyGranted === !!perks.onlyGranted) return;
    progressStore.set({ ...s, planPerks: perks });
  },
  olympiadPart(problemId: string, partId: string, patch: Partial<import('../types').OlyPartAttempt>) {
    progressStore.set(engine.updateOlympiadPart(progressStore.get(), problemId, partId, patch));
  },
  addNote(problemId: string, partId: string, note: string) {
    progressStore.set(engine.addNotebookEntry(progressStore.get(), problemId, partId, note));
  },
  removeNote(id: string) {
    progressStore.set(engine.removeNotebookEntry(progressStore.get(), id));
  },
  setTimedSet(timed: ProgressState['olympiad']['timed']) {
    progressStore.set(engine.setTimedSet(progressStore.get(), timed));
  },
  /** Reserves today's curriculum lesson (idempotent). `server` when the server confirmed it. */
  reserveDailyLesson(lessonId: string, source: 'device' | 'server' = 'device') {
    progressStore.set(engine.reserveDailyLesson(progressStore.get(), lessonId, Date.now(), source));
  },
  /** Adopts the reservation the server holds (another tab or device chose today's lesson). */
  adoptServerDaily(lessonId: string, done: boolean) {
    let s = engine.reserveDailyLesson(progressStore.get(), lessonId, Date.now(), 'server');
    if (done && s.daily && !s.daily.completedAt) s = { ...s, daily: { ...s.daily, completedAt: new Date().toISOString() } };
    progressStore.set(s);
  },
  completePractice(input: engine.PracticeResultInput) {
    const r = engine.completePractice(progressStore.get(), input, trustedNow());
    apply(r);
    return { summary: r.summary, heartRestored: r.heartRestored };
  },
  completeUnitActivity(input: engine.UnitResultInput) {
    const r = engine.completeUnitActivity(progressStore.get(), input);
    apply(r);
    return r.summary;
  },
  completeExperiment(input: engine.ExperimentResultInput) {
    const r = engine.completeExperiment(progressStore.get(), input);
    apply(r);
    return r.summary;
  },
  exploreSimulation(simId: string) {
    apply(engine.exploreSimulation(progressStore.get(), simId));
  },
  recordSolved(input: { templateId: string; correct: boolean }) {
    const r = engine.recordSolved(progressStore.get(), input);
    apply(r);
    return r.xp;
  },
  viewFormula(id: string) {
    progressStore.set(engine.viewFormula(progressStore.get(), id));
    apply(engine.tick(progressStore.get()));
  },
  toggleFavoriteFormula(id: string) {
    progressStore.set(engine.toggleFavoriteFormula(progressStore.get(), id));
  },
  addStudyTime(seconds: number) {
    progressStore.set(engine.addStudyTime(progressStore.get(), seconds));
  },
  updateSettings(patch: Partial<Settings>) {
    const s = progressStore.get();
    progressStore.set({ ...s, settings: { ...s.settings, ...patch } });
  },
  updateProfile(patch: Partial<Profile>) {
    const s = progressStore.get();
    progressStore.set({ ...s, profile: { ...s.profile, ...patch } });
  },
  setCourse(courseId: string) {
    progressStore.set({ ...progressStore.get(), currentCourseId: courseId });
  },
  /** Saves the onboarding answers and, if there is one, the placement result. */
  finishOnboarding(profile: Partial<Profile>, settings: Partial<Settings>, placement?: DiagnosticResult) {
    let s = progressStore.get();
    s = { ...s, onboarded: true, profile: { ...s.profile, ...profile }, settings: { ...s.settings, ...settings } };
    if (placement) s = engine.applyPlacement(s, placement);
    progressStore.set(s);
  },
  /** Used when the placement assessment is taken again later. */
  applyPlacement(result: DiagnosticResult) {
    progressStore.set(engine.applyPlacement(progressStore.get(), result));
  },
  /** Forgets the placement: lessons unlock in order from the beginning again. Completed work is kept. */
  clearPlacement() {
    const s = progressStore.get();
    progressStore.set({ ...s, diagnostic: undefined, unlocked: [], currentCourseId: 'foundations' });
  },
  completeDailyChallenge(input: engine.SimpleResult) {
    const r = engine.completeDailyChallenge(progressStore.get(), input);
    apply(r);
    return r.summary;
  },
  completeWeeklyMixed(input: engine.SimpleResult) {
    const r = engine.completeWeeklyMixed(progressStore.get(), input);
    apply(r);
    return r.summary;
  },
  completeCourseFinal(input: engine.SimpleResult & { courseId: string }) {
    const r = engine.completeCourseFinal(progressStore.get(), input);
    apply(r);
    return r.summary;
  },
  markHomeVisited() {
    progressStore.set({ ...progressStore.get(), homeVisited: true });
  },
  recordProjectAttempt(projectId: string, taskId: string) {
    progressStore.set(engine.recordProjectAttempt(progressStore.get(), projectId, taskId));
  },
  recordProjectTask(projectId: string, taskId: string) {
    progressStore.set(engine.recordProjectTask(progressStore.get(), projectId, taskId));
  },
  completeProject(input: { projectId: string; correct: number; total: number; seconds: number }) {
    const r = engine.completeProject(progressStore.get(), input);
    apply(r);
    return r.summary;
  },
  recordBattle(input: Parameters<typeof engine.recordBattle>[1]) {
    const r = engine.recordBattle(progressStore.get(), input);
    apply(r);
    return r.summary;
  },
  resetProgress() {
    const s = progressStore.get();
    const fresh = engine.createInitialState();
    progressStore.set({ ...fresh, onboarded: true, profile: { ...s.profile, joinedAt: fresh.profile.joinedAt }, settings: s.settings });
  },
  exportProgress(): string {
    return JSON.stringify(progressStore.get(), null, 2);
  },
  /** Imports an export from any version. Throws if the file is not PhyLingo progress. */
  importProgress(json: string) {
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object' || !('xp' in parsed) || !('lessons' in parsed)) throw new Error('Not a PhyLingo progress file');
    progressStore.set(engine.tick(engine.migrate(parsed).state).state);
  },
  /**
   * Switches to the account's profile on this device. A brand-new account starts from the current
   * guest progress so nothing done before signing up is lost. Reloads to swap profiles cleanly.
   */
  /** `credential` (Google only) also joins the live league; that step may fail without blocking sign-in. */
  async signIn(account: Account, credential?: string) {
    const key = accountKey(accountId(account));
    const saved = localStorage.getItem(key);
    if (!saved) {
      const cur = progressStore.get();
      const username = cur.profile.username === 'Learner' && account.name ? account.name.slice(0, 24) : cur.profile.username;
      // Signing in means the student already has an account: never send them back through setup.
      localStorage.setItem(key, JSON.stringify({ ...cur, onboarded: true, profile: { ...cur.profile, username } }));
    } else {
      // Repairs accounts saved before this fix with setup unfinished.
      try {
        const st = JSON.parse(saved);
        if (st && !st.onboarded) localStorage.setItem(key, JSON.stringify({ ...st, onboarded: true }));
      } catch {}
    }
    if (credential) await exchangeGoogleCredential(credential, account);
    persistSession(account);
    location.reload();
  },
  signOut() {
    clearSession();
    location.reload();
  },
};

// ───────────────────────── hooks ─────────────────────────

export function useProgress(): ProgressState {
  return useSyncExternalStore(progressStore.subscribe, progressStore.get);
}

export function useToasts(): Toast[] {
  return useSyncExternalStore(toastStore.subscribe, toastStore.get);
}
