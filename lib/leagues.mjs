// v10: weekly leagues, like Duolingo. Every signed-in learner who earns XP in a week joins a group of
// up to 20 learners in their tier. When the week ends (Monday 00:00 Tashkent time) the top 5 of a
// group move up a tier and the bottom 3 move down. v11: the app shows leagues only once at least
// MIN_ACTIVE learners have earned XP this week, so a league never looks empty. Results are settled lazily, the first time a
// learner is seen in the new week, so no scheduled job is needed.
import { periodOf, previousPeriod } from './periods.mjs';

export const TIERS = ['Bronze', 'Silver', 'Gold', 'Sapphire', 'Ruby', 'Emerald', 'Amethyst', 'Pearl', 'Obsidian', 'Diamond'];
export const GROUP_SIZE = 20;
export const PROMOTE = 5;
export const DEMOTE = 3;
/** Groups smaller than this never demote anyone (being bottom of three is not a fair verdict). */
export const DEMOTE_MIN_GROUP = 10;
/** Leagues are shown once this many learners have earned XP this week. */
export const MIN_ACTIVE = 10;
const TTL = 60 * 86_400;

const L = {
  tier: (uid) => `lg:tier:${uid}`,
  of: (week, uid) => `lg:of:${week}:${uid}`,
  group: (week, tier, n) => `lg:g:${week}:${tier}:${n}`,
  count: (week, tier) => `lg:n:${week}:${tier}`,
  settled: (week, uid) => `lg:done:${week}:${uid}`,
  last: (uid) => `lg:last:${uid}`,
};

const clampTier = (n) => Math.max(0, Math.min(TIERS.length - 1, Math.floor(Number(n) || 0)));

/** Promotion and demotion for a place in a group of a given size. */
export function outcome(rank, size, tier) {
  if (rank < PROMOTE && tier < TIERS.length - 1) return 'promoted';
  if (size >= DEMOTE_MIN_GROUP && rank >= size - DEMOTE && tier > 0) return 'demoted';
  return 'stayed';
}

/** Applies last week's result once (idempotent). Returns the learner's current tier. */
export async function settle(redis, uid, now) {
  const prev = previousPeriod('week', now).id;
  const [first, tierRaw, groupKey] = await redis.pipeline([
    ['SET', L.settled(prev, uid), '1', 'NX', 'EX', String(TTL)],
    ['GET', L.tier(uid)],
    ['GET', L.of(prev, uid)],
  ]);
  let tier = clampTier(tierRaw);
  if (first !== 'OK' || !groupKey) return tier;
  const [rank, size, score] = await redis.pipeline([
    ['ZREVRANK', groupKey, uid],
    ['ZCARD', groupKey],
    ['ZSCORE', groupKey, uid],
  ]);
  if (rank === null || rank === undefined) return tier;
  const result = outcome(Number(rank), Number(size) || 0, tier);
  const next = result === 'promoted' ? tier + 1 : result === 'demoted' ? tier - 1 : tier;
  await redis.pipeline([
    ['SET', L.tier(uid), String(next)],
    ['SET', L.last(uid), JSON.stringify({ week: prev, rank: Number(rank) + 1, size: Number(size) || 0, xp: Math.round(Number(score) || 0), result, from: TIERS[tier], to: TIERS[next] }), 'EX', String(TTL)],
  ]);
  tier = next;
  return tier;
}

/** Adds XP to the learner's group for this week, joining one first if needed. */
export async function addLeagueXp(redis, uid, xp, now) {
  if (!(xp > 0)) return;
  const week = periodOf('week', now).id;
  const tier = await settle(redis, uid, now);
  let [groupKey] = await redis.pipeline([['GET', L.of(week, uid)]]);
  if (!groupKey) {
    const [nRaw] = await redis.pipeline([['GET', L.count(week, tier)]]);
    let n = Number(nRaw) || 0;
    let size = 0;
    if (n > 0) [size] = await redis.pipeline([['ZCARD', L.group(week, tier, n)]]);
    if (n === 0 || Number(size) >= GROUP_SIZE) [n] = await redis.pipeline([['INCR', L.count(week, tier)], ['EXPIRE', L.count(week, tier), String(TTL)]]);
    groupKey = L.group(week, tier, Number(n));
    await redis.pipeline([['SET', L.of(week, uid), groupKey, 'EX', String(TTL)]]);
  }
  await redis.pipeline([['ZINCRBY', groupKey, String(xp), uid], ['EXPIRE', groupKey, String(TTL)]]);
}

/** The learner's league this week: tier, group standings with promotion and demotion zones, last result. */
export async function leagueView(redis, uid, now) {
  const p = periodOf('week', now);
  const tier = await settle(redis, uid, now);
  const [groupKey, lastRaw] = await redis.pipeline([['GET', L.of(p.id, uid)], ['GET', L.last(uid)]]);
  const last = lastRaw ? JSON.parse(lastRaw) : null;
  const [activeRaw] = await redis.pipeline([['ZCARD', `lb2:rank:week:${p.id}`]]);
  const active = Number(activeRaw) || 0;
  const base = { week: p.id, start: p.start, end: p.end, tier, tierName: TIERS[tier], tiers: TIERS, groupSize: GROUP_SIZE, promote: PROMOTE, demote: DEMOTE, active, minActive: MIN_ACTIVE, open: active >= MIN_ACTIVE, last: last && last.week === previousPeriod('week', now).id ? last : null };
  if (!groupKey) return { ...base, joined: false, entries: [] };
  const [flat] = await redis.pipeline([['ZREVRANGE', groupKey, '0', String(GROUP_SIZE + 10), 'WITHSCORES']]);
  const rows = [];
  for (let i = 0; i < (flat ?? []).length; i += 2) rows.push({ uid: flat[i], xp: Math.round(Number(flat[i + 1]) || 0) });
  const profiles = rows.length ? await redis.pipeline(rows.map((r) => ['HMGET', `player:${r.uid}`, 'name', 'glyph', 'color'])) : [];
  const social = rows.length ? await redis.pipeline(rows.map((r) => ['HMGET', `s5:prof:${r.uid}`, 'avatarId', 'avatarVer', 'username'])) : [];
  const size = rows.length;
  const entries = rows.map((r, i) => {
    const [name, glyph, color] = profiles[i] ?? [];
    const [avatarId, avatarVer, username] = social[i] ?? [];
    const avatar = avatarId === 'upload' && avatarVer ? { url: `/api/avatar?u=${r.uid}&v=${avatarVer}` } : avatarId ? { id: avatarId } : null;
    return { rank: i + 1, name: username || name || 'Learner', glyph: glyph || 'λ', color: color || '#0f766e', avatar, xp: r.xp, you: r.uid === uid, zone: outcome(i, size, tier) };
  });
  return { ...base, joined: true, entries };
}
