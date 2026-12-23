import { it, expect } from 'vitest';
import { burn, springMotion, feather } from '../src/physics/liveLabs';
import { stepFall, dragK, idealFall, circularPeriod, G, EARTH } from '../src/physics';
import { deltaV } from '../src/lab/benchPhysics';
it('predicts a slower feather in air and identical vacuum trajectories', () => {
  const ball = { mass: 4, cd: 0.47, area: 0.0079 };
  function fall(k: number) {
    let s = { t: 0, v: 0, y: 5 };
    while (s.y > 0 && s.t < 10) s = stepFall(s, 0.001, 9.81, k);
    return s.t;
  }
  expect(fall(dragK(feather))).toBeGreaterThan(fall(dragK(ball)) * 2);
  expect(fall(0)).toBeCloseTo(idealFall(5, 9.81, 0).time, 2);
});
it('oscillates around equilibrium with diminishing amplitude and settles', () => {
  const position = (t: number) => springMotion(0.2, 20, 0.0981, t).x;
  expect(position(0)).toBeLessThan(0.0981);
  expect(position(0.32)).toBeGreaterThan(position(0.95));
  expect(position(0.95)).toBeGreaterThan(0.0981);
  expect(position(4)).toBe(0.0981);
  expect(springMotion(0, 20, 0, 1).x).toBe(0);
});
it('burns fuel, reaches predicted delta v and coasts', () => {
  for (const ve of [2500, 3300, 4400])
    for (const fuel of [0, 250, 1000, 6000]) {
      const t = fuel / 50,
        a = burn(fuel, ve, t),
        b = burn(fuel, ve, t + 5);
      expect(a.speed).toBeCloseTo(deltaV(ve, fuel));
      expect(a.mass).toBe(1000);
      expect(b.distance - a.distance).toBeCloseTo(a.speed * 5);
      expect(b.acceleration).toBe(0);
    }
});
it('returns the approximate lunar month', () => {
  expect(circularPeriod(G * (EARTH.mass + 7.342e22), 384400000) / 86400).toBeCloseTo(27.3, 1);
});
