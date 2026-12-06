import { describe, expect, it } from 'vitest';
import * as P from '../src/physics';

const close = (a: number, b: number, rel = 1e-3) => expect(Math.abs(a - b)).toBeLessThanOrEqual(Math.abs(b) * rel + 1e-9);

describe('projectile', () => {
  it('matches the same-height formulas when h = 0', () => {
    const s = P.solveProjectile({ v0: 20, angleDeg: 45, h: 0, g: 9.81 });
    close(s.range, 40.775);
    close(s.flightTime, 2.8832);
    close(s.maxHeight, 10.194);
    close(s.range, P.sameHeightRange(20, 45, 9.81));
    close(s.impactSpeed, 20);
  });
  it('uses the impact-time root for a raised launch (not the same-height formula)', () => {
    const s = P.solveProjectile({ v0: 20, angleDeg: 45, h: 10, g: 9.81 });
    close(s.flightTime, 3.4706);
    close(s.range, 49.08);
    expect(s.range).toBeGreaterThan(P.sameHeightRange(20, 45, 9.81) + 5);
    // Energy conservation gives the impact speed independently: v² = v0² + 2gh.
    close(s.impactSpeed, Math.sqrt(400 + 2 * 9.81 * 10));
    close(s.position(s.flightTime).y, 0, 1e-9);
  });
  it('handles horizontal and near-vertical launches', () => {
    const flat = P.solveProjectile({ v0: 12, angleDeg: 0, h: 20, g: 9.81 });
    close(flat.flightTime, Math.sqrt(40 / 9.81));
    close(flat.range, 12 * Math.sqrt(40 / 9.81));
    close(flat.maxHeight, 20);
    const up = P.solveProjectile({ v0: 20, angleDeg: 89.9, h: 0, g: 9.81 });
    expect(up.range).toBeLessThan(0.2);
    close(up.maxHeight, 400 / 19.62, 1e-2);
  });
  it('complementary angles give equal range; lower g gives proportionally longer range', () => {
    close(P.solveProjectile({ v0: 25, angleDeg: 30, h: 0, g: 9.81 }).range, P.solveProjectile({ v0: 25, angleDeg: 60, h: 0, g: 9.81 }).range);
    close(P.solveProjectile({ v0: 25, angleDeg: 40, h: 0, g: 1.62 }).range / P.solveProjectile({ v0: 25, angleDeg: 40, h: 0, g: 9.81 }).range, 9.81 / 1.62);
  });
});

describe('friction and Newton II', () => {
  const base = { mass: 10, mus: 0.5, muk: 0.3, g: 9.81 };
  it('static friction matches the push below the limit', () => {
    const s = P.frictionState({ ...base, applied: 30, velocity: 0 });
    expect(s.regime).toBe('static');
    close(s.friction, 30);
    expect(s.acceleration).toBe(0);
    close(s.maxStatic, 49.05);
  });
  it('zero push at rest means zero friction', () => {
    expect(P.frictionState({ ...base, applied: 0, velocity: 0 }).friction).toBe(0);
  });
  it('kinetic friction once the limit is exceeded', () => {
    const s = P.frictionState({ ...base, applied: 60, velocity: 0 });
    expect(s.regime).toBe('kinetic');
    close(s.friction, 29.43);
    close(s.acceleration, 3.057);
  });
  it('a sliding block with no push decelerates and stops without reversing', () => {
    let st = { x: 0, velocity: 2 };
    for (let i = 0; i < 2000; i++) st = P.stepBlock({ ...base, applied: 0, ...st }, 0.001);
    expect(st.velocity).toBe(0);
    close(st.x, (2 * 2) / (2 * 0.3 * 9.81), 5e-3); // v²/(2μk g)
  });
  it('zero net force keeps velocity constant (frictionless)', () => {
    let st = { x: 0, velocity: 3 };
    for (let i = 0; i < 1000; i++) st = P.stepBlock({ mass: 5, mus: 0, muk: 0, g: 9.81, applied: 0, ...st }, 0.001);
    close(st.velocity, 3);
    close(st.x, 3);
  });
  it('a = F/m for small and large masses', () => {
    close(P.netAcceleration(20, 0.5), 40);
    close(P.netAcceleration(20, 2000), 0.01);
    expect(P.netAcceleration(0, 7)).toBe(0);
  });
});

