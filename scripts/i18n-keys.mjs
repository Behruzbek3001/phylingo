// Lists every interface string passed to t(), so the Uzbek dictionary can be checked for gaps.
//   node scripts/i18n-keys.mjs            → prints the keys
//   node scripts/i18n-keys.mjs --missing  → prints only keys with no Uzbek translation
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
const files = walk('src').filter((f) => /\.tsx?$/.test(f) && !f.includes('/i18n/') && !f.includes('/data/courses/') && !f.endsWith('lessonExtras.ts'));
export const keys = new Set();
const unescape = (s) => s.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, '\n');
for (const f of files) {
  const src = readFileSync(f, 'utf8');
  // t('…') and t("…") calls, including t(cond ? '…' : '…') branches.
  for (const m of src.matchAll(/\bt\(\s*((?:[^()]|\([^()]*\))*?)\)/gs)) {
    for (const lit of m[1].matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"/g)) {
      const k = unescape(lit[1] ?? lit[2]);
      // Skip things that are clearly not prose: ids, class names, css values.
      if (k.length > 1 && /[A-Za-z]/.test(k) && !/^[a-z0-9-]+$/.test(k)) keys.add(k);
    }
  }
}
if (process.argv[1]?.endsWith('i18n-keys.mjs')) {
  let list = [...keys].sort();
  if (process.argv.includes('--missing')) {
    // The dictionary is split by area in src/i18n/uz/*.ts.
    const uz = readdirSync('src/i18n/uz').map((f) => readFileSync(join('src/i18n/uz', f), 'utf8')).join('\n');
    list = list.filter((k) => !uz.includes(JSON.stringify(k)) && !uz.includes(`'${k.replace(/'/g, "\\'")}'`) && !(/^\w+$/.test(k) && new RegExp(`\\n\\s+${k}:`).test(uz)));
  }
  console.log(list.join('\n'));
  console.error(`${list.length} keys`);
}
