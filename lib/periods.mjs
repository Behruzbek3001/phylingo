/**
 * Leaderboard periods. One server-controlled time zone is used for every boundary:
 * Asia/Tashkent, which is UTC+5 all year (Uzbekistan has no daylight-saving time).
 *
 *   week  → Monday 00:00 to the next Monday 00:00         id "2026-11-16" (the Monday)
 *   month → the 1st 00:00 to the 1st of the next month     id "2026-11"
 *   year  → 1 January 00:00 to the next 1 January          id "2026"
 *
 * src/utils/periods.ts mirrors this for the app; tests check that they agree.
 */
export const TIME_ZONE = 'Asia/Tashkent';
export const TZ_OFFSET_MS = 5 * 3_600_000;
export const PERIOD_TYPES = ['week', 'month', 'year'];

const pad = (n) => String(n).padStart(2, '0');

/** Calendar fields of an instant, as seen in Tashkent. */
function local(ms) {
  const d = new Date(ms + TZ_OFFSET_MS);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate(), wd: (d.getUTCDay() + 6) % 7 };
}
/** The instant of a Tashkent wall-clock midnight. */
const midnight = (y, m, d) => Date.UTC(y, m, d) - TZ_OFFSET_MS;

/** The period of a given type containing `ms`: { type, id, start, end } (start inclusive, end exclusive, epoch ms). */
export function periodOf(type, ms) {
  const { y, m, d, wd } = local(ms);
  if (type === 'week') {
    const start = midnight(y, m, d - wd);
    const s = new Date(start + TZ_OFFSET_MS);
    return { type, id: `${s.getUTCFullYear()}-${pad(s.getUTCMonth() + 1)}-${pad(s.getUTCDate())}`, start, end: start + 7 * 86_400_000 };
  }
  if (type === 'month') return { type, id: `${y}-${pad(m + 1)}`, start: midnight(y, m, 1), end: midnight(y, m + 1, 1) };
  if (type === 'year') return { type, id: String(y), start: midnight(y, 0, 1), end: midnight(y + 1, 0, 1) };
  throw new Error(`unknown period type ${type}`);
}

/** The period with a given id, or null if the id is malformed. */
export function periodById(type, id) {
  if (typeof id !== 'string') return null;
  let probe;
  if (type === 'week' && /^\d{4}-\d{2}-\d{2}$/.test(id)) probe = Date.parse(id + 'T12:00:00Z');
  else if (type === 'month' && /^\d{4}-\d{2}$/.test(id)) probe = Date.parse(id + '-15T12:00:00Z');
  else if (type === 'year' && /^\d{4}$/.test(id)) probe = Date.parse(id + '-06-15T12:00:00Z');
  if (!Number.isFinite(probe)) return null;
  const p = periodOf(type, probe);
  return p.id === id ? p : null;
}

/** The period just before the one containing `ms`. */
export const previousPeriod = (type, ms) => periodOf(type, periodOf(type, ms).start - 1);
