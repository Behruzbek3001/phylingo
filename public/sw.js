/*
 * PhyLingo service worker — written by hand so there is no build-time dependency.
 *
 * What works offline after the first online visit: the whole app (every lesson, simulation,
 * formula and tool is part of the precached bundle) and all progress, which lives in localStorage.
 * What needs a connection: web fonts on the very first visit, and Google / Apple sign-in.
 *
 * The VERSION constant below is stamped by scripts/pwa-manifest.mjs with a hash of the build, so a new deployment
 * creates a new cache and the old one is removed on activation.
 */
const VERSION = '__BUILD__';
const CACHE = `phylingo-${VERSION}`;
const FONT_CACHE = 'phylingo-fonts';
// Static files do not vary per request. Some hosts add `Vary: Origin`, which would otherwise make
// the module-script requests of the page miss the copies stored during install — and break offline use.
const STATIC = { cacheName: CACHE, ignoreVary: true };

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const res = await fetch('./precache.json', { cache: 'no-store' });
      const files = await res.json();
      await cache.addAll(files);
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith('phylingo-') && k !== CACHE && k !== FONT_CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

// The page asks for this after the student accepts an update.
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Web fonts: serve from cache, refresh in the background.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE).then(async (cache) => {
        const hit = await cache.match(req, { ignoreVary: true });
        const fresh = fetch(req)
          .then((res) => {
            if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
            return res;
          })
          .catch(() => hit);
        return hit || fresh;
      }),
    );
    return;
  }

  if (url.origin !== self.location.origin) return; // sign-in scripts etc. always go to the network
  if (url.pathname.startsWith('/api/') || url.pathname === '/api') return; // live data: never cached

  // Page navigations: try the network so updates arrive, fall back to the cached app shell.
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(() => caches.match('./index.html', STATIC).then((r) => r || caches.match('./', STATIC))));
    return;
  }

  // Build assets are content-hashed, so cache-first is always safe.
  event.respondWith(
    caches.match(req, STATIC).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
          return res;
        }),
    ),
  );
});
