// Runs after `vite build`: lists every built file for the service worker to precache,
// and stamps the worker with a hash of that list so each deployment gets its own cache.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = 'dist';
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
const files = walk(dist)
  .map((f) => relative(dist, f).split('\\').join('/'))
  .filter((f) => f !== 'sw.js' && f !== 'precache.json' && !f.endsWith('.map'));
const hash = createHash('sha256');
for (const f of files.sort()) hash.update(f).update(readFileSync(join(dist, f)));
const version = hash.digest('hex').slice(0, 12);
writeFileSync(join(dist, 'precache.json'), JSON.stringify(['./', ...files.map((f) => `./${f}`)]));
const worker = readFileSync(join(dist, 'sw.js'), 'utf8');
const marker = "const VERSION = '__BUILD__';";
if (!worker.includes(marker)) {
  console.error('PWA: could not find the VERSION marker in dist/sw.js — the cache would never be refreshed.');
  process.exit(1);
}
writeFileSync(join(dist, 'sw.js'), worker.replace(marker, `const VERSION = '${version}';`));
const bytes = files.reduce((a, f) => a + statSync(join(dist, f)).size, 0);
console.log(`PWA: ${files.length} files precached (${(bytes / 1024).toFixed(0)} kB), cache version ${version}`);