describe('free fall', () => {
  it('ideal fall from rest and with an initial speed', () => {
    const a = P.idealFall(45, 10);
    close(a.time, 3);
    close(a.impactSpeed, 30);
    const b = P.idealFall(45, 10, 10); // 45 = 10t + 5t² → t = 2.162
    close(b.time, 2.1623);
    close(b.impactSpeed, Math.sqrt(100 + 900));
  });
  it('vacuum integration is mass-independent and matches the formulas', () => {
    const s = P.simulateFall(80, 9.81, 0);
    close(s.time, Math.sqrt(160 / 9.81));
    close(s.impactSpeed, Math.sqrt(2 * 9.81 * 80));
  });
  it('quadratic drag matches the analytic tanh solution', () => {
    const body = { mass: 0.057, cd: 0.55, area: 0.0034 };
    const g = 9.81;
    const vt = P.terminalVelocity(body, g);
    close(vt, Math.sqrt((2 * body.mass * g) / (P.RHO_AIR * body.cd * body.area)));
    const h = 60;
    const tExact = (vt / g) * Math.acosh(Math.exp((h * g) / (vt * vt)));
    const vExact = vt * Math.tanh((g * tExact) / vt);
    const s = P.simulateFall(h, g, P.dragK(body));
    close(s.time, tExact, 2e-3);
    close(s.impactSpeed, vExact, 2e-3);
    expect(s.impactSpeed).toBeLessThan(vt);
    expect(s.time).toBeGreaterThan(P.idealFall(h, g).time);
  });
});

describe('pendulum', () => {
  it('exact period reduces to 2π√(L/g) for small angles and grows for large ones', () => {
    close(P.exactPeriod(1, 9.81, 0.01), P.smallAnglePeriod(1, 9.81), 1e-4);
    close(P.exactPeriod(1, 9.81, Math.PI / 2) / P.smallAnglePeriod(1, 9.81), 1.18034, 1e-4);
  });
  it('RK4 integration reproduces the exact large-angle period and conserves energy', () => {
    const g = 9.81;
    const L = 1.5;
    const th0 = (80 * Math.PI) / 180;
    let s = { theta: th0, omega: 0 };
    const dt = 0.0005;
    const crossings: number[] = [];
    const e0 = P.pendulumEnergy(s, g, L);
    for (let i = 0; i < 40000; i++) {
      const n = P.stepPendulum(s, dt, g, L);
      if (s.theta < 0 && n.theta >= 0) crossings.push(i * dt + (-s.theta / (n.theta - s.theta)) * dt);
      s = n;
    }
    close(crossings[2] - crossings[1], P.exactPeriod(L, g, th0), 1e-3);
    const e = P.pendulumEnergy(s, g, L);
    close(e.kinetic + e.potential, e0.kinetic + e0.potential, 1e-5);
  });
  it('damping removes energy', () => {
    let s = { theta: 0.5, omega: 0 };
    for (let i = 0; i < 20000; i++) s = P.stepPendulum(s, 0.001, 9.81, 1, 0.3);
    const e = P.pendulumEnergy(s, 9.81, 1);
    expect(e.kinetic + e.potential).toBeLessThan(0.1 * 9.81 * (1 - Math.cos(0.5)));
  });
});

describe('circuits', () => {
  it('Ohm, power, series and parallel', () => {
    close(P.current(9, 450), 0.02);
    close(P.power(230, 10), 2300);
    close(P.seriesResistance(6, 3), 9);
    close(P.parallelResistance(4, 12), 3);
    expect(P.parallelResistance(4, 12)).toBeLessThan(4);
    close(P.current(12, 0.01), 1200); // very small resistance → very large current
  });
  it('lamp resistance rises with voltage, so its I–V curve bends', () => {
    const i6 = 6 / P.lampResistance(20, 6);
    const i12 = 12 / P.lampResistance(20, 12);
    expect(i12).toBeGreaterThan(i6);
    expect(i12 / i6).toBeLessThan(2); // less than proportional
  });
});

