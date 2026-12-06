import { PLAN_ORDER, PLANS, type PlanId } from '../services/plans';
import type { ExperimentDef } from './types';

/**
 * v7: extension studies are for Plus or Pro. The plan comes from the server's entitlement
 * (services/plans.ts → GET /api/entitlement), never from anything stored in the browser. Core labs
 * are open to everyone.
 */
export function labUnlocked(def: Pick<ExperimentDef, 'tier'>, plan: PlanId): boolean {
  if (!def.tier) return true;
  return PLAN_ORDER.indexOf(plan) >= PLAN_ORDER.indexOf(def.tier);
}
/** The plan's display name for a tier ("Orbit · Explorer"). */
export const tierPlanName = (tier: 'plus' | 'pro') => PLANS[tier].name;
