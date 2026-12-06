/**
 * A clock the student cannot wind forward (v6). When PhyLingo's server is reachable, the time of
 * its responses (the HTTP Date header) gives the device clock's offset; time-based rules — heart
 * refills — then use device time corrected by that offset. Without a server reading the device
 * clock is used as it is.
 */
let offsetMs = 0;
let measured = false;

/** Device time corrected by the last server reading. */
export const trustedNow = () => Date.now() + offsetMs;
export const clockMeasured = () => measured;

/** Records the server time from a response (ignores readings that are obviously broken). */
export function noteServerTime(dateHeader: string | null, sentAt: number, receivedAt: number) {
  if (!dateHeader) return;
  const server = Date.parse(dateHeader);
  if (!Number.isFinite(server)) return;
  // The header has one-second resolution; take the middle of the round trip.
  const off = server + 500 - (sentAt + receivedAt) / 2;
  if (Math.abs(off) > 366 * 86_400_000) return;
  // Small differences are network jitter, not a wrong clock.
  offsetMs = Math.abs(off) < 5000 ? 0 : off;
  measured = true;
}
