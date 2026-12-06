/**
 * Photon · Free, Orbit · Explorer and Pulsar · Scholar (ids free/plus/pro) in the app. The server decides which plan a learner has (/api/entitlement);
 * the app never trusts its own copy. Until a payment provider is connected, nobody can buy a plan,
 * so — unless lib/plans.json says otherwise — nothing is locked: features that will belong to a
 * paid plan stay open to everyone, and the Plans page says pricing is being prepared.
 */
import { useEffect, useState } from 'react';
import PLAN_CONFIG from '../../lib/plans.json';
import { call, liveToken } from './liveApi';

export type PlanId = 'free' | 'plus' | 'pro';
export type Feature = 'expandedLabs' | 'battleHistory' | 'battleTrends';
export interface PlanDef {
  name: string;
  /** One sentence: who the plan is for. */
  audience: string;
  aiRequestsPerDay: number;
  /** v8: paid plans never run out of hearts. */
  unlimitedHearts: boolean;
  /** v8: how many streak freezes the learner can hold. */
  streakFreezes: number;
  labs: 'intro' | 'full';
  expandedLabs: boolean;
  insights: 'core' | 'trends' | 'history';
  battleStats: 'basic' | 'history' | 'trends';
}
export const PLANS = PLAN_CONFIG.plans as Record<PlanId, PlanDef>;
export const PLAN_ORDER = PLAN_CONFIG.order as PlanId[];
export interface ComparisonRow {
  feature: string;
  free: string;
  plus: string;
  pro: string;
  limit?: 'aiRequestsPerDay' | 'streakFreezes';
  entitlement?: 'labs' | 'insights' | 'battleStats' | 'unlimitedHearts';
  /** Available to everyone today, or a benefit planned for when paid plans launch. */
  availability: 'today' | 'planned';
}
export const COMPARISON = PLAN_CONFIG.comparison as ComparisonRow[];

export interface PlanState {
  plan: PlanId;
  /** A payment provider is connected on the server. */
  billing: boolean;
  /** Prices from the server, only when billing is configured. */
  prices: Partial<Record<PlanId, { monthly?: string; yearly?: string }>> | null;
  /** v9: who takes the payment: Payme (one month at a time) or Stripe (a monthly subscription). */
  provider?: 'payme' | 'stripe' | 'other' | null;
  loaded: boolean;
  /** v8: individual grants from the server (Founder badge, unlimited hearts). */
  grants?: { badges: string[]; unlimitedHearts: boolean; onlyGranted?: boolean };
  allows: (f: Feature) => boolean;
}

export function planAllows(plan: PlanId, f: Feature, billing: boolean, gateWhenBillingInactive = PLAN_CONFIG.gateWhenBillingInactive): boolean {
  if (!billing && !gateWhenBillingInactive) return true;
  const p = PLANS[plan] ?? PLANS.free;
  if (f === 'expandedLabs') return p.expandedLabs;
  if (f === 'battleHistory') return p.battleStats === 'history' || p.battleStats === 'trends';
  return p.battleStats === 'trends';
}

let cache: Promise<Omit<PlanState, 'allows' | 'loaded'>> | null = null;

async function loadPlan(): Promise<Omit<PlanState, 'allows' | 'loaded'>> {
  const none = { plan: 'free' as PlanId, billing: false, prices: null };
  if (typeof location === 'undefined' || !location.protocol.startsWith('http')) return none;
  try {
    const plans = await call<{ billing: boolean; prices: PlanState['prices']; provider?: PlanState['provider'] }>('GET', 'plans', undefined, false);
    const ent = liveToken() ? await call<{ plan: PlanId; grants?: PlanState['grants'] }>('GET', 'entitlement') : { plan: 'free' as PlanId, grants: undefined };
    return { plan: PLANS[ent.plan] ? ent.plan : 'free', billing: !!plans.billing, prices: plans.prices ?? null, provider: plans.provider ?? null, grants: ent.grants };
  } catch {
    return none;
  }
}

/** The learner's plan as the server reports it (Free when the server cannot be reached). */
export function usePlan(): PlanState {
  const [s, setS] = useState<Omit<PlanState, 'allows'>>({ plan: 'free', billing: false, prices: null, loaded: false });
  useEffect(() => {
    let alive = true;
    void (cache ??= loadPlan()).then((r) => alive && setS({ ...r, loaded: true }));
    return () => {
      alive = false;
    };
  }, []);
  return { ...s, allows: (f) => planAllows(s.plan, f, s.billing) };
}

/** Forget the cached plan (after signing in or out). */
export const refreshPlan = () => {
  cache = null;
};
