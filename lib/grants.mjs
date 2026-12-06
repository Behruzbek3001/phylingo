/**
 * v8: special grants decided by the server, never by the app: badges nobody can earn by playing
 * (Founder, Team) and individual perks such as unlimited hearts. Keyed by PhyLingo account id (uid).
 * More grants can be added without a code change through the GRANTS env variable (JSON of the same
 * shape), which is merged over this list.
 */
export const GRANTS = {
  // Nabijonov Behruzbek, founder of PhyLingo.
  e65410c2058ed077dd8c1e132b4977bc: { badges: ['founder'], unlimitedHearts: true, onlyGranted: true },
};

/** Badges that only the server can give. The app strips them from anything a student sends. */
export const GRANTED_ONLY = new Set(['founder', 'team']);

/** Badges a student earns by playing; the app reports them and the server keeps only these ids. */
export const EARNED_BADGES = new Set(['first-lesson', 'lessons-25', 'lessons-100', 'streak-7', 'streak-30', 'streak-100', 'perfect-10', 'lab-10', 'course-master', 'xp-5000']);

export function grantsFor(uid, env = globalThis.process?.env ?? {}) {
  let extra = {};
  try {
    extra = env.GRANTS ? JSON.parse(env.GRANTS) : {};
  } catch {
    extra = {};
  }
  const g = { ...GRANTS, ...extra }[uid];
  if (!g) return { badges: [], unlimitedHearts: false };
  // onlyGranted: show just the granted badges (the founder shows only Founder, no earned badges).
  return { badges: Array.isArray(g.badges) ? g.badges.filter((b) => GRANTED_ONLY.has(b)) : [], unlimitedHearts: !!g.unlimitedHearts, ...(g.onlyGranted ? { onlyGranted: true } : {}) };
}
