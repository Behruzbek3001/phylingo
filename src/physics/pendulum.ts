/** Simple pendulum: θ'' = −(g/L)·sinθ − b·θ'. Angles in radians. */
export interface PendulumState {
  theta: number;
  omega: number;
}

export function stepPendulum(s: PendulumState, dt: number, g: number, L: number, damping = 0): PendulumState {
  const f = (th: number, w: number) => [w, -(g / L) * Math.sin(th) - damping * w] as const;
  const [a1, b1] = f(s.theta, s.omega);
  const [a2, b2] = f(s.theta + (dt / 2) * a1, s.omega + (dt / 2) * b1);
  const [a3, b3] = f(s.theta + (dt / 2) * a2, s.omega + (dt / 2) * b2);
  const [a4, b4] = f(s.theta + dt * a3, s.omega + dt * b3);
  return {
    theta: s.theta + (dt / 6) * (a1 + 2 * a2 + 2 * a3 + a4),
    omega: s.omega + (dt / 6) * (b1 + 2 * b2 + 2 * b3 + b4),
  };
}

/** Small-angle period — accurate to about 1% below 23°. */
export const smallAnglePeriod = (L: number, g: number) => 2 * Math.PI * Math.sqrt(L / g);

/** Exact undamped period for amplitude θ0 via the arithmetic–geometric mean: T = 2π√(L/g) / AGM(1, cos(θ0/2)). */
export function exactPeriod(L: number, g: number, theta0: number) {
  let a = 1;
  let b = Math.cos(theta0 / 2);
  for (let i = 0; i < 40 && Math.abs(a - b) > 1e-15; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)];
  return smallAnglePeriod(L, g) / a;
}

/** Mechanical energy per unit mass, measured from the lowest point. */
export const pendulumEnergy = (s: PendulumState, g: number, L: number) => ({
  kinetic: 0.5 * (s.omega * L) ** 2,
  potential: g * L * (1 - Math.cos(s.theta)),
});
