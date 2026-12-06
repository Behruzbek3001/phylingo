import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { contentReady, pushToasts } from './state/store';
import './styles/global.css';
import './styles/app.css';

// Wait for the learning content in the saved language, so nothing flashes in the wrong language.
void contentReady.then(() =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  ),
);

// Installable + offline: only for real deployments (never for the dev server or a file opened from disk).
if (import.meta.env.PROD && 'serviceWorker' in navigator && location.protocol.startsWith('http')) {
  // v10: a new deployment takes over at the next safe moment instead of waiting for every tab to
  // close. The new worker activates at once; the page reloads straight away unless a lesson or
  // challenge is open, in which case it reloads on the next screen change (never mid-question).
  const busy = () => /^\/(lesson|unit\/|course\/[^/]+\/final|practice\/session|challenge\/|practice\/olympiad\/|battle\/room|lab\/)/.test(location.pathname);
  let pending = false;
  const reloadWhenSafe = () => {
    if (!busy()) return location.reload();
    pending = true;
  };
  const onRoute = () => pending && !busy() && location.reload();
  window.addEventListener('popstate', onRoute);
  for (const m of ['pushState', 'replaceState'] as const) {
    const orig = history[m].bind(history);
    history[m] = (...args: Parameters<History['pushState']>) => {
      orig(...args);
      onRoute();
    };
  }
  window.addEventListener('load', () => {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => hadController && reloadWhenSafe());
    navigator.serviceWorker
      .register(`${import.meta.env.BASE_URL}sw.js`)
      .then((reg) => {
        const activate = (w: ServiceWorker | null) => w?.postMessage('SKIP_WAITING');
        if (reg.waiting && navigator.serviceWorker.controller) activate(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          worker?.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              pushToasts([{ kind: 'info', title: 'A new version of PhyLingo is ready', body: 'It opens as soon as you finish what you are doing. Your progress is kept.', icon: 'ShieldCheck' }]);
              activate(worker);
            }
          });
        });
        // A tab left open for days still notices new deployments.
        const check = () => document.visibilityState === 'visible' && reg.update().catch(() => {});
        document.addEventListener('visibilitychange', check);
        setInterval(check, 30 * 60 * 1000);
      })
      .catch(() => {
        /* offline support is optional; the app works without it */
      });
  });
}

// Dev-only hook used by the end-to-end test script to look up answers.
if (import.meta.env.DEV) {
  import('./data/curriculum').then((m) => ((window as unknown as Record<string, unknown>).__phylingo = { lessons: m.ALL_LESSONS.map((r) => r.lesson), units: m.ALL_UNITS.map((u) => u.unit) }));
  import('./data/diagnostic').then((m) => ((window as unknown as Record<string, unknown>).__placement = m.PLACEMENT_BANK));
  import('./services/narration').then((m) => ((window as unknown as Record<string, unknown>).__narration = m.narrationStats));
  // Settings changes from tests (language, voice mode) go through the same store action the UI uses.
  import('./state/store').then((m) => ((window as unknown as Record<string, unknown>).__settings = (p: Record<string, unknown>) => m.actions.updateSettings(p)));
}
