/**
 * One-dimensional collision of two bodies in an isolated system.
 * e is the coefficient of restitution: 1 = perfectly elastic, 0 = perfectly inelastic (they stick).
 * Momentum is conserved for every e; kinetic energy only for e = 1.
 */
export function collide1D(m1: number, u1: number, m2: number, u2: number, e: number) {
  const p = m1 * u1 + m2 * u2;
  const M = m1 + m2;
  const v1 = (p - m2 * e * (u1 - u2)) / M;
  const v2 = (p + m1 * e * (u1 - u2)) / M;
  const keBefore = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
  const keAfter = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  return { v1, v2, momentumBefore: p, momentumAfter: m1 * v1 + m2 * v2, keBefore, keAfter, keLost: keBefore - keAfter };
}