describe('energy on a ramp', () => {
  const p = { mass: 2, h0: 5, v0: 0, mu: 0.2, g: 9.81, angleDeg: 30 };
  it('frictionless: speed at the bottom is √(2gh), independent of mass', () => {
    close(P.speedAtBottom({ ...p, mu: 0 }), Math.sqrt(2 * 9.81 * 5));
    close(P.speedAtBottom({ ...p, mu: 0, mass: 50 }), Math.sqrt(2 * 9.81 * 5));
  });
  it('with friction: work–energy theorem', () => {
    close(P.speedAtBottom(p), 8.007, 1e-3);
  });
  it('integration keeps KE + PE + thermal equal to the initial energy, and stops at v²/(2μg)', () => {
    let st: P.RampState = { s: 0, v: p.v0, t: 0, onSlope: true, stopped: false };
    for (let i = 0; i < 20000 && !st.stopped; i++) {
      st = P.stepRamp(p, st, 0.005);
      const e = P.rampEnergies(p, st);
      close(e.kinetic + e.potential + e.thermal, e.initial, 1e-6);
    }
    expect(st.stopped).toBe(true);
    close(st.s - P.slopeLength(p), 8.007 ** 2 / (2 * 0.2 * 9.81), 2e-3);
  });
  it('without friction mechanical energy is conserved and the block never stops', () => {
    const q = { ...p, mu: 0, v0: 1.5 };
    let st: P.RampState = { s: 0, v: q.v0, t: 0, onSlope: true, stopped: false };
    for (let i = 0; i < 2000; i++) st = P.stepRamp(q, st, 0.005);
    const e = P.rampEnergies(q, st);
    close(e.mechanical, e.initial, 1e-9);
    expect(st.stopped).toBe(false);
  });
});

describe('collisions', () => {
  it('perfectly inelastic: bodies share a velocity, KE is lost', () => {
    const c = P.collide1D(2, 3, 1, 0, 0);
    close(c.v1, 2);
    close(c.v2, 2);
    close(c.momentumAfter, c.momentumBefore);
    expect(c.keLost).toBeGreaterThan(0);
  });
  it('elastic: equal masses swap velocities, KE conserved', () => {
    const c = P.collide1D(1.5, 4, 1.5, -1, 1);
    close(c.v1, -1);
    close(c.v2, 4);
    close(c.keAfter, c.keBefore);
  });
  it('momentum is conserved for any restitution; heavy body barely changes', () => {
    for (const e of [0, 0.3, 0.7, 1]) {
      const c = P.collide1D(3, 2, 5, -4, e);
      close(c.momentumAfter, c.momentumBefore, 1e-12);
      expect(c.keAfter).toBeLessThanOrEqual(c.keBefore + 1e-9);
    }
    const c = P.collide1D(1000, 1, 0.001, 0, 1);
    close(c.v1, 1, 1e-5);
    close(c.v2, 2, 1e-5);
  });
});

describe('circular motion', () => {
  it('a = v²/r, F = mv²/r, T = 2πr/v', () => {
    const c = P.circularMotion(0.8, 4, 0.5);
    close(c.acceleration, 20);
    close(c.force, 10);
    close(c.period, (2 * Math.PI * 0.8) / 4);
    close(c.frequency * c.period, 1);
  });
});

describe('refraction', () => {
  it("Snell's law, air to water", () => {
    const r = P.refract(1, 1.333, 30);
    close(r.refractedDeg!, 22.03, 1e-3);
    expect(r.criticalDeg).toBeNull();
    expect(r.totalInternalReflection).toBe(false);
  });
  it('critical angle and total internal reflection, water to air', () => {
    close(P.refract(1.333, 1, 10).criticalDeg!, 48.61, 1e-3);
    const below = P.refract(1.333, 1, 48);
    expect(below.totalInternalReflection).toBe(false);
    expect(below.refractedDeg!).toBeGreaterThan(80);
    const above = P.refract(1.333, 1, 49);
    expect(above.totalInternalReflection).toBe(true);
    expect(above.refractedDeg).toBeNull();
    expect(above.reflectance).toBe(1);
  });
  it('normal incidence: no bending, Fresnel reflectance ((n1−n2)/(n1+n2))²', () => {
    const r = P.refract(1, 1.5, 0);
    close(r.refractedDeg!, 0, 1e-9);
    close(r.reflectance, 0.04);
  });
});

