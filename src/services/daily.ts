/**
 * The server side of the daily curriculum lesson (lib/social.mjs). For a signed-in student the
 * server holds today's reservation, so two tabs or two devices agree. Guests use the same rule on
 * the device (state/daily.ts).
 */
import { call, liveToken } from './liveApi';

export type ServerDecision =
  | { source: 'server'; ok: true; lessonId: string; review?: boolean; nextDayAt: number; day?: string }
  | { source: 'server'; ok: false; reserved: string; done: boolean; day: string; nextDayAt: number }
  /** A guest: the device rule applies. */
  | { source: 'device' }
  /** Signed in but the server could not be reached: a NEW lesson cannot be verified right now. */
  | { source: 'offline' };

export async function requestLessonPlace(lessonId: string, timezone: string): Promise<ServerDecision> {
  if (!liveToken()) return { source: 'device' };
  try {
    const r = await call<{ ok: true; lessonId: string; review?: boolean; nextDayAt: number; day?: string }>('POST', 'daily/start', { lessonId, timezone });
    return { source: 'server', ...r };
  } catch (e) {
    const err = e as { status?: number; body?: { reserved?: string; done?: boolean; day?: string; nextDayAt?: number } };
    if (err.status === 429 && err.body?.reserved) return { source: 'server', ok: false, reserved: err.body.reserved, done: !!err.body.done, day: err.body.day ?? '', nextDayAt: err.body.nextDayAt ?? Date.now() + 86_400_000 };
    // No database (503) behaves like a guest; a network failure is "offline".
    if (err.status === 503 || err.status === 404) return { source: 'device' };
    return { source: 'offline' };
  }
}

export interface CompletionResult {
  counted: boolean;
  day?: string;
  sharedDay?: string;
  repeated?: boolean;
  reason?: string;
}

/** Records the completion on the server (friend streaks, other devices). Retries once; never throws. */
export async function reportLessonComplete(lessonId: string, timezone: string): Promise<CompletionResult | null> {
  if (!liveToken()) return null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      // The same request repeated returns the original result, so a retry is always safe.
      return await call<CompletionResult>('POST', 'daily/complete', { lessonId, timezone });
    } catch {
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
  return null;
}
