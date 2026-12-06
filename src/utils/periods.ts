/**
 * Leaderboard periods in the app. Mirrors lib/periods.mjs (the server decides; this is for labels
 * and countdowns). One time zone for every boundary: Asia/Tashkent, UTC+5 all year.
 */
export type PeriodType = 'week' | 'month' | 'year';
export interface Period {
  type: PeriodType;
  id: string;
  start: number;
  end: number;
}

export const TIME_ZONE = 'Asia/Tashkent';
const OFFSET = 5 * 3_600_000;
const pad = (n: number) => String(n).padStart(2, '0');
const midnight = (y: number, m: number, d: number) => Date.UTC(y, m, d) - OFFSET;

export function periodOf(type: PeriodType, ms: number): Period {
  const d = new Date(ms + OFFSET);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth();
  if (type === 'week') {
    const start = midnight(y, m, d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
    const s = new Date(start + OFFSET);
    return { type, id: `${s.getUTCFullYear()}-${pad(s.getUTCMonth() + 1)}-${pad(s.getUTCDate())}`, start, end: start + 7 * 86_400_000 };
  }
  if (type === 'month') return { type, id: `${y}-${pad(m + 1)}`, start: midnight(y, m, 1), end: midnight(y, m + 1, 1) };
  return { type, id: String(y), start: midnight(y, 0, 1), end: midnight(y + 1, 0, 1) };
}

/** Time left until `end`, rounded down to whole minutes. */
export function countdown(end: number, now: number) {
  const mins = Math.max(0, Math.floor((end - now) / 60_000));
  return { days: Math.floor(mins / 1440), hours: Math.floor((mins % 1440) / 60), minutes: mins % 60 };
}

/** The Tashkent calendar date of an instant (for labels: "17–23 November"). */
export function tashkentDate(ms: number) {
  const d = new Date(ms + OFFSET);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth(), day: d.getUTCDate() };
}

/** "17–23 November", "30 November – 6 December", "November 2026", "2026" (and the Uzbek forms). */
export function periodLabel(p: Pick<Period, 'type' | 'start' | 'end'>, lang: string, months: { en: string[]; uz: string[] }): string {
  const a = tashkentDate(p.start);
  const M = lang === 'uz' ? months.uz : months.en;
  if (p.type === 'year') return lang === 'uz' ? `${a.year}-yil` : String(a.year);
  if (p.type === 'month') return lang === 'uz' ? `${a.year}-yil ${M[a.month]}` : `${M[a.month]} ${a.year}`;
  const b = tashkentDate(p.end - 1);
  if (lang === 'uz') return a.month === b.month ? `${a.day}–${b.day}-${M[a.month]}` : `${a.day}-${M[a.month]} – ${b.day}-${M[b.month]}`;
  return a.month === b.month ? `${a.day}–${b.day} ${M[a.month]}` : `${a.day} ${M[a.month]} – ${b.day} ${M[b.month]}`;
}
