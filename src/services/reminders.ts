/**
 * The optional daily reminder. A browser can only show it while PhyLingo is open in a tab or
 * installed and running; when notifications are not allowed, Home shows the reminder instead.
 * Nothing is sent anywhere.
 */
import { progressStore } from '../state/store';
import { dayKey } from '../utils/date';
import { streakInfo } from '../state/selectors';

export type ReminderPermission = 'granted' | 'denied' | 'default' | 'unsupported';
export const reminderPermission = (): ReminderPermission => (typeof Notification === 'undefined' ? 'unsupported' : Notification.permission);
export async function requestReminderPermission(): Promise<ReminderPermission> {
  if (typeof Notification === 'undefined') return 'unsupported';
  try {
    return await Notification.requestPermission();
  } catch {
    return reminderPermission();
  }
}

/** Is the reminder due now: past the chosen time today and today's lesson not done? */
export function reminderDue(now = Date.now()) {
  const s = progressStore.get();
  const time = s.settings.reminderTime;
  if (!time) return false;
  const [h, m] = time.split(':').map(Number);
  const d = new Date(now);
  const at = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m).getTime();
  return now >= at && !s.activity[dayKey(d)]?.goalMet;
}

let timer: ReturnType<typeof setTimeout> | null = null;
let shownFor = '';
/** Schedules today's notification (re-run on start and whenever the time changes). */
export function scheduleReminder() {
  if (timer) clearTimeout(timer);
  const s = progressStore.get();
  if (!s.settings.reminderTime || reminderPermission() !== 'granted') return;
  const [h, m] = s.settings.reminderTime.split(':').map(Number);
  const now = new Date();
  let at = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m).getTime();
  if (at <= now.getTime()) at += 86_400_000;
  timer = setTimeout(() => {
    const today = dayKey(new Date());
    if (reminderDue() && shownFor !== today) {
      shownFor = today;
      try {
        new Notification('PhyLingo', { body: s.settings.language === 'uz' ? 'Bugungi darsingiz sizni kutmoqda.' : 'Your lesson for today is waiting.', tag: 'phylingo-daily' });
      } catch {
        /* some browsers only allow notifications from a service worker */
      }
    }
    scheduleReminder();
  }, Math.min(at - now.getTime(), 2 ** 31 - 1));
}

// ───────── v10: evening streak nudge ─────────

/** From this hour (in the learner's own time zone, Tashkent by default) an unkept streak is "at risk". */
export const STREAK_RISK_HOUR = 19;

/** Minutes past midnight now, in a time zone. */
function minutesIn(timeZone: string, now: number) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: 'numeric', hour12: false, timeZone }).formatToParts(new Date(now));
    const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24;
    const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    return h * 60 + m;
  } catch {
    const d = new Date(now);
    return d.getHours() * 60 + d.getMinutes();
  }
}

/**
 * v10: the learner has a streak, has not learned yet today, and it is evening where they live.
 * Home shows a banner, and (with notifications allowed) a notification is shown at 19:00.
 */
export function streakAtRisk(now = Date.now()): { at: boolean; streak: number } {
  const s = progressStore.get();
  const streak = streakInfo(s);
  const tz = s.settings.timezone || 'Asia/Tashkent';
  const at = streak.current > 0 && !streak.activeToday && minutesIn(tz, now) >= STREAK_RISK_HOUR * 60;
  return { at, streak: streak.current };
}

let nudgeTimer: ReturnType<typeof setTimeout> | null = null;
let nudgedFor = '';
/** Schedules the next evening check (re-run on start). Only while PhyLingo is open or installed. */
export function scheduleStreakNudge() {
  if (nudgeTimer) clearTimeout(nudgeTimer);
  if (reminderPermission() !== 'granted') return;
  const s = progressStore.get();
  const tz = s.settings.timezone || 'Asia/Tashkent';
  const now = Date.now();
  const wait = (((STREAK_RISK_HOUR * 60 - minutesIn(tz, now)) % 1440) + 1440) % 1440 || 1440;
  nudgeTimer = setTimeout(() => {
    const today = dayKey(new Date());
    const risk = streakAtRisk();
    if (risk.at && nudgedFor !== today) {
      nudgedFor = today;
      const uz = progressStore.get().settings.language === 'uz';
      try {
        new Notification('PhyLingo', { body: uz ? `${risk.streak} kunlik seriyangiz xavf ostida! Uni saqlash uchun bitta bosqichni tugating.` : `Your ${risk.streak}-day streak is at risk! Finish one level to keep it.`, tag: 'phylingo-streak' });
      } catch {
        /* some browsers only allow notifications from a service worker */
      }
    }
    scheduleStreakNudge();
  }, Math.min(wait * 60_000, 2 ** 31 - 1));
}