describe('wave superposition', () => {
  it('constructive, destructive and quadrature', () => {
    close(P.superpose(2, 3, 0).amplitude, 5);
    close(P.superpose(2, 3, Math.PI).amplitude, 1);
    close(P.superpose(2, 2, Math.PI).amplitude, 0, 1e-9);
    close(P.superpose(3, 4, Math.PI / 2).amplitude, 5);
  });
  it('the closed form equals the point-by-point sum', () => {
    const phi = 1.1;
    const r = P.superpose(1.5, 2.5, phi);
    for (const x of [0, 0.3, 1.7, 2.2]) {
      const sum = P.waveDisplacement(1.5, 2, 0.5, x, 0.4) + P.waveDisplacement(2.5, 2, 0.5, x, 0.4, phi);
      close(sum, P.waveDisplacement(r.amplitude, 2, 0.5, x, 0.4, r.phase), 1e-9);
    }
    close(P.waveSpeed(0.5, 4), 2);
  });
});

describe('orbits', () => {
  const mu = P.G * P.EARTH.mass;
  const r0 = P.EARTH.radius + 400e3;
  it('low Earth orbit speed and period', () => {
    close(P.circularSpeed(mu, r0), 7672, 2e-3);
    close(P.circularPeriod(mu, r0) / 60, 92.4, 3e-3);
    close(P.escapeSpeed(mu, r0), Math.SQRT2 * P.circularSpeed(mu, r0));
  });
  it('classifies circular, elliptical, parabolic and hyperbolic launches', () => {
    const vc = P.circularSpeed(mu, r0);
    const at = (k: number) => P.orbitElements(mu, { x: r0, y: 0, vx: 0, vy: k * vc });
    expect(at(1).kind).toBe('circular');
    const ell = at(1.2);
    expect(ell.kind).toBe('elliptical');
    close(ell.eccentricity, 0.44);
    close(ell.semiMajorAxis, r0 / 0.56);
    close(ell.periapsis, r0);
    expect(at(0.8).kind).toBe('elliptical');
    close(at(0.8).apoapsis, r0); // slower than circular: launch point is the apoapsis
    expect(at(Math.SQRT2).kind).toBe('parabolic');
    const hyp = at(1.5);
    expect(hyp.kind).toBe('hyperbolic');
    close(hyp.eccentricity, 1.25);
    expect(hyp.period).toBe(Infinity);
  });
  it('integration closes a circular orbit and conserves energy on an ellipse', () => {
    const vc = P.circularSpeed(mu, r0);
    const T = P.circularPeriod(mu, r0);
    let s: P.OrbitState = { x: r0, y: 0, vx: 0, vy: vc, t: 0 };
    const n = 20000;
    for (let i = 0; i < n; i++) s = P.stepOrbit(mu, s, T / n);
    close(s.x, r0, 1e-4);
    expect(Math.abs(s.y)).toBeLessThan(r0 * 1e-3);
    let e: P.OrbitState = { x: r0, y: 0, vx: 0, vy: 1.25 * vc, t: 0 };
    const el0 = P.orbitElements(mu, e);
    for (let i = 0; i < n; i++) e = P.stepOrbit(mu, e, el0.period / n);
    close(P.orbitElements(mu, e).energy, el0.energy, 1e-5);
    close(e.x, r0, 2e-3); // back at the start after one period (Kepler's third law)
  });
});

// ───────────────────────── v3: engineering models ─────────────────────────

describe('rockets', () => {
  it('thrust, lift-off and the rocket equation', () => {
    expect(P.thrust(250, 3000)).toBe(750_000);
    // The lesson's worked example: 336 000 N on 25 000 kg lifts off at 3.6 m/s² (g = 9.8 in the lesson).
    close(P.liftoffAcceleration(336_000, 25_000, 9.8), 3.64);
    expect(P.liftoffAcceleration(200_000, 25_000)).toBeLessThan(0); // stays on the pad
    close(P.deltaV(3000, 10, 1), 3000 * Math.log(10));
    // Two stages of mass ratio 5 beat one of mass ratio 10 (the lesson's point about staging).
    expect(2 * P.deltaV(3000, 5, 1)).toBeGreaterThan(9400);
    expect(P.deltaV(3000, 10, 1)).toBeLessThan(9400);
    expect(P.deltaV(3000, 1, 2)).toBe(0); // impossible mass ratio
    close(P.specificImpulse(3100), 316.1);
  });
  it('escape speed from Earth is about 11.2 km/s and √2 times circular orbit speed', () => {
    const GM = 3.986e14;
    const r = 6.371e6;
    const vEsc = Math.sqrt((2 * GM) / r);
    close(vEsc, 11_186, 2e-3);
    close(vEsc / Math.sqrt(GM / r), Math.SQRT2, 1e-9);
  });
});

