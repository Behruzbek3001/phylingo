/**
 * v11: anonymous usage counts (see lib/analytics.mjs). Events carry no user id: only what happened
 * ("level_done") and where ("f-intro:2", "/practice"). They are batched and sent every 15 seconds and
 * when the page is hidden. Nothing is sent from the dev server or a file opened from disk.
 */
type Ev = { e: 'view' | 'level_start' | 'level_done' | 'level_quit' | 'lesson_done' | 'practice_start' | 'practice_done' | 'signup'; k?: string };
const queue: Ev[] = [];
const enabled = () => import.meta.env.PROD && typeof location !== 'undefined' && location.protocol.startsWith('http');

function flush() {
  if (!queue.length || !enabled()) return;
  const events = queue.splice(0, 20);
  try {
    void fetch('/api/event', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ events }), keepalive: true }).catch(() => {});
  } catch {
    /* counts are best-effort */
  }
}
if (typeof window !== 'undefined') {
  setInterval(flush, 15_000);
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && flush());
}

export function track(e: Ev['e'], k = '') {
  queue.push({ e, k: k.slice(0, 60) });
  if (queue.length >= 20) flush();
}

/** A screen view, by section only ("/lesson", "/practice"), never the full address. */
export function trackView(pathname: string) {
  track('view', '/' + (pathname.split('/')[1] ?? ''));
}
