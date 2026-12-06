import { describe, expect, it } from 'vitest';
import { AVATARS, DEFAULT_AVATAR_ID, NEW_AVATARS, getAvatar } from '../src/data/avatars';
import { UZ } from '../src/i18n/uz';

// The server accepts avatar ids of this shape (lib/social.mjs).
const AVATAR_ID = /^[a-z]+-[a-z0-9-]{1,24}$/;
// Ids students may already have saved (v5). They must keep drawing.
const V5_IDS = ['piko-happy', 'piko-excited', 'space-astronaut', 'space-rocket', 'animal-owl', 'animal-fox', 'lab-scientist', 'physics-atom', 'physics-pendulum', 'physics-apple'];

describe('avatars (v6)', () => {
  it('offers 72 avatars in eight families (v9: People and Creatures first), with unique ids the server accepts', () => {
    expect(NEW_AVATARS).toHaveLength(72);
    expect(new Set(NEW_AVATARS.map((a) => a.theme)).size).toBe(8);
    expect(NEW_AVATARS.slice(0, 24).map((a) => a.theme)).toEqual([...Array(12).fill('people'), ...Array(12).fill('creatures')]);
    const ids = AVATARS.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(AVATAR_ID);
    expect(getAvatar(DEFAULT_AVATAR_ID)?.theme).not.toBe('classic');
  });
  it('keeps every earlier id drawing (stable ids)', () => {
    for (const id of V5_IDS) expect(getAvatar(id), id).toBeDefined();
  });
  it('names and describes each new avatar in English and Uzbek', () => {
    for (const a of NEW_AVATARS) {
      expect(a.blurb, a.id).toBeTruthy();
      expect(UZ[a.label], a.label).toBeTruthy();
      expect(UZ[a.blurb!], a.blurb).toBeTruthy();
    }
  });
  it('v7: every Piko and explorer avatar names its colour, in English and Uzbek', () => {
    const v7 = NEW_AVATARS.filter((a) => a.theme === 'piko' || a.theme === 'explorer');
    expect(v7).toHaveLength(16);
    expect(new Set(v7.map((a) => a.colour)).size).toBe(16);
    for (const a of v7) expect(UZ[a.colour!], a.colour).toBeTruthy();
  });
});

import PLAN_CONFIG from '../lib/plans.json';
describe('plans (v6): one shared definition', () => {
  it('v8: physics names, stable ids, unlimited lessons for all, unlimited hearts and more freezes on paid plans', () => {
    expect(PLAN_CONFIG.order).toEqual(['free', 'plus', 'pro']);
    expect(Object.values(PLAN_CONFIG.plans).map((p) => p.name)).toEqual(['Photon · Free', 'Orbit · Explorer', 'Pulsar · Scholar']);
    expect(PLAN_CONFIG.comparison.find((r) => r.feature === 'Lessons per day')).toMatchObject({ free: 'Unlimited', plus: 'Unlimited', pro: 'Unlimited' });
    expect([PLAN_CONFIG.plans.free.unlimitedHearts, PLAN_CONFIG.plans.plus.unlimitedHearts, PLAN_CONFIG.plans.pro.unlimitedHearts]).toEqual([false, true, true]);
    expect([PLAN_CONFIG.plans.free.streakFreezes, PLAN_CONFIG.plans.plus.streakFreezes, PLAN_CONFIG.plans.pro.streakFreezes]).toEqual([2, 3, 5]);
    // Every row differs only where the app enforces it; yes/no cells are shown as ✓ / ✗.
    for (const r of PLAN_CONFIG.comparison) for (const k of ['free', 'plus', 'pro'] as const) expect(r[k]).toBeTruthy();
    expect(PLAN_CONFIG.plans.free.aiRequestsPerDay).toBe(3);
    expect(PLAN_CONFIG.plans.plus.aiRequestsPerDay).toBe(20);
    expect(PLAN_CONFIG.plans.pro.aiRequestsPerDay).toBe(100);
  });
  it('translates every name, audience and comparison cell', () => {
    const strings = new Set<string>();
    for (const p of Object.values(PLAN_CONFIG.plans)) (strings.add(p.name), strings.add(p.audience));
    for (const r of PLAN_CONFIG.comparison) for (const k of ['feature', 'free', 'plus', 'pro'] as const) if (!['yes', 'no', '{n}'].includes(r[k])) strings.add(r[k]);
    for (const s of strings) expect(UZ[s], s).toBeTruthy();
  });
});

import { PARTS, decodeChoice, encodeChoice, isMakerId, randomChoice } from '../src/data/avatarMaker';
describe('v9 avatar maker', () => {
  it('turns any choice into an id the server accepts, and back', () => {
    for (let i = 0; i < 50; i++) {
      const c = randomChoice();
      const id = encodeChoice(c);
      expect(id).toMatch(AVATAR_ID);
      expect(isMakerId(id)).toBe(true);
      expect(decodeChoice(id)).toEqual(c);
      expect(getAvatar(id)?.theme).toBe('custom');
    }
  });
  it('names every part and option in Uzbek', () => {
    for (const p of PARTS) {
      expect(UZ[p.label], p.label).toBeTruthy();
      for (const o of p.options) expect(UZ[o.label], o.label).toBeTruthy();
    }
  });
});