describe('spacecraft', () => {
  it('sunlight follows the inverse-square law; signals travel at c', () => {
    expect(P.solarIntensity(1)).toBe(P.SOLAR_CONSTANT);
    close(P.solarIntensity(2), P.SOLAR_CONSTANT / 4);
    close(P.solarPower(1.52, 8, 0.28), 1319, 2e-3); // Mars example in the lesson
    close(P.signalDelay(P.AU), 499, 1e-3); // about 8 minutes 19 s
  });
});

describe('fluids and flight', () => {
  it('continuity and Bernoulli', () => {
    expect(P.continuitySpeed(0.02, 2, 0.01)).toBe(4);
    expect(P.dynamicPressure(1.2, 63.25)).toBeCloseTo(2400, 0);
    expect(P.bernoulliDrop(1000, 2, 6)).toBe(16_000);
  });
  it('the wing model rises to a stall and then loses lift while drag jumps', () => {
    const cl = (a: number) => P.liftCoefficient(a);
    expect(cl(5)).toBeGreaterThan(cl(0));
    expect(cl(P.STALL_ANGLE)).toBeGreaterThan(cl(P.STALL_ANGLE + 3));
    expect(P.dragCoefficient(P.STALL_ANGLE + 3)).toBeGreaterThan(P.dragCoefficient(P.STALL_ANGLE));
    for (let a = -10; a <= 25; a++) expect(P.dragCoefficient(a)).toBeGreaterThan(0);
  });
  it('stall speed and stability', () => {
    close(P.stallSpeed(10_000, 1.2, 16, 1.6), 25.5, 2e-3); // lesson example: about 92 km/h
    expect(P.aeroForce(1.2, 30, 2.2, 0.3)).toBeCloseTo(356.4, 6);
    expect(P.staticMargin(0.4, 0.3, 1)).toBeGreaterThan(0);
    expect(P.staticMargin(0.3, 0.4, 1)).toBeLessThan(0);
  });
});

describe('optics, waves and fields', () => {
  it('thin lens / mirror equation', () => {
    const img = P.thinLens(10, 30)!;
    close(img.v, 15);
    close(img.m, 0.5);
    expect(img.virtual).toBe(false);
    const magnifier = P.thinLens(10, 5)!;
    expect(magnifier.virtual).toBe(true); // object inside f: virtual, upright, magnified
    expect(Math.abs(magnifier.m)).toBeGreaterThan(1);
    expect(P.thinLens(10, 10)).toBeNull(); // image at infinity
  });
  it('standing waves on a string', () => {
    close(P.harmonicFrequency(1, 143, 0.65), 110);
    close(P.harmonicFrequency(3, 143, 0.65), 330);
    expect(P.harmonicWavelength(2, 0.65)).toBeCloseTo(0.65, 12);
  });
  it('capacitors store ½CV² and lose 63% of their charge in one time constant', () => {
    expect(P.capacitorCharge(470e-6, 12)).toBeCloseTo(5.64e-3, 9);
    expect(P.capacitorEnergy(470e-6, 12)).toBeCloseTo(0.03384, 9);
    close(P.dischargeFraction(4.7, 10_000, 470e-6), Math.exp(-1));
  });
});

describe('heat engines and relativity', () => {
  it('Carnot efficiency', () => {
    expect(P.carnotEfficiency(300, 800)).toBeCloseTo(0.625, 12);
    expect(P.carnotEfficiency(300, 300)).toBe(0);
    expect(P.carnotEfficiency(0, 500)).toBe(0); // guarded: temperatures must be positive kelvin
  });
  it('Lorentz factor', () => {
    expect(P.lorentzFactor(0)).toBe(1);
    close(P.lorentzFactor(0.8), 5 / 3);
    close(P.lorentzFactor(0.6), 1.25);
  });
});
