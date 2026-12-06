/**
 * Two-body orbit of a small satellite about a fixed central mass (point-mass gravity, no drag).
 * mu = G·M is the gravitational parameter in m³/s². Positions in metres, velocities in m/s.
 */
export const G = 6.674e-11;
export const EARTH = { mass: 5.972e24, radius: 6.371e6 };

export interface OrbitState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  t: number;
}

export const circularSpeed = (mu: number, r: number) => Math.sqrt(mu / r);
export const escapeSpeed = (mu: number, r: number) => Math.sqrt((2 * mu) / r);
export const circularPeriod = (mu: number, r: number) => 2 * Math.PI * Math.sqrt((r * r * r) / mu);

export type OrbitKind = 'circular' | 'elliptical' | 'parabolic' | 'hyperbolic';

export interface OrbitElements {
  /** Specific orbital energy v²/2 − μ/r, J/kg. Negative = bound. */
  energy: number;
  /** Specific angular momentum, m²/s. */
  angularMomentum: number;
  eccentricity: number;
  /** Semi-major axis (negative for hyperbolic, Infinity for parabolic). */
  semiMajorAxis: number;
  periapsis: number;
  apoapsis: number;
  /** Orbital period, or Infinity for an escape trajectory. */
  period: number;
  kind: OrbitKind;
}

export function orbitElements(mu: number, s: Pick<OrbitState, 'x' | 'y' | 'vx' | 'vy'>): OrbitElements {
  const r = Math.hypot(s.x, s.y);
  const v2 = s.vx * s.vx + s.vy * s.vy;
  const energy = v2 / 2 - mu / r;
  const h = s.x * s.vy - s.y * s.vx;
  const eccentricity = Math.sqrt(Math.max(0, 1 + (2 * energy * h * h) / (mu * mu)));
  const semiMajorAxis = Math.abs(energy) < 1e-9 * (mu / r) ? Infinity : -mu / (2 * energy);
  const p = (h * h) / mu;
  const periapsis = p / (1 + eccentricity);
  const bound = energy < 0 && eccentricity < 1;
  const apoapsis = bound ? p / (1 - eccentricity) : Infinity;
  const kind: OrbitKind = !bound ? (Math.abs(eccentricity - 1) < 1e-3 ? 'parabolic' : 'hyperbolic') : eccentricity < 0.01 ? 'circular' : 'elliptical';
  return { energy, angularMomentum: h, eccentricity, semiMajorAxis, periapsis, apoapsis, period: bound ? 2 * Math.PI * Math.sqrt(semiMajorAxis ** 3 / mu) : Infinity, kind };
}

/** Velocity-Verlet (leapfrog) step — symplectic, so orbital energy does not drift over many orbits. */
export function stepOrbit(mu: number, s: OrbitState, dt: number): OrbitState {
  const acc = (x: number, y: number) => {
    const r3 = Math.hypot(x, y) ** 3;
    return [(-mu * x) / r3, (-mu * y) / r3] as const;
  };
  const [ax, ay] = acc(s.x, s.y);
  const x = s.x + s.vx * dt + 0.5 * ax * dt * dt;
  const y = s.y + s.vy * dt + 0.5 * ay * dt * dt;
  const [ax2, ay2] = acc(x, y);
  return { x, y, vx: s.vx + 0.5 * (ax + ax2) * dt, vy: s.vy + 0.5 * (ay + ay2) * dt, t: s.t + dt };
}

export const gravityForce = (mu: number, m: number, r: number) => (mu * m) / (r * r);
