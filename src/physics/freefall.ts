/** Vertical fall, positive direction = downward. */
export const RHO_AIR = 1.225; // kg/m³ at sea level

export interface FallBody {
  mass: number; // kg
  cd: number; // drag coefficient
  area: number; // cross-sectional area, m²
}

/** Quadratic drag deceleration coefficient k, where a_drag = k·v². */
export const dragK = (b: FallBody, rho = RHO_AIR) => (0.5 * rho * b.cd * b.area) / b.mass;

/** Speed at which drag balances weight: ½ρCdA·v² = mg. */
export const terminalVelocity = (b: FallBody, g: number, rho = RHO_AIR) => Math.sqrt(g / dragK(b, rho));

/** Ideal fall from height h with initial downward speed u (no air). */
export function idealFall(h: number, g: number, u = 0) {
  const time = (-u + Math.sqrt(u * u + 2 * g * h)) / g;
  return { time, impactSpeed: Math.sqrt(u * u + 2 * g * h) };
}

export interface FallState {
  t: number;
  y: number; // height above ground, m
  v: number; // downward speed, m/s
}

/** One RK4 step of dv/dt = g − k·v|v|, dy/dt = −v. Pass k = 0 for a vacuum. */
export function stepFall(s: FallState, dt: number, g: number, k: number): FallState {
  const acc = (v: number) => g - k * v * Math.abs(v);
  const k1v = acc(s.v);
  const k2v = acc(s.v + (dt / 2) * k1v);
  const k3v = acc(s.v + (dt / 2) * k2v);
  const k4v = acc(s.v + dt * k3v);
  const v = s.v + (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
  const y = s.y - (dt / 6) * (s.v + 2 * (s.v + (dt / 2) * k1v) + 2 * (s.v + (dt / 2) * k2v) + (s.v + dt * k3v));
  return { t: s.t + dt, y, v };
}

/** Integrates until the ground. Returns landing time and speed (linear interpolation on the last step). */
export function simulateFall(h: number, g: number, k: number, u = 0, dt = 0.001) {
  let s: FallState = { t: 0, y: h, v: u };
  for (let i = 0; i < 5_000_000; i++) {
    const n = stepFall(s, dt, g, k);
    if (n.y <= 0) {
      const f = s.y / (s.y - n.y);
      return { time: s.t + f * dt, impactSpeed: s.v + f * (n.v - s.v) };
    }
    s = n;
  }
  return { time: s.t, impactSpeed: s.v };
}
