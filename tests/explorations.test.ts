import { expect, it } from 'vitest';
import { binary, coupled, immersion } from '../src/physics/explorations';
it('balances buoyancy and tank support', () => {
  for (const rho of [600, 1000, 1700]) {
    const f = immersion(rho, 1000);
    expect(f.support + f.buoyancy).toBeCloseTo(f.weight);
    expect(f.fraction).toBe(Math.min(1, rho / 1000));
  }
});
it('orbits the common centre of mass', () => {
  const s = binary(3, 4, 4);
  expect(s.r1).toBe(3 * s.r2);
  expect(s.r1 + s.r2).toBe(4);
  expect(s.angle).toBeCloseTo(2 * Math.PI);
});
it('decouples and transfers displacement in opposite phase', () => {
  expect(coupled(4, 0, 1).x2).toBe(0);
  expect(coupled(1, 1.5, Math.PI).x2).toBeCloseTo(-0.2);
});
