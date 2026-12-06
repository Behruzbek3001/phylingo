/**
 * Search helpers shared by the app search and the Help Center: one folding rule (case, accents and
 * the several Uzbek apostrophes) and bilingual aliases, so a student can type what they would say.
 */
export const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[ʻʼ‘’'`]/g, '');

/** Each key also matches its alternatives (all folded). Uzbek terms point at the English words in titles. */
export const ALIASES: Record<string, string[]> = {
  ipho: ['olympiad', 'olimpiada', 'ipho'],
  collider: ['collider', 'hadron', 'lhc', 'kollayder'],
  kollayder: ['collider', 'hadron'],
  olimpiada: ['olympiad'],
  olympiad: ['olimpiada', 'ipho'],
  tezlik: ['speed', 'velocity'],
  tezlanish: ['acceleration'],
  kuch: ['force'],
  massa: ['mass'],
  energiya: ['energy'],
  ish: ['work'],
  quvvat: ['power'],
  impuls: ['momentum', 'impulse'],
  bosim: ['pressure'],
  harorat: ['temperature'],
  issiqlik: ['heat', 'thermal'],
  toqlqin: ['wave'],
  tolqin: ['wave'],
  yoruglik: ['light', 'optics'],
  linza: ['lens'],
  tok: ['current'],
  kuchlanish: ['voltage'],
  qarshilik: ['resistance'],
  elektr: ['electric', 'electricity'],
  magnit: ['magnet', 'magnetic'],
  mayatnik: ['pendulum'],
  ishqalanish: ['friction'],
  gravitatsiya: ['gravity', 'gravitation'],
  formula: ['formula', 'formulas'],
  laboratoriya: ['laboratory', 'lab'],
  tajriba: ['experiment', 'lab'],
  takrorlash: ['review'],
  xato: ['mistake', 'mistakes'],
  xatolar: ['mistakes'],
  speed: ['velocity', 'tezlik'],
  velocity: ['speed', 'tezlik'],
};

export const alternatives = (word: string): string[] => {
  const w = fold(word);
  return [w, ...(ALIASES[w] ?? []).map(fold)];
};

/** Every query word must match (directly or through an alias); title hits rank higher. 0 = no match. */
export function matchScore(title: string, hay: string, query: string): number {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return 0;
  const T = fold(title);
  const H = fold(hay);
  let total = 0;
  for (const w of words) {
    const alts = alternatives(w);
    const best = Math.max(...alts.map((a, i) => (T.startsWith(a) ? 5 : T.includes(a) ? 3 : H.includes(a) ? 1 : 0) - (i > 0 ? 0.5 : 0)));
    if (best <= 0) return 0;
    total += best;
  }
  return total;
}
