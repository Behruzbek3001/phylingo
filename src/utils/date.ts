const pad = (n: number) => String(n).padStart(2, '0');

/** Local calendar date as YYYY-MM-DD. */
export function dayKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function parseDayKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key: string, n: number): string {
  const d = parseDayKey(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

export function daysBetween(a: string, b: string): number {
  return Math.round((parseDayKey(b).getTime() - parseDayKey(a).getTime()) / 86_400_000);
}

/** Monday 00:00 (local) of the week containing d. */
export function weekStart(d: Date = new Date()): Date {
  const s = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dow = (s.getDay() + 6) % 7; // Monday = 0
  s.setDate(s.getDate() - dow);
  return s;
}

/** Identifies a league week by its Monday date. */
export function weekId(d: Date = new Date()): string {
  return dayKey(weekStart(d));
}

export function weekProgressFraction(d: Date = new Date()): number {
  const start = weekStart(d).getTime();
  return Math.min(1, Math.max(0, (d.getTime() - start) / (7 * 86_400_000)));
}

export function timeUntilWeekEnd(d: Date = new Date()): string {
  const end = weekStart(d).getTime() + 7 * 86_400_000;
  const ms = end - d.getTime();
  const days = Math.floor(ms / 86_400_000);
  const hours = Math.floor((ms % 86_400_000) / 3_600_000);
  return days > 0 ? `${days}d ${hours}h` : `${hours}h ${Math.floor((ms % 3_600_000) / 60_000)}m`;
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${Math.round(seconds)}s`;
  const m = Math.round(seconds / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

export const WEEKDAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  uz: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'],
};

/**
 * Dates written out by hand: browsers' Uzbek locale data is incomplete (Chromium prints
 * "2026 M11 13"), so PhyLingo does not rely on it.
 *   formatDate(d, 'en') → "13 November 2026"     formatDate(d, 'uz') → "2026-yil 13-noyabr"
 *   formatMonth(d, 'en') → "November 2026"       formatMonth(d, 'uz') → "2026-yil noyabr"
 */
export function formatDate(d: Date | string, lang: string): string {
  const x = typeof d === 'string' ? (d.length === 10 ? parseDayKey(d) : new Date(d)) : d;
  return lang === 'uz' ? `${x.getFullYear()}-yil ${x.getDate()}-${MONTHS.uz[x.getMonth()]}` : `${x.getDate()} ${MONTHS.en[x.getMonth()]} ${x.getFullYear()}`;
}
export function formatMonth(d: Date | string, lang: string): string {
  const x = typeof d === 'string' ? (d.length === 10 ? parseDayKey(d) : new Date(d)) : d;
  return lang === 'uz' ? `${x.getFullYear()}-yil ${MONTHS.uz[x.getMonth()]}` : `${MONTHS.en[x.getMonth()]} ${x.getFullYear()}`;
}

// ───────────────────────── learning time zone (v5) ─────────────────────────

/** The device's IANA time zone, e.g. "Asia/Tashkent" (UTC when unknown). */
export function deviceTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

export function validTimeZone(tz: unknown): tz is string {
  if (typeof tz !== 'string' || !tz || tz.length > 64) return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** Wall-clock parts of a moment in a time zone. */
function zonedParts(now: number, tz: string) {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const p = Object.fromEntries(f.formatToParts(new Date(now)).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, min: +p.minute, s: +p.second };
}

/** The calendar date (YYYY-MM-DD) of a moment in a time zone. */
export function zonedDayKey(now: number, tz: string): string {
  const p = zonedParts(now, validTimeZone(tz) ? tz : 'UTC');
  return `${p.y}-${pad(p.m)}-${pad(p.d)}`;
}

/** The moment the next calendar day starts (midnight) in a time zone. */
export function nextZonedMidnight(now: number, tz: string): number {
  const zone = validTimeZone(tz) ? tz : 'UTC';
  const p = zonedParts(now, zone);
  // Offset of the zone right now, then midnight of the next wall-clock day minus that offset.
  const wallNow = Date.UTC(p.y, p.m - 1, p.d, p.h, p.min, p.s);
  const offset = wallNow - Math.floor(now / 1000) * 1000;
  let t = Date.UTC(p.y, p.m - 1, p.d + 1) - offset;
  // Correct for a daylight-saving change between now and midnight.
  const q = zonedParts(t, zone);
  if (q.h !== 0) t -= (q.h > 12 ? q.h - 24 : q.h) * 3_600_000;
  return t;
}

/** A reset time as local clock time, e.g. "00:00". */
export const resetTime = (at: number) => new Date(at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
