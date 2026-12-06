/**
 * Ideal projectile motion (no air resistance, uniform g).
 * Works for any launch height: the impact time is the positive root of
 * y(t) = h + v0·sinθ·t − ½gt² = 0, NOT the same-height range formula.
 */
export interface ProjectileInput {
  v0: number; // launch speed, m/s
  angleDeg: number; // above horizontal
  h: number; // launch height above the landing level, m (≥ 0)
  g: number; // m/s²
}

export interface ProjectileSolution {
  vx: number;
  vy0: number;
  flightTime: number;
  range: number;
  maxHeight: number;
  tPeak: number;
  impactSpeed: number;
  impactAngleDeg: number;
  position: (t: number) => { x: number; y: number };
  velocity: (t: number) => { vx: number; vy: number };
}

export function solveProjectile({ v0, angleDeg, h, g }: ProjectileInput): ProjectileSolution {
  const th = (angleDeg * Math.PI) / 180;
  const vx = v0 * Math.cos(th);
  const vy0 = v0 * Math.sin(th);
  const flightTime = (vy0 + Math.sqrt(vy0 * vy0 + 2 * g * h)) / g;
  const tPeak = Math.max(0, vy0 / g);
  const maxHeight = h + (vy0 > 0 ? (vy0 * vy0) / (2 * g) : 0);
  const vyImpact = vy0 - g * flightTime;
  return {
    vx,
    vy0,
    flightTime,
    range: vx * flightTime,
    maxHeight,
    tPeak,
    impactSpeed: Math.hypot(vx, vyImpact),
    impactAngleDeg: (Math.atan2(-vyImpact, vx) * 180) / Math.PI,
    position: (t) => ({ x: vx * t, y: h + vy0 * t - 0.5 * g * t * t }),
    velocity: (t) => ({ vx, vy: vy0 - g * t }),
  };
}

/** Same-height range formula. Only valid when launch and landing heights are equal. */
export const sameHeightRange = (v0: number, angleDeg: number, g: number) => (v0 * v0 * Math.sin((2 * angleDeg * Math.PI) / 180)) / g;
