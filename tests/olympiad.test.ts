import { describe, expect, it } from 'vitest';
import { CELL_DATA, LENS_DATA, OLYMPIAD, PENDULUM_DATA, getOlyProblem, partPoints } from '../src/data/olympiad';
import { ALL_LESSONS } from '../src/data/curriculum';

const ans = (pid: string, part: string) => getOlyProblem(pid)!.parts.find((p) => p.id === part)!.answer!;
/** The stated answer agrees with an independent calculation within its tolerance. */
const agrees = (pid: string, part: string, computed: number) => {
  const a = ans(pid, part);
  expect(Math.abs(computed - a.value), `${pid} (${part}): computed ${computed}, stated ${a.value}`).toBeLessThanOrEqual(Math.abs(a.value) * a.tolerance + 1e-9);
};
const g = 9.81;
const rad = (d: number) => (d * Math.PI) / 180;

function linfit(x: number[], y: number[]) {
  const n = x.length;
  const mx = x.reduce((a, b) => a + b) / n;
  const my = y.reduce((a, b) => a + b) / n;
  const sxx = x.reduce((a, b) => a + (b - mx) ** 2, 0);
  const m = x.reduce((a, b, i) => a + (b - mx) * (y[i] - my), 0) / sxx;
  const c = my - m * mx;
  const res = x.map((v, i) => y[i] - (m * v + c));
  const s = Math.sqrt(res.reduce((a, r) => a + r * r, 0) / (n - 2));
  return { m, c, sm: s / Math.sqrt(sxx), sc: s * Math.sqrt(1 / n + (mx * mx) / sxx), res };
}

