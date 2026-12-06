/**
 * Block released on a straight incline (angle θ) from height h0 with speed v0 down the slope,
 * then sliding along a horizontal floor. The same kinetic friction coefficient μ acts on both.
 * Energies are in joules; "thermal" is the mechanical energy dissipated by friction.
 */
export interface RampInput {
  mass: number;
  h0: number;
  v0: number;
  mu: number;
  g: number;
  angleDeg: number;
}

export interface RampState {
  /** Distance travelled along the path (slope first, then floor), m. */
  s: number;
  v: number;
  t: number;
  onSlope: boolean;
  stopped: boolean;
}

export const slopeLength = (p: RampInput) => p.h0 / Math.sin((p.angleDeg * Math.PI) / 180);

export function rampAcceleration(p: RampInput, onSlope: boolean) {
  const th = (p.angleDeg * Math.PI) / 180;
  return onSlope ? p.g * (Math.sin(th) - p.mu * Math.cos(th)) : -p.mu * p.g;
}

export function heightAt(p: RampInput, s: number) {
  const L = slopeLength(p);
  return s >= L ? 0 : (L - s) * Math.sin((p.angleDeg * Math.PI) / 180);
}

/** Exact step for piecewise-constant acceleration. */
export function stepRamp(p: RampInput, st: RampState, dt: number): RampState {
  if (st.stopped) return st;
  const L = slopeLength(p);
  let { s, v, t } = st;
  let remaining = dt;
  for (let guard = 0; guard < 4 && remaining > 1e-12; guard++) {
    const onSlope = s < L - 1e-12;
    const a = rampAcceleration(p, onSlope);
    // Time to reach the bottom of the slope within this step, if applicable.
    let step = remaining;
    if (onSlope) {
      const d = L - s;
      const disc = v * v + 2 * a * d;
      if (disc >= 0) {
        const tHit = Math.abs(a) < 1e-12 ? (v > 0 ? d / v : Infinity) : (-v + Math.sqrt(disc)) / a;
        if (tHit >= 0 && tHit < step) step = tHit;
      }
    }
    // Friction can bring the block to rest but not reverse it.
    if (a < 0 && v + a * step <= 0) {
      const tStop = v / -a;
      s += v * tStop + 0.5 * a * tStop * tStop;
      t += tStop;
      return { s, v: 0, t, onSlope: s < L - 1e-12, stopped: true };
    }
    s += v * step + 0.5 * a * step * step;
    v += a * step;
    t += step;
    remaining -= step;
    if (onSlope && s >= L - 1e-9) s = Math.max(s, L);
  }
  if (v <= 0 && rampAcceleration(p, s < L - 1e-12) <= 0) return { s, v: 0, t, onSlope: s < L - 1e-12, stopped: true };
  return { s, v, t, onSlope: s < L - 1e-12, stopped: false };
}

export function rampEnergies(p: RampInput, st: Pick<RampState, 's' | 'v'>) {
  const kinetic = 0.5 * p.mass * st.v * st.v;
  const potential = p.mass * p.g * heightAt(p, st.s);
  const initial = p.mass * p.g * p.h0 + 0.5 * p.mass * p.v0 * p.v0;
  const th = (p.angleDeg * Math.PI) / 180;
  const L = slopeLength(p);
  const onSlopeDist = Math.min(st.s, L);
  const thermal = p.mu * p.mass * p.g * Math.cos(th) * onSlopeDist + p.mu * p.mass * p.g * Math.max(0, st.s - L);
  return { kinetic, potential, thermal, mechanical: kinetic + potential, initial };
}

/** Speed at the bottom of the slope from the work–energy theorem. */
export function speedAtBottom(p: RampInput) {
  const th = (p.angleDeg * Math.PI) / 180;
  const v2 = p.v0 * p.v0 + 2 * p.g * p.h0 - 2 * p.mu * p.g * Math.cos(th) * slopeLength(p);
  return Math.sqrt(Math.max(0, v2));
}
