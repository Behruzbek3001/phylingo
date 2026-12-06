import type { Question } from '../types';
import type { Column, ExperimentDef, LabCategory } from './types';
import { V4_EXPERIMENTS } from './experiments-v4';
import { V4B_EXPERIMENTS } from './experiments-v4b';
import { V4C_EXPERIMENTS } from './experiments-v4c';
import { V7_EXPERIMENTS } from './experiments-v7';
import { compact, qCompute, qExtreme, qFactor, sig } from './analysis';
import { T } from '../i18n/lang';

const col = (key: string, label: string, unit: string, digits = 2, format?: Column['format']): Column => ({ key, label, unit, digits, format });
const mcq = (id: string, prompt: string, options: string[], explanation: string, hint: string): Question => ({ id, type: 'mcq', prompt, options, answer: 0, explanation, hint });
const tf = (id: string, prompt: string, answer: boolean, explanation: string, hint: string): Question => ({ id, type: 'truefalse', prompt, answer, explanation, hint });

const BASE_EXPERIMENTS: ExperimentDef[] = [
  // ───────────────────────── Motion ─────────────────────────
  {
    id: 'projectile',
    title: 'Projectile Motion',
    tagline: 'Find the launch angle that sends a ball furthest.',
    category: 'Motion',
    difficulty: 2,
    minutes: 12,
    color: '#2563eb',
    icon: 'Rocket',
    objective: 'Investigate how the launch angle affects the range of a projectile fired at a fixed speed.',
    intro: [
      'Ignoring air resistance, a projectile’s horizontal and vertical motions are independent. Horizontally no force acts, so vₓ = v₀ cos θ stays constant.',
      'Vertically, gravity gives a constant downward acceleration g. Combining the two gives a parabolic path. The time in the air is set entirely by the vertical motion.',
    ],
    formulas: [
      { expr: 'x = v₀ cos θ · t', meaning: 'horizontal position (constant velocity)' },
      { expr: 'y = h + v₀ sin θ · t − ½ g t²', meaning: 'vertical position (constant acceleration)' },
      { expr: 'vₓ = v₀ cos θ,   vᵧ = v₀ sin θ − g t', meaning: 'velocity components' },
      { expr: 'R = v₀² sin 2θ / g', meaning: 'range — ONLY when launch and landing heights are equal' },
    ],
    assumptions: ['No air resistance.', 'g is uniform (flat ground, modest heights).', 'For a raised launch the simulator solves y(t) = 0 for the landing time instead of using the same-height range formula.'],
    instructions: { change: 'Keep speed, height (0 m) and gravity fixed. Change only the launch angle.', observe: 'The shape of the path, the two velocity arrows and the landing point.', record: 'Launch, let the ball land, then record the trial. Use at least three different angles.', compare: 'The ranges for small, medium and large angles — and for pairs such as 30° and 60°.', conclude: 'Which angle gives the greatest range from ground level, and why.' },
    hypothesis: { prompt: 'A ball is launched from ground level at a fixed speed. Which launch angle do you predict gives the greatest range?', options: ['45°', '30°', '60°', '85°'], answer: 0, explanation: 'At 45° the product of horizontal speed and time in the air is greatest. Lower angles are fast but land too soon; higher angles stay up but barely move forward.' },
    columns: [col('angle', 'Angle', '°', 0), col('v0', 'Speed', 'm/s', 0), col('h', 'Launch height', 'm', 0), col('g', 'g', 'm/s²'), col('flightTime', 'Flight time', 's'), col('maxHeight', 'Max height', 'm', 1), col('range', 'Range', 'm', 1)],
    vary: { key: 'angle', label: 'launch angle' },
    measure: { key: 'range', label: 'range' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('projectile');
      const t0 = tr[0].values;
      return compact([
        qExtreme('lab-projectile-a1', tr, c('range'), 'largest', T`From ground level the range is greatest for the angle closest to 45°. If you launched from a height, the best angle is a little below 45°.`),
        qCompute(
          'lab-projectile-a2',
          T`Use trial 1: speed ${sig(t0.v0)} m/s at ${sig(t0.angle)}°. Calculate the horizontal velocity component vₓ.`,
          t0.vx,
          'm/s',
          [T`vₓ = v₀ cos θ`, T`vₓ = ${sig(t0.v0)} × cos ${sig(t0.angle)}°`, T`vₓ = ${sig(t0.vx)} m/s`],
          T`The horizontal component stays constant for the whole flight because no horizontal force acts.`,
        ),
        qCompute(
          'lab-projectile-a3',
          T`Still trial 1: the flight lasted ${sig(t0.flightTime, 4)} s at vₓ = ${sig(t0.vx, 4)} m/s. What range does x = vₓ · t give?`,
          t0.range,
          'm',
          ['x = vₓ · t', T`x = ${sig(t0.vx, 4)} × ${sig(t0.flightTime, 4)}`, T`x = ${sig(t0.range)} m`],
          T`Range is simply the constant horizontal velocity multiplied by the time of flight — it matches the range you measured.`,
        ),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['From ground level the range is greatest near 45°, and angles equally far above and below 45° give similar ranges', 'The steeper the launch, the further the ball always goes', 'The range does not depend on the launch angle', 'The flattest launch always goes furthest'], answer: 0, explanation: 'Range = vₓ × flight time. Low angles have a large vₓ but little time; high angles the reverse. The best compromise is 45° (for equal launch and landing heights).' },
    assessment: [
      mcq('lab-projectile-s1', 'The same launch is repeated on the Moon, where g is about one sixth of Earth’s. The range is…', ['About six times longer', 'The same', 'About six times shorter', 'About 36 times longer'], 'With equal launch and landing heights R = v₀² sin 2θ / g, so R is inversely proportional to g.', 'Where does g appear in the range formula?'),
      tf('lab-projectile-s2', 'At the top of its path, a projectile launched at 45° has zero velocity.', false, 'Only the vertical component is zero at the top. The horizontal component v₀ cos θ is unchanged throughout.', 'Look at the vₓ arrow at the top of the path.'),
    ],
    relatedLessons: ['f-vectors', 'm-acceleration'],
    tryThis: ['Launch at 30° and at 60° with the same speed and compare the ranges.', 'Switch on “Compare with the Moon”.', 'Raise the launch height to 20 m: is 45° still the best angle?'],
    uses: 'Sports coaches and engineers use projectile motion to plan everything from a basketball shot to the arc of water from a fire hose.',
  },
  {
    id: 'free-fall',
    title: 'Free Fall',
    tagline: 'Drop objects with and without air resistance.',
    category: 'Motion',
    difficulty: 2,
    minutes: 10,
    color: '#7c3aed',
    icon: 'TrendingUp',
    objective: 'Find how the time to fall depends on the drop height, and how air resistance changes the result.',
    intro: [
      'In a vacuum every object falls with the same acceleration g, whatever its mass: gravity’s pull is proportional to mass, and so is inertia, so the mass cancels.',
      'Air resistance grows with speed (F_d = ½ρC_dAv²). Eventually it balances the weight and the object stops accelerating — it has reached terminal velocity.',
    ],
    formulas: [
      { expr: 'v = u + g t', meaning: 'speed after time t (no air)' },
      { expr: 's = u t + ½ g t²', meaning: 'distance fallen (no air)' },
      { expr: 'v_impact = √(u² + 2 g h)', meaning: 'impact speed without air' },
      { expr: 'F_d = ½ ρ C_d A v²', meaning: 'quadratic air drag' },
      { expr: 'v_t = √(2 m g / ρ C_d A)', meaning: 'terminal velocity' },
    ],
    assumptions: ['Vacuum column: no forces except gravity.', 'Air column: quadratic drag with sea-level air density 1.225 kg/m³, integrated numerically (RK4).', 'Air resistance is only modelled on Earth.'],
    instructions: { change: 'Change the drop height. Keep the object, gravity and initial speed (0) the same.', observe: 'Both objects, and the speed–time graph: straight line in a vacuum, levelling off in air.', record: 'Drop, wait for both to land, then record. Use at least three heights.', compare: 'How the vacuum fall time grows as the height grows.', conclude: 'The relationship between fall time and height.' },
    hypothesis: { prompt: 'In a vacuum, an object is dropped from four times the height. How does the fall time change?', options: ['It doubles', 'It becomes four times longer', 'It stays the same', 'It becomes 16 times longer'], answer: 0, explanation: 'h = ½gt², so t = √(2h/g). Time is proportional to the square root of the height: √4 = 2.' },
    columns: [col('height', 'Height', 'm', 0), col('g', 'g', 'm/s²'), col('tVac', 'Time (vacuum)', 's'), col('vVac', 'Impact (vacuum)', 'm/s', 1), col('tAir', 'Time (air)', 's'), col('vAir', 'Impact (air)', 'm/s', 1)],
    vary: { key: 'height', label: 'drop height' },
    measure: { key: 'tVac', label: 'fall time in a vacuum' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('free-fall');
      const t0 = tr[0].values;
      return compact([
        qFactor('lab-free-fall-a1', tr, c('height'), c('tVac'), T`Fall time is proportional to the square root of the height (t = √(2h/g)), so the time factor is the square root of the height factor.`),
        qCompute('lab-free-fall-a2', T`Use trial 1 (vacuum): the object fell for ${sig(t0.tVac, 4)} s with g = ${sig(t0.g)} m/s². What does v = g·t give for the impact speed?`, t0.g * t0.tVac, 'm/s', [T`v = g · t (dropped from rest)`, T`v = ${sig(t0.g)} × ${sig(t0.tVac, 4)}`, T`v = ${sig(t0.g * t0.tVac)} m/s`], T`This matches the impact speed in your table — the two constant-acceleration equations agree.`),
        mcq('lab-free-fall-a3', T`Compare the “vacuum” and “air” columns in your table. What does air resistance do?`, [T`Longer fall time and lower impact speed`, T`Shorter fall time and higher impact speed`, T`Nothing measurable in any trial`, T`Longer fall time but higher impact speed`], T`Drag opposes the motion, so the acceleration is less than g: the object takes longer and arrives slower. The effect is tiny for a dense steel ball and large for a paper ball.`, T`Compare the two time columns, then the two speed columns.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['In a vacuum, fall time depends on height and g — not on the object — and grows with the square root of the height', 'Heavier objects always fall faster, even in a vacuum', 'Fall time is directly proportional to the height', 'Air resistance makes objects fall faster'], answer: 0, explanation: 't = √(2h/g) contains no mass. Mass only matters once air resistance acts, because drag does not scale with mass.' },
    assessment: [
      tf('lab-free-fall-s1', 'In a vacuum, a 4 kg steel ball and a 5 g paper ball dropped together land at the same time.', true, 'Weight is proportional to mass, and so is inertia. a = W/m = mg/m = g for every object.', 'What is left when you divide the weight by the mass?'),
      mcq('lab-free-fall-s2', 'A skydiver reaches terminal velocity. What is true at that moment?', ['Drag equals weight, so the acceleration is zero', 'Gravity has stopped acting', 'Drag is greater than weight', 'The speed keeps increasing steadily'], 'Zero resultant force means zero acceleration: the speed stays constant (Newton’s first law).', 'What is the resultant force at a constant velocity?'),
    ],
    relatedLessons: ['m-acceleration', 'm-energy', 'a-gravitation'],
    tryThis: ['Drop the paper ball from 50 m and watch it reach terminal velocity.', 'Compare impact speeds on the Moon and Jupiter.', 'Give the objects an initial downward speed.'],
    uses: 'Skydivers, parachute designers and engineers who test dropped packages all rely on free fall and terminal velocity.',
  },
  // ───────────────────────── Forces ─────────────────────────
  {
    id: 'newton',
    title: "Newton's Second Law",
    tagline: 'Push a cart and measure how mass changes its acceleration.',
    category: 'Forces',
    difficulty: 1,
    minutes: 10,
    color: '#0f766e',
    icon: 'Zap',
    objective: 'Investigate how the acceleration of a cart depends on its mass when the applied force stays the same.',
    intro: [
      'A resultant force makes a mass accelerate: a = F_net / m. The resultant is the vector sum of all the forces — on a frictionless track it is just the applied push; with friction it is the push minus friction.',
      'Remove the force and the cart does not stop: with zero resultant force its velocity stays constant (Newton’s first law).',
    ],
    formulas: [
      { expr: 'F_net = m · a', meaning: 'Newton’s second law (F_net is the resultant force)' },
      { expr: 'v = u + a t', meaning: 'velocity after time t at constant acceleration' },
      { expr: 's = u t + ½ a t²', meaning: 'distance travelled' },
    ],
    assumptions: ['Motion along a straight, level track.', 'With friction switched on: dry friction, with static friction 25% larger than kinetic.', 'No air resistance.'],
    instructions: { change: 'Keep the force fixed (for example 20 N) and friction off. Change only the mass.', observe: 'The slope of the velocity–time graph: steeper means greater acceleration.', record: 'Run the cart for at least 1 s, then record. Use at least three masses.', compare: 'The acceleration for small and large masses.', conclude: 'How acceleration depends on mass at constant force.' },
    hypothesis: { prompt: 'The applied force stays the same but the mass of the cart is doubled. What do you predict happens to the acceleration?', options: ['It halves', 'It doubles', 'It stays the same', 'It falls to a quarter'], answer: 0, explanation: 'a = F / m. With F constant, acceleration is inversely proportional to mass.' },
    columns: [col('force', 'Applied force', 'N', 0), col('mass', 'Mass', 'kg', 0), col('friction', 'Friction', 'N', 1), col('net', 'Resultant', 'N', 1), col('acceleration', 'Acceleration', 'm/s²'), col('time', 'Time', 's', 1), col('velocity', 'Velocity', 'm/s')],
    vary: { key: 'mass', label: 'mass' },
    measure: { key: 'acceleration', label: 'acceleration' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('newton');
      const t0 = tr[0].values;
      return compact([
        qFactor('lab-newton-a1', tr, c('mass'), c('acceleration'), T`At constant resultant force, acceleration is inversely proportional to mass: multiply the mass by k and the acceleration is divided by k.`),
        qCompute('lab-newton-a2', T`Use trial 1: resultant force ${sig(t0.net)} N on a ${sig(t0.mass)} kg cart. What acceleration does Newton’s second law predict?`, t0.net / t0.mass, 'm/s²', [T`a = F_net / m`, T`a = ${sig(t0.net)} / ${sig(t0.mass)}`, T`a = ${sig(t0.net / t0.mass)} m/s²`], T`The prediction matches the acceleration measured in your table.`),
        qExtreme('lab-newton-a3', tr, c('acceleration'), 'largest', T`With the same force, the smallest mass has the largest acceleration.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['At constant resultant force, acceleration is inversely proportional to mass', 'Acceleration does not depend on mass', 'At constant force, acceleration is directly proportional to mass', 'A heavier cart needs no force to accelerate'], answer: 0, explanation: 'Your data fit a = F_net / m: the product m × a is the same in every trial and equals the resultant force.' },
    assessment: [
      mcq('lab-newton-s1', 'A cart is moving at 4 m/s on a frictionless track when the push is removed. What happens next?', ['It keeps moving at 4 m/s', 'It stops immediately', 'It slows down gradually and stops', 'It speeds up'], 'With zero resultant force there is zero acceleration, so the velocity stays exactly as it was.', 'What does a = F/m give when F = 0?'),
      mcq('lab-newton-s2', 'A 10 kg box is pushed with 50 N while 20 N of friction acts. Its acceleration is…', ['3 m/s²', '5 m/s²', '7 m/s²', '2 m/s²'], 'Use the resultant force: 50 − 20 = 30 N, so a = 30 / 10 = 3 m/s².', 'F in F = ma is the resultant, not the applied force.'),
    ],
    relatedLessons: ['m-newton', 'm-graphs'],
    tryThis: ['Remove the force mid-run and watch the velocity graph go flat.', 'Switch friction on: find the push needed just to keep a steady speed.', 'Double both force and mass. What happens to the acceleration?'],
    uses: 'Car makers use F = ma to match engines and brakes to a vehicle’s mass, and lift engineers use it to keep acceleration comfortable.',
  },
  {
    id: 'friction',
    title: 'Friction',
    tagline: 'Find the push needed to get a block sliding.',
    category: 'Forces',
    difficulty: 2,
    minutes: 10,
    color: '#b45309',
    icon: 'Flame',
    objective: 'Investigate how the maximum static friction on a block depends on its mass.',
    intro: [
      'Static friction is not a fixed force: it matches your push exactly, up to a maximum of μₛN. Below that limit the block stays at rest and the resultant force is zero.',
      'Push harder than μₛN and the block breaks free. Now kinetic friction μₖN acts — usually smaller than the static maximum — so the block suddenly accelerates.',
    ],
    formulas: [
      { expr: 'f_s ≤ μₛ N', meaning: 'static friction: whatever is needed, up to this limit' },
      { expr: 'f_k = μₖ N', meaning: 'kinetic friction while sliding' },
      { expr: 'N = m g', meaning: 'normal force on a level surface' },
      { expr: 'a = F_net / m', meaning: 'acceleration from the resultant force' },
    ],
    assumptions: ['Level surface, horizontal push.', 'Coulomb (dry) friction: independent of contact area and sliding speed.', 'Typical textbook coefficients; real surfaces vary.'],
    instructions: { change: 'Stay on one surface. Change the mass of the block.', observe: 'Raise the push slowly from zero and watch for the moment the block starts to slide.', record: 'Record a trial for each mass (the table stores the maximum static friction μₛN). Use at least three masses.', compare: 'The maximum static friction for light and heavy blocks.', conclude: 'How the friction limit depends on mass.' },
    hypothesis: { prompt: 'The mass of the block is doubled on the same surface. What do you predict happens to the push needed to start it sliding?', options: ['It doubles', 'It stays the same', 'It halves', 'It becomes four times larger'], answer: 0, explanation: 'The limit is μₛN = μₛmg. Doubling m doubles the normal force and so doubles the maximum static friction.' },
    columns: [col('mass', 'Mass', 'kg', 0), col('mus', 'μₛ', '', 2), col('muk', 'μₖ', '', 2), col('normal', 'Normal force', 'N', 1), col('maxStatic', 'Max static friction', 'N', 1), col('kinetic', 'Kinetic friction', 'N', 1), col('applied', 'Push', 'N', 0), col('acceleration', 'Acceleration', 'm/s²')],
    vary: { key: 'mass', label: 'mass' },
    measure: { key: 'maxStatic', label: 'maximum static friction' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('friction');
      const t0 = tr[0].values;
      return compact([
        qFactor('lab-friction-a1', tr, c('mass'), c('maxStatic'), T`Maximum static friction is proportional to the normal force, and N = mg, so it is proportional to the mass.`),
        qCompute('lab-friction-a2', T`Use trial 1: max static friction ${sig(t0.maxStatic, 4)} N with a normal force of ${sig(t0.normal, 4)} N. Calculate the coefficient of static friction.`, t0.maxStatic / t0.normal, T`(no unit)`, [T`μₛ = f_s,max / N`, T`μₛ = ${sig(t0.maxStatic, 4)} / ${sig(t0.normal, 4)}`, T`μₛ = ${sig(t0.maxStatic / t0.normal)}`], T`A coefficient of friction is a ratio of two forces, so it has no unit. It matches the μₛ of the surface you chose.`),
        mcq('lab-friction-a3', T`In every trial, how does kinetic friction compare with the maximum static friction?`, [T`Kinetic friction is smaller`, T`Kinetic friction is larger`, T`They are always equal`, T`Kinetic friction is zero`], T`μₖ < μₛ on these surfaces. That is why a stuck object lurches forward once it finally starts to move.`, T`Compare the two friction columns.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['Static friction matches the push up to a limit μₛN, and that limit is proportional to the mass', 'Friction is the same constant force whatever the push', 'Friction does not depend on the mass of the block', 'Static friction is always equal to μₛN, even with no push'], answer: 0, explanation: 'With no push there is no friction. Friction grows with the push until μₛN = μₛmg is reached, then drops to μₖN.' },
    assessment: [
      mcq('lab-friction-s1', 'A 10 kg block rests on a surface with μₛ = 0.5 (g = 9.8 m/s²). You push with 20 N. What is the friction force?', ['20 N', '49 N', '0 N', '29 N'], 'The limit is 0.5 × 98 = 49 N. A 20 N push is below it, so static friction is exactly 20 N and the block stays at rest.', 'Is the push above or below the maximum?'),
      tf('lab-friction-s2', 'Once a block is sliding, pushing it with a force equal to the kinetic friction keeps it at constant velocity.', true, 'Push = kinetic friction means zero resultant force, so the velocity does not change.', 'What is the resultant force?'),
    ],
    relatedLessons: ['m-friction', 'm-newton'],
    tryThis: ['On wood, find the exact push at which the block starts to slide.', 'Switch to ice: how small a push moves the block?', 'Use the Custom surface to make μₖ equal to μₛ.'],
    uses: 'Tyre designers, shoe makers and road engineers tune friction so that vehicles grip and people do not slip.',
  },
  // ───────────────────────── Energy and momentum ─────────────────────────
  {
    id: 'energy',
    title: 'Conservation of Energy',
    tagline: 'Follow energy as a block slides down a ramp.',
    category: 'Energy and Momentum',
    difficulty: 2,
    minutes: 12,
    color: '#ea580c',
    icon: 'BatteryCharging',
    isNew: true,
    objective: 'Investigate how the speed at the bottom of a frictionless ramp depends on the starting height.',
    intro: [
      'A block at the top of a ramp has gravitational potential energy mgh. As it slides down, that energy becomes kinetic energy ½mv². With no friction, the total mechanical energy KE + PE never changes.',
      'Friction does negative work on the block and turns mechanical energy into heat. Mechanical energy is then NOT conserved — but total energy, including the heat, still is.',
    ],
    formulas: [
      { expr: 'KE = ½ m v²', meaning: 'kinetic energy' },
      { expr: 'PE = m g h', meaning: 'gravitational potential energy' },
      { expr: 'v = √(v₀² + 2 g h)', meaning: 'speed at the bottom of a frictionless ramp' },
      { expr: 'E_heat = μ N d', meaning: 'energy dissipated by friction over distance d' },
    ],
    assumptions: ['Straight 30° ramp joined to a level track; the block does not bounce at the join.', 'The same kinetic friction coefficient on the slope and the level track.', 'No air resistance.'],
    instructions: { change: 'Set friction to 0 and initial speed to 0. Change the starting height.', observe: 'The energy bars: potential falls, kinetic rises, the total stays level.', record: 'Release the block, let it reach the bottom, then record. Use at least three heights.', compare: 'The speed at the bottom for different heights.', conclude: 'How the final speed depends on height — and whether mass matters.' },
    hypothesis: { prompt: 'On a frictionless ramp, the starting height is made four times greater. What do you predict happens to the speed at the bottom?', options: ['It doubles', 'It becomes four times greater', 'It stays the same', 'It becomes 16 times greater'], answer: 0, explanation: 'mgh = ½mv² gives v = √(2gh). Speed is proportional to the square root of height: √4 = 2.' },
    columns: [col('height', 'Height', 'm', 1), col('mass', 'Mass', 'kg', 1), col('mu', 'μ', '', 2), col('v0', 'Initial speed', 'm/s', 1), col('speedBottom', 'Speed at bottom', 'm/s'), col('keBottom', 'KE at bottom', 'J', 1), col('thermal', 'Heat', 'J', 1)],
    vary: { key: 'height', label: 'starting height' },
    measure: { key: 'speedBottom', label: 'speed at the bottom' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('energy');
      const t0 = tr[0].values;
      const pe = t0.mass * t0.g * t0.height;
      return compact([
        qFactor('lab-energy-a1', tr, c('height'), c('speedBottom'), T`Without friction v = √(2gh): the speed factor is the square root of the height factor. (With friction or an initial speed the factor differs.)`),
        qCompute('lab-energy-a2', T`Use trial 1: a ${sig(t0.mass)} kg block starts ${sig(t0.height)} m up (g = ${sig(t0.g)} m/s²). Calculate its starting potential energy.`, pe, 'J', ['PE = m g h', T`PE = ${sig(t0.mass)} × ${sig(t0.g)} × ${sig(t0.height)}`, T`PE = ${sig(pe)} J`], T`Compare with trial 1’s table values: KE at the bottom (${sig(t0.keBottom)} J) plus heat (${sig(t0.thermal)} J)${t0.v0 > 0 ? T`, minus the kinetic energy it started with,` : ''} accounts for all of it.`),
        mcq('lab-energy-a3', T`In a trial with friction set to zero, how does the kinetic energy at the bottom compare with the potential energy at the top (starting from rest)?`, [T`They are equal`, T`KE is smaller`, T`KE is larger`, T`There is no connection`], T`With no friction no mechanical energy is lost: every joule of potential energy becomes kinetic energy.`, T`Is any energy converted to heat when μ = 0?`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['Without friction, mechanical energy is conserved and the speed at the bottom depends on height, not on mass', 'A heavier block always reaches the bottom faster', 'The speed at the bottom is directly proportional to the height', 'Energy is destroyed as the block slides'], answer: 0, explanation: 'mgh = ½mv²: the mass cancels, leaving v = √(2gh). Energy is never destroyed — friction only converts it to heat.' },
    assessment: [
      tf('lab-energy-s1', 'When friction acts on the block, its mechanical energy (KE + PE) stays constant.', false, 'Friction converts mechanical energy into heat, so KE + PE decreases. Only the TOTAL energy, including heat, is conserved.', 'Watch the “heat” bar when μ is not zero.'),
      mcq('lab-energy-s2', 'A 2 kg ball and a 10 kg ball roll from the same height down a frictionless ramp. At the bottom…', ['They have the same speed, but the 10 kg ball has more kinetic energy', 'The 10 kg ball is faster', 'The 2 kg ball is faster', 'They have the same kinetic energy'], 'v = √(2gh) is the same for both. KE = ½mv² is five times larger for the heavier ball.', 'Which quantity contains the mass?'),
    ],
    relatedLessons: ['m-energy'],
    tryThis: ['Add friction and watch the heat bar grow as the mechanical energy falls.', 'Give the block an initial speed and check the totals.', 'Change the mass: does the speed at the bottom change?'],
    uses: 'Roller-coaster designers use energy conservation to make sure every car has enough speed to finish the ride.',
  },
  {
    id: 'collisions',
    title: 'Momentum and Collisions',
    tagline: 'Crash two carts and test what is conserved.',
    category: 'Energy and Momentum',
    difficulty: 2,
    minutes: 12,
    color: '#0891b2',
    icon: 'Activity',
    isNew: true,
    objective: 'Compare elastic and inelastic collisions: find out which quantities are conserved.',
    intro: [
      'Momentum p = mv is a vector. When two carts collide with no outside forces, the forces between them are equal and opposite (Newton’s third law), so the total momentum cannot change.',
      'Kinetic energy is different. In an elastic collision it is conserved; in an inelastic collision some becomes heat, sound and deformation. If the carts stick together the collision is perfectly inelastic and the loss is as large as it can be.',
    ],
    formulas: [
      { expr: 'p = m · v', meaning: 'momentum' },
      { expr: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', meaning: 'conservation of momentum (isolated system)' },
      { expr: 'e = (v₂ − v₁) / (u₁ − u₂)', meaning: 'coefficient of restitution: 1 elastic, 0 perfectly inelastic' },
      { expr: 'KE = ½ m v²', meaning: 'kinetic energy' },
    ],
    assumptions: ['One dimension; velocities to the right are positive.', 'Isolated system: no friction and no external forces during the collision.', 'The collision is treated as instantaneous.'],
    instructions: { change: 'Keep the masses and starting velocities fixed. Change only the collision type (the restitution e).', observe: 'The velocities before and after, and the velocity–time graph.', record: 'Run the collision, then record. Use at least three different values of e.', compare: 'Total momentum and total kinetic energy before and after, for each type.', conclude: 'What is conserved in every collision, and what is not.' },
    hypothesis: { prompt: 'Two carts collide on a frictionless track. In which type of collision do you predict the total momentum is conserved?', options: ['In every type — elastic and inelastic', 'Only in elastic collisions', 'Only when the carts stick together', 'In none of them'], answer: 0, explanation: 'Momentum conservation follows from Newton’s third law and needs only an isolated system. It holds whether or not kinetic energy is lost.' },
    columns: [col('e', 'Restitution e', '', 2), col('m1', 'm₁', 'kg', 1), col('u1', 'u₁', 'm/s', 1), col('m2', 'm₂', 'kg', 1), col('u2', 'u₂', 'm/s', 1), col('v1', 'v₁', 'm/s'), col('v2', 'v₂', 'm/s'), col('pBefore', 'p before', 'kg·m/s'), col('pAfter', 'p after', 'kg·m/s'), col('keLost', 'KE lost', 'J')],
    vary: { key: 'e', label: 'restitution (collision type)' },
    measure: { key: 'keLost', label: 'kinetic energy lost' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('collisions');
      const t0 = tr[0].values;
      return compact([
        qCompute('lab-collisions-a1', T`Use trial 1: cart A is ${sig(t0.m1)} kg at ${sig(t0.u1)} m/s; cart B is ${sig(t0.m2)} kg at ${sig(t0.u2)} m/s. Calculate the total momentum before the collision.`, t0.pBefore, 'kg·m/s', ['p = m₁u₁ + m₂u₂', T`p = ${sig(t0.m1)} × ${sig(t0.u1)} + ${sig(t0.m2)} × (${sig(t0.u2)})`, T`p = ${sig(t0.pBefore)} kg·m/s`], T`This equals the “p after” value in the same row: the total momentum did not change.`),
        qExtreme('lab-collisions-a2', tr, c('keLost'), 'largest', T`The lower the restitution, the more kinetic energy is lost. The maximum loss is when the carts stick together (e = 0).`),
        mcq('lab-collisions-a3', T`Look at the “p before” and “p after” columns across all your trials. What do you notice?`, [T`They are equal in every trial`, T`They are equal only in the elastic trial`, T`p after is always smaller`, T`p after is always larger`], T`Momentum is conserved in every collision of an isolated system, whatever happens to the kinetic energy.`, T`Compare the two momentum columns row by row.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['Momentum is conserved in every collision; kinetic energy is conserved only in elastic ones', 'Both momentum and kinetic energy are always conserved', 'Neither is conserved in an inelastic collision', 'Kinetic energy is always conserved, momentum only sometimes'], answer: 0, explanation: 'The lost kinetic energy has not vanished: it has become heat, sound and deformation. Momentum has nowhere else to go, so it stays.' },
    assessment: [
      mcq('lab-collisions-s1', 'A 2 kg cart moving at 3 m/s hits a stationary 1 kg cart and they stick together. Their common velocity is…', ['2 m/s', '3 m/s', '1.5 m/s', '1 m/s'], 'Momentum before = 2 × 3 = 6 kg·m/s. After: 3 kg × v = 6, so v = 2 m/s.', 'Total momentum is shared by the combined mass.'),
      tf('lab-collisions-s2', 'If friction from the track acted during a long collision, the carts’ total momentum would still be exactly conserved.', false, 'Friction from the track is an external force on the two-cart system. Momentum is only conserved when no external resultant force acts.', 'Is the system still isolated?'),
    ],
    relatedLessons: ['m-momentum'],
    tryThis: ['Give two equal carts an elastic collision: watch them swap velocities.', 'Make cart B much heavier and at rest.', 'Send the carts towards each other with equal and opposite momentum.'],
    uses: 'Crash investigators use conservation of momentum to work out how fast vehicles were moving before a collision.',
  },
  // ───────────────────────── Oscillations and waves ─────────────────────────
  {
    id: 'pendulum',
    title: 'Pendulum',
    tagline: 'Discover what controls the period of a swing.',
    category: 'Oscillations and Waves',
    difficulty: 2,
    minutes: 12,
    color: '#db2777',
    icon: 'Activity',
    objective: 'Investigate how the period of a pendulum depends on its length.',
    intro: [
      'For small swings, the period of a pendulum depends only on its length and on g — not on its mass, and hardly at all on how far it is pulled back: T = 2π√(L/g).',
      'At large angles the small-angle formula under-estimates the period. This simulator solves the full equation θ″ = −(g/L) sin θ numerically, so you can measure the difference yourself.',
    ],
    formulas: [
      { expr: 'T = 2π √(L / g)', meaning: 'small-angle period (accurate to about 1% below 23°)' },
      { expr: 'f = 1 / T', meaning: 'frequency' },
      { expr: 'θ″ = −(g / L) sin θ − b θ′', meaning: 'full equation of motion, with damping b (solved numerically)' },
    ],
    assumptions: ['Point mass on a light, rigid rod.', 'The period is measured from the simulation by timing successive swings.', 'Damping, when switched on, is proportional to angular velocity.'],
    instructions: { change: 'Keep the release angle small (10–20°), damping at 0 and gravity fixed. Change the length.', observe: 'How quickly the pendulum swings, and the angle–time graph.', record: 'Wait until the period has been measured, then record. Use at least three lengths.', compare: 'The period for short and long pendulums.', conclude: 'The relationship between period and length.' },
    hypothesis: { prompt: 'The length of a pendulum is made four times greater. What do you predict happens to its period?', options: ['It doubles', 'It becomes four times longer', 'It stays the same', 'It halves'], answer: 0, explanation: 'T = 2π√(L/g): the period is proportional to the square root of the length, and √4 = 2.' },
    columns: [col('length', 'Length', 'm'), col('angle', 'Release angle', '°', 0), col('g', 'g', 'm/s²'), col('period', 'Measured period', 's', 3), col('smallAngle', 'Small-angle formula', 's', 3), col('frequency', 'Frequency', 'Hz', 3)],
    vary: { key: 'length', label: 'length' },
    measure: { key: 'period', label: 'measured period' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('pendulum');
      const t0 = tr[0].values;
      return compact([
        qFactor('lab-pendulum-a1', tr, c('length'), c('period'), T`Period is proportional to the square root of length, so the period factor is the square root of the length factor.`),
        qCompute('lab-pendulum-a2', T`Use trial 1: L = ${sig(t0.length)} m and g = ${sig(t0.g)} m/s². What period does T = 2π√(L/g) predict?`, t0.smallAngle, 's', ['T = 2π√(L / g)', T`L / g = ${sig(t0.length)} / ${sig(t0.g)} = ${sig(t0.length / t0.g, 4)} s²`, T`T = 2π × ${sig(Math.sqrt(t0.length / t0.g), 4)} = ${sig(t0.smallAngle, 4)} s`], T`You measured ${sig(t0.period, 4)} s. The two agree closely for small angles; the measured value is slightly longer at large angles.`, 0.02),
        mcq('lab-pendulum-a3', T`Compare the “measured period” and “small-angle formula” columns. When are they closest?`, [T`When the release angle is small`, T`When the release angle is large`, T`They never agree`, T`Only on the Moon`], T`The formula assumes sin θ ≈ θ, which is only accurate for small angles. At 80° the real period is about 14% longer.`, T`Try one trial at 10° and one at 80°.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['The period grows with the square root of the length and does not depend on the mass', 'The period is directly proportional to the length', 'The period does not depend on the length', 'A longer pendulum swings faster'], answer: 0, explanation: 'T = 2π√(L/g). There is no mass in the formula: a heavier bob feels more gravity but also has more inertia.' },
    assessment: [
      mcq('lab-pendulum-s1', 'A pendulum clock is taken to the Moon, where g is smaller. The clock will…', ['Run slow, because each swing takes longer', 'Run fast', 'Keep perfect time', 'Stop swinging'], 'T = 2π√(L/g): a smaller g gives a longer period, so the clock ticks more slowly.', 'What happens to T when g gets smaller?'),
      tf('lab-pendulum-s2', 'The small-angle formula gives the exact period even for a release angle of 80°.', false, 'It under-estimates the period at large angles. The simulation, which solves the full equation, shows the difference.', 'Compare the two period readouts at a large angle.'),
    ],
    relatedLessons: ['w-shm', 'm-energy'],
    tryThis: ['Compare the measured period at 10° and at 80°.', 'Switch on damping and watch the energy graph decay.', 'Find the length that gives a 2-second period on Earth.'],
    uses: 'Pendulum clocks, earthquake sensors and the dampers that stop tall buildings swaying all use the physics of oscillation.',
  },
  {
    id: 'interference',
    title: 'Wave Interference',
    tagline: 'Add two waves and control how they combine.',
    category: 'Oscillations and Waves',
    difficulty: 2,
    minutes: 10,
    color: '#7c3aed',
    icon: 'Waves',
    isNew: true,
    objective: 'Investigate how the phase difference between two waves controls the amplitude of their sum.',
    intro: [
      'When two waves pass through the same place, their displacements simply add: this is the principle of superposition.',
      'If the waves are in step (phase difference 0°) crest meets crest and the amplitudes add: constructive interference. If they are exactly out of step (180°) crest meets trough and they cancel: destructive interference.',
    ],
    formulas: [
      { expr: 'y = y₁ + y₂', meaning: 'superposition: displacements add' },
      { expr: 'A = √(A₁² + A₂² + 2 A₁ A₂ cos φ)', meaning: 'resultant amplitude for phase difference φ' },
      { expr: 'v = f λ', meaning: 'wave speed' },
      { expr: 'path difference = (φ / 360°) · λ', meaning: 'phase difference as a distance' },
    ],
    assumptions: ['Both waves have the same frequency and wavelength and travel in the same direction.', 'The medium is linear, so displacements add exactly.'],
    instructions: { change: 'Keep both amplitudes fixed and equal. Change the phase difference from 0° to 180°.', observe: 'The resultant wave in the bottom trace.', record: 'Record at least three different phase differences, including 0° and 180°.', compare: 'The resultant amplitude at each phase difference.', conclude: 'When interference is constructive and when it is destructive.' },
    hypothesis: { prompt: 'Two waves of equal amplitude meet with a phase difference of 180°. What do you predict the resultant amplitude will be?', options: ['Zero — they cancel completely', 'Twice the amplitude of one wave', 'The same as one wave', 'Half the amplitude of one wave'], answer: 0, explanation: 'At 180° every crest of one wave meets a trough of the other. Equal and opposite displacements add to zero.' },
    columns: [col('a1', 'A₁', 'cm', 1), col('a2', 'A₂', 'cm', 1), col('phase', 'Phase difference', '°', 0), col('amplitude', 'Resultant amplitude', 'cm'), col('speed', 'Wave speed', 'm/s')],
    vary: { key: 'phase', label: 'phase difference' },
    measure: { key: 'amplitude', label: 'resultant amplitude' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('interference');
      const t0 = tr[0].values;
      return compact([
        qExtreme('lab-interference-a1', tr, c('amplitude'), 'largest', T`The resultant is largest when the phase difference is closest to 0° (or 360°): the waves are in step.`),
        qExtreme('lab-interference-a2', tr, c('amplitude'), 'smallest', T`The resultant is smallest when the phase difference is closest to 180°: crest meets trough.`),
        qCompute('lab-interference-a3', T`Use trial 1: amplitudes ${sig(t0.a1)} cm and ${sig(t0.a2)} cm. What is the largest resultant amplitude these two waves could ever produce?`, t0.a1 + t0.a2, 'cm', [T`Fully constructive: A = A₁ + A₂`, T`A = ${sig(t0.a1)} + ${sig(t0.a2)}`, T`A = ${sig(t0.a1 + t0.a2)} cm`], T`The maximum happens at a phase difference of 0°, when the amplitudes simply add.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['In phase the amplitudes add; at 180° they subtract; in between the result lies between the two', 'Two waves always produce a bigger wave', 'The phase difference has no effect on the result', 'Waves destroy each other’s energy whenever they meet'], answer: 0, explanation: 'Superposition adds displacements point by point. Energy is not destroyed in destructive interference — it is redistributed to places where the interference is constructive.' },
    assessment: [
      mcq('lab-interference-s1', 'Two sources in step send waves to a point where the path difference is 1.5 wavelengths. What happens there?', ['Destructive interference', 'Constructive interference', 'No interference', 'The frequency doubles'], 'A half-wavelength of extra path puts crest on trough. Path differences of (n + ½)λ give minima.', 'Is 1.5 a whole number of wavelengths?'),
      mcq('lab-interference-s2', 'Waves of amplitude 3 cm and 1 cm meet exactly out of phase. The resultant amplitude is…', ['2 cm', '4 cm', '0 cm', '3 cm'], 'Out of phase, the amplitudes subtract: 3 − 1 = 2 cm. Cancellation is only complete when the amplitudes are equal.', 'Destructive interference subtracts amplitudes.'),
    ],
    relatedLessons: ['w-interference', 'w-frequency', 'w-properties'],
    tryThis: ['Use unequal amplitudes: can you still get complete cancellation?', 'Change the frequency and wavelength — does the resultant amplitude change?', 'Find a phase difference that gives exactly the amplitude of one wave.'],
    uses: 'Noise-cancelling headphones and the coatings on camera lenses use interference to cancel unwanted waves.',
  },
  // ───────────────────────── Electricity ─────────────────────────
  {
    id: 'ohm',
    title: "Ohm's Law",
    tagline: 'Collect readings and build an I–V graph.',
    category: 'Electricity',
    difficulty: 1,
    minutes: 10,
    color: '#ca8a04',
    icon: 'Zap',
    objective: 'Collect voltage–current readings for a fixed resistor and decide whether it obeys Ohm’s law.',
    intro: [
      'For an ohmic conductor at constant temperature, the current is proportional to the voltage: V = IR. Its current–voltage graph is a straight line through the origin.',
      'A filament lamp is not ohmic. As the current rises the filament heats up and its resistance increases, so its I–V graph curves over.',
    ],
    formulas: [
      { expr: 'V = I · R', meaning: 'Ohm’s law (R constant for an ohmic conductor)' },
      { expr: 'R = V / I', meaning: 'resistance from one pair of readings' },
      { expr: 'P = V · I', meaning: 'electrical power' },
    ],
    assumptions: ['Ideal meters: the ammeter has no resistance and the voltmeter draws no current.', 'The resistor stays at constant temperature.', 'The lamp uses a simple teaching model, R = R₀(1 + 0.25·V), not data from a specific bulb.'],
    instructions: { change: 'Select the fixed resistor. Change only the supply voltage.', observe: 'The ammeter reading and the moving charges.', record: 'Record at least three different voltages. Each reading is added to the graph.', compare: 'The ratio V / I for every reading.', conclude: 'Whether the resistor is ohmic. Then try the lamp for contrast.' },
    hypothesis: { prompt: 'The voltage across a fixed resistor is doubled. What do you predict happens to the current?', options: ['It doubles', 'It halves', 'It stays the same', 'It becomes four times larger'], answer: 0, explanation: 'I = V / R with R constant, so current is directly proportional to voltage.' },
    columns: [col('lamp', 'Component', '', 0, (v) => (v ? 'lamp' : 'resistor')), col('voltage', 'Voltage', 'V', 1), col('current', 'Current', 'A', 3), col('resistance', 'V / I', 'Ω', 1), col('power', 'Power', 'W', 2)],
    vary: { key: 'voltage', label: 'voltage' },
    measure: { key: 'current', label: 'current' },
    minTrials: 3,
    trialRule: { test: (v) => v.voltage > 0, message: 'Use a voltage above 0 V so that a current flows.' },
    analysis: (tr) => {
      const c = colOf('ohm');
      const t0 = tr[0].values;
      const resistorOnly = tr.filter((x) => x.values.lamp === 0);
      return compact([
        qFactor('lab-ohm-a1', resistorOnly.length >= 2 ? resistorOnly : tr, c('voltage'), c('current'), T`For the fixed resistor the current factor equals the voltage factor: I is proportional to V. (For the lamp the current rises by a smaller factor.)`),
        qCompute('lab-ohm-a2', T`Use trial 1: ${sig(t0.voltage)} V drives ${sig(t0.current, 4)} A. Calculate the resistance.`, t0.voltage / t0.current, 'Ω', ['R = V / I', T`R = ${sig(t0.voltage)} / ${sig(t0.current, 4)}`, T`R = ${sig(t0.voltage / t0.current)} Ω`], T`For the fixed resistor you get the same value from every row. For the lamp it rises with voltage.`),
        qCompute('lab-ohm-a3', T`Still trial 1: what power is dissipated at ${sig(t0.voltage)} V and ${sig(t0.current, 4)} A?`, t0.power, 'W', ['P = V · I', T`P = ${sig(t0.voltage)} × ${sig(t0.current, 4)}`, T`P = ${sig(t0.power)} W`], T`Power is the rate at which the component turns electrical energy into heat (and, for a lamp, light).`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results for the fixed resistor support?', options: ['V / I is the same for every reading, so the resistor obeys Ohm’s law', 'The resistance rises steadily as the voltage rises', 'The current does not depend on the voltage', 'The current is inversely proportional to the voltage'], answer: 0, explanation: 'A constant ratio V / I means a straight-line I–V graph through the origin: the definition of an ohmic conductor.' },
    assessment: [
      mcq('lab-ohm-s1', 'The I–V graph of a component is a curve that gets flatter at higher voltages. What does this show?', ['Its resistance increases as the voltage increases', 'Its resistance is constant', 'Its resistance decreases as the voltage increases', 'It has no resistance'], 'A flatter curve means each extra volt adds less current, so V / I is growing — as in a filament lamp heating up.', 'What happens to V / I along the curve?'),
      mcq('lab-ohm-s2', 'A 12 V supply is connected across a 48 Ω resistor. The current is…', ['0.25 A', '4 A', '576 A', '36 A'], 'I = V / R = 12 / 48 = 0.25 A.', 'Rearrange V = IR for I.'),
    ],
    relatedLessons: ['e-ohm', 'e-resistance', 'e-current'],
    tryThis: ['Record five readings for the resistor, then five for the lamp, and compare the graphs.', 'Find the voltage at which a 20 Ω resistor dissipates 1 W.', 'Compare V / I for the lamp at 2 V and at 12 V.'],
    uses: 'Electricians use Ohm’s law to choose cable thicknesses and fuses so that circuits stay safe.',
  },
  // ───────────────────────── Optics ─────────────────────────
  {
    id: 'refraction',
    title: 'Refraction of Light',
    tagline: 'Bend a ray at a boundary and find the critical angle.',
    category: 'Optics',
    difficulty: 2,
    minutes: 12,
    color: '#0d9488',
    icon: 'Lightbulb',
    isNew: true,
    objective: 'Verify Snell’s law for light passing from air into water, and observe total internal reflection.',
    intro: [
      'Light travels more slowly in water and glass than in air. Crossing a boundary at an angle, the change of speed changes its direction: this is refraction. Part of the light is always reflected as well.',
      'Going from a denser to a less dense medium, the ray bends away from the normal. Beyond the critical angle no refracted ray exists and all of the light is reflected — total internal reflection.',
    ],
    formulas: [
      { expr: 'n₁ sin θ₁ = n₂ sin θ₂', meaning: 'Snell’s law (angles from the normal)' },
      { expr: 'n = c / v', meaning: 'refractive index' },
      { expr: 'sin θc = n₂ / n₁', meaning: 'critical angle — exists only when n₁ > n₂' },
    ],
    assumptions: ['A flat boundary between two uniform, transparent media.', 'A single colour of light (no dispersion).', 'The reflected fraction is calculated with the Fresnel equations for unpolarised light.'],
    instructions: { change: 'Use air (top) and water (bottom). Change the angle of incidence.', observe: 'The refracted ray bending towards the normal; the faint reflected ray.', record: 'Record at least three different angles of incidence.', compare: 'The ratio sin θ₁ / sin θ₂ for every trial.', conclude: 'Whether Snell’s law holds. Then swap the media and look for total internal reflection.' },
    hypothesis: { prompt: 'A ray passes from air into water at an angle. How do you predict the refraction angle will compare with the angle of incidence?', options: ['Smaller — the ray bends towards the normal', 'Larger — the ray bends away from the normal', 'Exactly the same', 'Always zero'], answer: 0, explanation: 'Water is optically denser than air, so light slows down and bends towards the normal: θ₂ < θ₁.' },
    columns: [col('n1', 'n₁', '', 2), col('n2', 'n₂', '', 2), col('incident', 'θ₁', '°', 0), col('refracted', 'θ₂', '°', 1, (v) => (v < 0 ? 'TIR' : v.toFixed(1))), col('sin1', 'sin θ₁', '', 3), col('sin2', 'sin θ₂', '', 3, (v) => (v < 0 ? '—' : v.toFixed(3)))],
    vary: { key: 'incident', label: 'angle of incidence' },
    measure: { key: 'refracted', label: 'angle of refraction' },
    minTrials: 3,
    trialRule: { test: (v) => v.incident > 0, message: 'Use an angle above 0° — at 0° the ray is not bent, so the trial tells you nothing about Snell’s law.' },
    analysis: (tr) => {
      const usable = tr.filter((x) => x.values.tir === 0 && x.values.sin2 > 0);
      const t0 = (usable[0] ?? tr[0]).values;
      const idx = tr.indexOf(usable[0] ?? tr[0]) + 1;
      return compact([
        usable.length
          ? qCompute('lab-refraction-a1', T`Use trial ${idx}: sin θ₁ = ${sig(t0.sin1, 4)} and sin θ₂ = ${sig(t0.sin2, 4)}. Calculate the ratio sin θ₁ / sin θ₂.`, t0.sin1 / t0.sin2, T`(no unit)`, [T`ratio = sin θ₁ / sin θ₂`, T`ratio = ${sig(t0.sin1, 4)} / ${sig(t0.sin2, 4)}`, T`ratio = ${sig(t0.sin1 / t0.sin2)}`], T`Snell’s law says this ratio equals n₂ / n₁ = ${sig(t0.n2 / t0.n1)} — and it is the same for every angle.`)
          : null,
        mcq('lab-refraction-a2', T`In your trials from a less dense into a denser medium, how does θ₂ compare with θ₁?`, [T`θ₂ is always smaller than θ₁`, T`θ₂ is always larger than θ₁`, T`They are always equal`, T`There is no pattern`], T`Entering a denser medium the ray bends towards the normal, so the refraction angle is the smaller one. (Going the other way, it is the larger one.)`, T`Compare the θ₁ and θ₂ columns.`),
        qCompute('lab-refraction-a3', T`Light travels from water (n = 1.33) towards air (n = 1.00). Calculate the critical angle.`, (Math.asin(1 / 1.33) * 180) / Math.PI, '°', [T`sin θc = n₂ / n₁`, T`sin θc = 1.00 / 1.33 = 0.752`, T`θc = sin⁻¹(0.752) ≈ 48.8°`], T`Set water on top and air below in the simulator and raise the angle past this value: the refracted ray vanishes.`, 0.015),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['sin θ₁ / sin θ₂ is constant for a given pair of media, as Snell’s law predicts', 'θ₁ / θ₂ is constant for a given pair of media', 'The refraction angle is always equal to the incidence angle', 'Light never changes direction at a boundary'], answer: 0, explanation: 'It is the ratio of the SINES that stays constant, and it equals n₂ / n₁. The ratio of the angles themselves changes with angle.' },
    assessment: [
      tf('lab-refraction-s1', 'Total internal reflection can occur when light passes from air into glass.', false, 'It requires light travelling from a denser to a less dense medium (n₁ > n₂), such as glass to air.', 'Which way must the ray be bending?'),
      mcq('lab-refraction-s2', 'Light in glass (n = 1.5) hits the boundary with air at 50°. The critical angle is 41.8°. What happens?', ['All the light is reflected back into the glass', 'It refracts into the air at 90°', 'It passes straight through unbent', 'Half is refracted and half reflected'], '50° is above the critical angle, so no refracted ray exists: total internal reflection.', 'Compare 50° with the critical angle.'),
    ],
    relatedLessons: ['w-refraction', 'w-speed'],
    tryThis: ['Put water on top and air below, then raise the angle past 49°.', 'Try air into diamond: how strongly does the ray bend?', 'Watch the “light reflected” percentage rise as the angle approaches 90°.'],
    uses: 'Glasses, camera lenses and the fibre-optic cables that carry the internet all depend on refraction.',
  },
  // ───────────────────────── Gravitation and space ─────────────────────────
  {
    id: 'circular',
    title: 'Circular Motion',
    tagline: 'See why turning always needs a force towards the centre.',
    category: 'Gravitation and Space',
    difficulty: 2,
    minutes: 10,
    color: '#4f46e5',
    icon: 'Target',
    isNew: true,
    objective: 'Investigate how the centripetal force needed for circular motion depends on the speed.',
    intro: [
      'An object moving in a circle at constant speed is still accelerating, because the direction of its velocity keeps changing. The acceleration points towards the centre of the circle: a = v²/r.',
      'By Newton’s second law this needs a resultant force towards the centre, F = mv²/r — supplied by tension, friction, gravity or a normal force. There is no outward force on the object: remove the inward force and it moves off along the tangent.',
    ],
    formulas: [
      { expr: 'a = v² / r', meaning: 'centripetal acceleration (towards the centre)' },
      { expr: 'F = m v² / r', meaning: 'centripetal force required' },
      { expr: 'T = 2π r / v', meaning: 'period of one revolution' },
      { expr: 'ω = v / r', meaning: 'angular speed' },
    ],
    assumptions: ['Uniform circular motion: constant speed, so no tangential acceleration.', 'The centripetal force is whatever resultant force is needed; the simulator shows its size.'],
    instructions: { change: 'Keep the radius and mass fixed. Change only the speed.', observe: 'The blue velocity arrow (tangent) and the red acceleration arrow (towards the centre): always at right angles.', record: 'Record at least three different speeds.', compare: 'The force needed at low and high speeds.', conclude: 'How the centripetal force depends on speed.' },
    hypothesis: { prompt: 'The speed of an object on a circular path is doubled, with the same radius and mass. What do you predict happens to the centripetal force needed?', options: ['It becomes four times larger', 'It doubles', 'It stays the same', 'It halves'], answer: 0, explanation: 'F = mv²/r: the force depends on the SQUARE of the speed. 2² = 4.' },
    columns: [col('radius', 'Radius', 'm'), col('speed', 'Speed', 'm/s', 1), col('mass', 'Mass', 'kg'), col('acceleration', 'Centripetal acceleration', 'm/s²'), col('force', 'Centripetal force', 'N'), col('period', 'Period', 's')],
    vary: { key: 'speed', label: 'speed' },
    measure: { key: 'force', label: 'centripetal force' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('circular');
      const t0 = tr[0].values;
      return compact([
        qFactor('lab-circular-a1', tr, c('speed'), c('force'), T`F is proportional to v² (at fixed radius and mass): the force factor is the square of the speed factor.`),
        qCompute('lab-circular-a2', T`Use trial 1: v = ${sig(t0.speed)} m/s on a circle of radius ${sig(t0.radius)} m. Calculate the centripetal acceleration.`, t0.acceleration, 'm/s²', ['a = v² / r', T`a = ${sig(t0.speed)}² / ${sig(t0.radius)}`, T`a = ${sig(t0.acceleration)} m/s²`], T`It matches the acceleration in your table. Multiplying by the mass gives the force.`),
        mcq('lab-circular-a3', T`In every trial, in which direction did the acceleration arrow point?`, [T`Towards the centre of the circle`, T`Along the direction of motion`, T`Away from the centre`, T`It had no fixed direction`], T`Centripetal means “centre-seeking”. The acceleration is always perpendicular to the velocity, so it changes the direction of motion but not the speed.`, T`Look at the red arrow in the simulation.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['The centripetal force is proportional to the square of the speed and always points to the centre', 'The centripetal force is proportional to the speed', 'No force is needed to keep an object moving in a circle', 'An outward force pushes the object away from the centre'], answer: 0, explanation: 'F = mv²/r, directed inwards. The “outward push” you feel in a turning car is your own inertia, not a force on you.' },
    assessment: [
      mcq('lab-circular-s1', 'A ball is whirled on a string and the string breaks. Seen from above, the ball…', ['Moves in a straight line along the tangent', 'Flies straight outward from the centre', 'Keeps circling', 'Spirals inwards'], 'With no centripetal force, Newton’s first law applies: it continues in the direction it was already moving — the tangent.', 'Which way was the velocity arrow pointing?'),
      mcq('lab-circular-s2', 'A car takes a bend of half the radius at the same speed. The friction force needed is…', ['Twice as large', 'Half as large', 'The same', 'Four times as large'], 'F = mv²/r is inversely proportional to r. Halving the radius doubles the force — which is why tight bends are dangerous.', 'Where does r appear in the formula?'),
    ],
    relatedLessons: ['a-circular', 'a-gravitation'],
    tryThis: ['Halve the radius at constant speed and compare the force.', 'Change the mass: which readouts change and which do not?', 'Find two different combinations of v and r with the same period.'],
    uses: 'Road engineers bank motorway bends, and fairground-ride designers limit the forces riders feel, using circular motion.',
  },
  {
    id: 'orbit',
    title: 'Orbital Mechanics',
    tagline: 'Launch a satellite and discover circles, ellipses and escape.',
    category: 'Gravitation and Space',
    difficulty: 3,
    minutes: 15,
    color: '#be185d',
    icon: 'Atom',
    isNew: true,
    objective: 'Investigate how the launch speed decides whether a satellite follows a circle, an ellipse or an escape path.',
    intro: [
      'A satellite is in continuous free fall. If it moves sideways at exactly the right speed, v = √(GM/r), gravity bends its path into a circle. That speed does not depend on the satellite’s own mass.',
      'Launched faster, the satellite swings out on an ellipse and returns. At √2 times the circular speed its orbital energy reaches zero: it escapes and never comes back. Launched slower, it drops onto an ellipse that comes closer to the planet — and may hit it.',
    ],
    formulas: [
      { expr: 'F = G M m / r²', meaning: 'gravitational force' },
      { expr: 'v_circular = √(G M / r)', meaning: 'speed for a circular orbit of radius r' },
      { expr: 'T = 2π √(a³ / G M)', meaning: 'period (a = semi-major axis; a = r for a circle)' },
      { expr: 'ε = v²/2 − G M / r', meaning: 'orbital energy per kg: negative = bound, zero or positive = escape' },
    ],
    assumptions: ['Two bodies only: a small satellite and a much heavier, fixed central body.', 'Point-mass gravity, no atmosphere and no thrust after launch.', 'The path is integrated numerically (velocity-Verlet), not assumed to be a circle.'],
    instructions: { change: 'Keep the central mass and starting distance fixed. Change the launch speed (as a multiple of the circular speed).', observe: 'The shape of the path, and how the speed changes around it.', record: 'Launch, then record. Use at least three launch speeds — try 1.00, 1.20 and 1.45.', compare: 'The eccentricity and period for each launch speed.', conclude: 'Which launch speeds give a circle, an ellipse, or escape.' },
    hypothesis: { prompt: 'A satellite is launched sideways at exactly √(GM/r). What shape of path do you predict?', options: ['A circle', 'A long, thin ellipse', 'A straight line away from the planet', 'A spiral into the planet'], answer: 0, explanation: 'At that speed gravity provides exactly the centripetal force mv²/r needed for a circle of radius r.' },
    columns: [col('radius', 'Start distance', '10⁶ m'), col('ratio', 'v / v_circular', '', 2), col('speed', 'Launch speed', 'km/s'), col('eccentricity', 'Eccentricity', '', 3), col('period', 'Period', 'min', 1, (v) => (v < 0 ? 'escapes' : v.toFixed(1))), col('energy', 'Orbital energy', 'MJ/kg')],
    vary: { key: 'ratio', label: 'launch speed' },
    measure: { key: 'eccentricity', label: 'eccentricity' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('orbit');
      const t0 = tr[0].values;
      const vc = t0.speed / t0.ratio;
      return compact([
        qExtreme('lab-orbit-a1', tr, c('eccentricity'), 'smallest', T`Eccentricity is 0 for a perfect circle. It is smallest for the launch speed closest to the circular speed.`),
        qCompute('lab-orbit-a2', T`In trial 1 the circular speed at the starting distance was ${sig(vc, 4)} km/s. Calculate the escape speed from that distance.`, vc * Math.SQRT2, 'km/s', [T`v_escape = √2 × v_circular`, T`v_escape = 1.414 × ${sig(vc, 4)}`, T`v_escape = ${sig(vc * Math.SQRT2)} km/s`], T`Any launch at or above this speed gives a positive orbital energy: the satellite never returns.`),
        mcq('lab-orbit-a3', T`Look at the “orbital energy” column. What is true for every trial in which the satellite stayed in orbit?`, [T`The orbital energy was negative`, T`The orbital energy was positive`, T`The orbital energy was exactly zero`, T`Energy had no connection with the outcome`], T`A bound orbit has negative total energy: the satellite does not have enough kinetic energy to climb out of the planet’s gravitational well.`, T`Compare the sign of the energy with the period column.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['Exactly the circular speed gives a circle; other bound speeds give ellipses; √2 times the circular speed or more escapes', 'Every launch speed gives a circular orbit', 'A faster launch always gives a smaller orbit', 'The satellite’s mass decides the shape of the orbit'], answer: 0, explanation: 'The shape depends only on the launch conditions and GM. The circle is one special case among the ellipses; escape begins when the orbital energy reaches zero.' },
    assessment: [
      tf('lab-orbit-s1', 'A 100 kg satellite and a 400 tonne space station at the same height need the same orbital speed.', true, 'v = √(GM/r) contains only the central mass and the radius. The orbiting mass cancels.', 'Which mass appears in the formula?'),
      mcq('lab-orbit-s2', 'On an elliptical orbit, where does a satellite move fastest?', ['At its closest point to the planet', 'At its furthest point', 'Its speed is the same everywhere', 'Halfway between the two'], 'Falling towards the planet converts potential energy to kinetic energy, so the satellite is fastest at closest approach (Kepler’s second law).', 'Watch the velocity arrow around an ellipse.'),
    ],
    relatedLessons: ['a-orbits', 'a-gravitation', 'a-circular'],
    tryThis: ['Launch at 0.8 × v_circular: where is the closest approach?', 'Find the slowest launch that still escapes.', 'Double the central mass: what happens to the circular speed?'],
    uses: 'Mission planners use the same orbital physics to place weather, navigation and communication satellites.',
  },
];

const CATEGORY_ORDER: LabCategory[] = ['Motion', 'Forces', 'Energy and Momentum', 'Statics and Rotation', 'Oscillations and Waves', 'Electricity', 'Optics', 'Fluids and Heat', 'Atoms and Nuclei', 'Gravitation and Space'];

/** All experiments, grouped by topic (the sort is stable, so the order within a topic is kept). */
export const EXPERIMENTS: ExperimentDef[] = [...BASE_EXPERIMENTS, ...V4_EXPERIMENTS, ...V4B_EXPERIMENTS, ...V4C_EXPERIMENTS, ...V7_EXPERIMENTS].sort((a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category));

/** Column lookup used by the analysis builders. */
function colOf(id: string) {
  return (key: string) => EXPERIMENTS.find((e) => e.id === id)!.columns.find((x) => x.key === key)!;
}

export const getExperiment = (id: string) => EXPERIMENTS.find((e) => e.id === id);
export const LAB_CATEGORIES = [...new Set(EXPERIMENTS.map((e) => e.category))];