describe('Olympiad problems', () => {
  it('are complete: statement, variables, hints, worked solution and a marking scheme for every part', () => {
    expect(OLYMPIAD.length).toBeGreaterThanOrEqual(15);
    for (const p of OLYMPIAD) {
      expect(p.statement.length, p.id).toBeGreaterThan(40);
      expect(p.variables.length, p.id).toBeGreaterThan(0);
      for (const part of p.parts) {
        expect(part.hints.length, `${p.id}${part.id} hints`).toBeGreaterThan(0);
        expect(part.solution.length, `${p.id}${part.id} solution`).toBeGreaterThan(0);
        expect(partPoints(part), `${p.id}${part.id} marks`).toBeGreaterThan(0);
        if (part.choice) expect(part.choice.answer).toBeLessThan(part.choice.options.length);
      }
    }
  });

  it('cover every topic at every stage, and list real lessons as prerequisites', () => {
    const lessonIds = new Set(ALL_LESSONS.map((r) => r.lesson.id));
    for (const topic of ['mechanics', 'em', 'thermo', 'waves', 'modern'])
      for (const stage of [1, 2, 3]) expect(OLYMPIAD.some((p) => p.topic === topic && p.stage === stage), `${topic} stage ${stage}`).toBe(true);
    expect(OLYMPIAD.some((p) => p.kind === 'experimental')).toBe(true);
    for (const p of OLYMPIAD) for (const l of p.prerequisites) expect(lessonIds.has(l), `${p.id} → ${l}`).toBe(true);
  });

  it('mechanics answers are right', () => {
    const a = g * (Math.sin(rad(30)) - 0.2 * Math.cos(rad(30)));
    agrees('oly-incline', 'a', a);
    agrees('oly-incline', 'b', 0.5 * a * 4);
    agrees('oly-incline', 'c', Math.tan(rad(30)));
    const at = ((3 - 2) * g) / (3 + 2 + 1);
    agrees('oly-atwood', 'a', at);
    agrees('oly-atwood', 'b', 3 * (g - at));
    agrees('oly-atwood', 'c', g / 5);
    const th = Math.acos(g / (100 * 0.2));
    agrees('oly-hoop', 'b', (th * 180) / Math.PI);
    agrees('oly-hoop', 'c', Math.sqrt(g / 0.2));
    agrees('oly-hoop', 'd', 10 * Math.sin(th));
  });

  it('electromagnetism answers are right', () => {
    agrees('oly-null-point', 'a', 0.3 / 3);
    agrees('oly-null-point', 'b', (8.99e9 * 2e-6 * 8e-6) / 0.09);
    agrees('oly-rc', 'a', 20e3 * 100e-6 * Math.log(3));
    agrees('oly-rc', 'b', 0.5 * 100e-6 * 81 * 1000);
    const tau = (0.05 * 0.2) / (0.5 ** 2 * 0.4 ** 2);
    agrees('oly-rails', 'a', tau);
    agrees('oly-rails', 'b', 2 * tau);
    agrees('oly-rails', 'c', (0.5 * 0.4 * 2 * tau) / 0.2);
  });

  it('thermodynamics answers are right', () => {
    const tf = (0.2 * 80 + 0.3 * 20) / 0.5;
    agrees('oly-mixing', 'a', tf);
    agrees('oly-mixing', 'b', 0.2 * 4180 * Math.log((tf + 273.15) / 353.15) + 0.3 * 4180 * Math.log((tf + 273.15) / 293.15));
    agrees('oly-compression', 'a', 8.314 * 300 * Math.log(2));
    const t2 = 300 * 2 ** 0.4;
    agrees('oly-compression', 'b', t2);
    agrees('oly-compression', 'c', 2.5 * 8.314 * (t2 - 300));
    agrees('oly-finite-engine', 'a', Math.sqrt(400 * 100));
    agrees('oly-finite-engine', 'b', 1000 * (500 - 2 * 200));
    agrees('oly-finite-engine', 'c', 250);
  });

  it('waves, optics and modern physics answers are right', () => {
    agrees('oly-lens', 'a', 1 / (1 / 10 - 1 / 30));
    agrees('oly-lens', 'b', -15 / 30);
    agrees('oly-glass-slit', 'a', (5 * 600e-9) / 0.5 / 1e-6);
    agrees('oly-soap-film', 'b', (2 * 1.33 * 300) / 1.5);
    agrees('oly-photoelectric', 'a', 1240 / 250 - 4.5);
    agrees('oly-photoelectric', 'b', 1240 / 4.5);
    agrees('oly-balmer', 'a', 1240 / (13.6 * (1 / 4 - 1 / 9)));
    agrees('oly-balmer', 'b', 1240 / (13.6 / 4));
    const gamma = 1 / Math.sqrt(1 - 0.995 ** 2);
    agrees('oly-muons', 'a', gamma);
    const d = (0.995 * 3e8 * gamma * 2.2e-6) / 1000;
    agrees('oly-muons', 'b', d);
    agrees('oly-muons', 'c', Math.exp(-15 / d));
    // Same exponent in the muon's frame.
    expect(((15e3 / gamma) / (0.995 * 3e8)) / 2.2e-6).toBeCloseTo(15 / d, 6);
  });

  it('the pendulum data are consistent with the worked solution (fits recomputed from the table)', () => {
    const L = PENDULUM_DATA.map((r) => r[0]);
    const T = PENDULUM_DATA.map((r) => (r[1] + r[2] + r[3]) / 30);
    const sq = linfit(L, T.map((x) => x * x));
    const gSq = (4 * Math.PI ** 2) / sq.m;
    agrees('oly-pendulum-lab', 'b', gSq);
    agrees('oly-pendulum-lab', 'c', (gSq * sq.sm) / sq.m);
    // A positive intercept, several standard errors from zero, and an arch in the residuals.
    expect(sq.c / sq.sc).toBeGreaterThan(3);
    expect(sq.res[0] < 0 && sq.res[5] < 0 && sq.res[2] > 0).toBe(true);
    const lin = linfit(L.map(Math.sqrt), T);
    agrees('oly-pendulum-lab', 'd', lin.c);
    const gLin = (2 * Math.PI / lin.m) ** 2;
    agrees('oly-pendulum-lab', 'e', gLin);
    // The corrected g agrees with 9.81 within its uncertainty; the uncorrected one does not.
    const dgLin = 2 * gLin * (lin.sm / lin.m);
    expect(Math.abs(gLin - 9.81)).toBeLessThan(2 * dgLin);
    expect(Math.abs(gSq - 9.81)).toBeGreaterThan(3 * ((gSq * sq.sm) / sq.m));
    // Residuals of the offset model are smaller than those of the T² model (in period units).
    const rmsLin = Math.sqrt(lin.res.reduce((a, r) => a + r * r, 0) / 6);
    const rmsSq = Math.sqrt(sq.res.reduce((a, r, i) => a + (r / (2 * T[i])) ** 2, 0) / 6);
    expect(rmsLin).toBeLessThan(rmsSq);
  });

  it('v6 investigations: answers are recomputed from their data tables', () => {
    const cell = linfit(CELL_DATA.map((r) => r[0]), CELL_DATA.map((r) => r[1]));
    agrees('oly-cell-lab', 'b', cell.c);
    agrees('oly-cell-lab', 'c', -cell.m);
    agrees('oly-cell-lab', 'd', cell.sm);
    const lens = linfit(LENS_DATA.map((r) => 1 / r[0]), LENS_DATA.map((r) => 1 / r[1]));
    const f = 1 / ((lens.c + -lens.c / lens.m) / 2);
    agrees('oly-lens-lab', 'b', f);
    agrees('oly-lens-lab', 'c', lens.m);
    expect(Math.abs(lens.m + 1)).toBeLessThan(2 * lens.sm);
  });
  it('the experimental pendulum scores g, the timing error and the improvement separately', () => {
    const p = getOlyProblem('oly-pendulum-lab')!;
    expect(p.parts.map((x) => x.id)).toEqual(['a', 'b', 'c', 'd', 'e', 'f', 'g']);
    const [e, f, gp] = ['e', 'f', 'g'].map((id) => p.parts.find((x) => x.id === id)!);
    expect(e.answer?.value).toBe(9.84);
    expect(!f.answer && !f.choice && !gp.answer && !gp.choice).toBe(true);
    expect(partPoints(f)).toBeGreaterThan(0);
    expect(partPoints(gp)).toBeGreaterThan(0);
  });

  it('is fully translated into Uzbek (titles, statements, hints, solutions, schemes, choices)', async () => {
    const { UZ } = await import('../src/i18n/uz');
    const { OLY_STAGES, OLY_TOPICS } = await import('../src/data/olympiad');
    const s = new Set<string>();
    for (const x of OLY_STAGES) (s.add(x.label), s.add(x.note));
    for (const x of OLY_TOPICS) s.add(x.label);
    for (const p of OLYMPIAD) {
      s.add(p.title);
      s.add(p.statement);
      for (const v of p.variables) s.add(v.meaning);
      if (p.data) s.add(p.data.caption);
      for (const part of p.parts) {
        s.add(part.prompt);
        part.hints.forEach((h) => s.add(h));
        part.solution.forEach((h) => s.add(h));
        part.marks.forEach((m) => s.add(m.criterion));
        part.choice?.options.forEach((o) => s.add(o));
      }
    }
    const missing = [...s].filter((x) => !UZ[x]);
    expect(missing, missing.slice(0, 5).join('\n')).toEqual([]);
  });
});
