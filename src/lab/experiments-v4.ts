import type { Question } from '../types';
import type { Column, ExperimentDef } from './types';
import { compact, qCompute, qExtreme, qFactor, sig } from './analysis';
import { T } from '../i18n/lang';

const col = (key: string, label: string, unit: string, digits = 2, format?: Column['format']): Column => ({ key, label, unit, digits, format });
const mcq = (id: string, prompt: string, options: string[], explanation: string, hint: string): Question => ({ id, type: 'mcq', prompt, options, answer: 0, explanation, hint });
const tf = (id: string, prompt: string, answer: boolean, explanation: string, hint: string): Question => ({ id, type: 'truefalse', prompt, answer, explanation, hint });
const deg = (rad: number) => (rad * 180) / Math.PI;

/** The 18 experiments added in v4 (the first twelve live in experiments.ts). */
export const V4_EXPERIMENTS: ExperimentDef[] = [
  // ───────────────────────── Motion ─────────────────────────
  {
    id: 'speed',
    title: 'Speed, Distance and Time',
    tagline: 'Time a toy car between two light gates.',
    category: 'Motion',
    difficulty: 1,
    minutes: 8,
    color: '#0ea5e9',
    icon: 'Footprints',
    isNew: true,
    objective: 'Find how the time between two light gates depends on how far apart they are when the car moves at a steady speed.',
    intro: [
      'Average speed is the distance travelled divided by the time taken: v = d / t. A light gate starts or stops an electronic timer when something breaks its beam, so it times a run far more precisely than a hand-held stopwatch.',
      'If the car keeps a steady speed, doubling the distance between the gates doubles the time: distance and time are directly proportional, and their ratio is the speed.',
    ],
    formulas: [
      { expr: 'v = d / t', meaning: 'average speed' },
      { expr: 'd = v t', meaning: 'distance covered at a steady speed' },
      { expr: 't = d / v', meaning: 'time taken to cover a distance' },
    ],
    assumptions: ['The car has already reached a steady speed before gate A, and keeps it all the way.', 'The timer starts and stops exactly when the front of the car breaks each beam.'],
    instructions: { change: 'Keep the motor setting the same. Change only the distance between the gates.', observe: 'The timer, and the moment each beam is broken.', record: 'Run the car, then record. Use at least three distances.', compare: 'How the time changes when the distance doubles.', conclude: 'How the time depends on the distance at a steady speed, and what the ratio d / t tells you.' },
    hypothesis: { prompt: 'The car keeps the same steady speed. The distance between the gates is doubled. What happens to the time between them?', options: ['It doubles', 'It halves', 'It stays the same', 'It becomes four times longer'], answer: 0, explanation: 'At a steady speed t = d / v, so the time is directly proportional to the distance.' },
    columns: [col('distance', 'Distance between gates', 'm', 1), col('setting', 'Motor setting', '', 0), col('time', 'Time', 's', 3), col('speed', 'Speed', 'm/s', 2)],
    vary: { key: 'distance', label: 'distance between the gates' },
    measure: { key: 'time', label: 'time' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('speed');
      const t0 = tr[0].values;
      return compact([
        qFactor('lab-speed-a1', tr, c('distance'), c('time'), T`At a steady speed, time is directly proportional to distance: double the distance and the time doubles.`),
        qCompute('lab-speed-a2', T`Use trial 1: the gates were ${sig(t0.distance)} m apart and the timer read ${sig(t0.time, 4)} s. Calculate the average speed.`, t0.distance / t0.time, 'm/s', [T`v = d / t`, T`v = ${sig(t0.distance)} / ${sig(t0.time, 4)}`, T`v = ${sig(t0.distance / t0.time)} m/s`], T`The ratio of distance to time is the speed — it is the same in every trial at one motor setting.`),
        qExtreme('lab-speed-a3', tr, c('time'), 'largest', T`At the same speed, the longest distance takes the longest time.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['At a steady speed, the time is directly proportional to the distance, and d / t stays the same', 'The time stays the same whatever the distance', 'Doubling the distance halves the time', 'The speed doubles when the distance doubles'], answer: 0, explanation: 'Your d / t column is the same in every trial at one motor setting: that constant is the speed.' },
    assessment: [
      mcq('lab-speed-s1', 'A runner covers 100 m in 12.5 s. What is the runner’s average speed?', ['8.0 m/s', '12.5 m/s', '1250 m/s', '0.125 m/s'], 'v = d / t = 100 / 12.5 = 8.0 m/s.', 'Divide the distance by the time.'),
      tf('lab-speed-s2', 'Light gates time a run more precisely than a hand-held stopwatch.', true, 'A person’s reaction time adds around 0.2 s of error at each end; a light gate responds in well under a millisecond.', 'Think about human reaction time.'),
    ],
    relatedLessons: ['m-speed', 'm-avg-speed'],
    tryThis: ['Try the fastest motor setting: how short is the time over 1 m?', 'Keep the gates 4 m apart and compare all four motor settings.'],
    uses: 'Sports timing systems, average-speed cameras and the sensors on factory conveyor belts all measure speed by timing an object between two known points.',
  },
  {
    id: 'acceleration',
    title: 'Constant Acceleration',
    tagline: 'Watch the velocity–time graph of an accelerating cart.',
    category: 'Motion',
    difficulty: 2,
    minutes: 10,
    color: '#6366f1',
    icon: 'TrendingUp',
    isNew: true,
    objective: 'Investigate how the final velocity depends on the acceleration when the starting velocity and the time are kept the same.',
    intro: [
      'When the acceleration is constant, the velocity changes by the same amount every second: v = u + a t. On a velocity–time graph that is a straight line whose gradient is the acceleration.',
      'The distance travelled is the area under the velocity–time graph: s = u t + ½ a t². It grows faster and faster, because the cart keeps speeding up.',
    ],
    formulas: [
      { expr: 'v = u + a t', meaning: 'final velocity' },
      { expr: 's = u t + ½ a t²', meaning: 'distance travelled' },
      { expr: 'a = (v − u) / t', meaning: 'acceleration from two velocities' },
    ],
    assumptions: ['The acceleration is exactly constant during the run.', 'There is no friction or air resistance.'],
    instructions: { change: 'Keep u and the run time the same. Change only the acceleration.', observe: 'The slope of the velocity–time line, and how far the cart travels.', record: 'Let each run finish, then record. Use at least three accelerations.', compare: 'The final velocities for small and large accelerations.', conclude: 'How the final velocity depends on the acceleration.' },
    hypothesis: { prompt: 'A cart starts at 2 m/s and runs for 4 s. If its acceleration is doubled, the gain in velocity…', options: ['doubles', 'halves', 'stays the same', 'becomes four times bigger'], answer: 0, explanation: 'The gain in velocity is a t; with t fixed, it is proportional to a.' },
    columns: [col('u', 'Initial velocity', 'm/s', 1), col('acceleration', 'Acceleration', 'm/s²', 1), col('time', 'Time', 's', 0), col('velocity', 'Final velocity', 'm/s', 2), col('distance', 'Distance', 'm', 1)],
    vary: { key: 'acceleration', label: 'acceleration' },
    measure: { key: 'velocity', label: 'final velocity' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('acceleration');
      const t0 = tr[0].values;
      return compact([
        qCompute('lab-acceleration-a1', T`Use trial 1: u = ${sig(t0.u)} m/s and a = ${sig(t0.acceleration)} m/s² for ${sig(t0.time)} s. Calculate the final velocity.`, t0.u + t0.acceleration * t0.time, 'm/s', [T`v = u + a t`, T`v = ${sig(t0.u)} + ${sig(t0.acceleration)} × ${sig(t0.time)}`, T`v = ${sig(t0.u + t0.acceleration * t0.time)} m/s`], T`The prediction from v = u + a t matches the final velocity you measured.`),
        qCompute('lab-acceleration-a2', T`Still trial 1: how far did the cart travel? Use s = u t + ½ a t².`, t0.u * t0.time + 0.5 * t0.acceleration * t0.time ** 2, 'm', [T`s = u t + ½ a t²`, T`s = ${sig(t0.u)} × ${sig(t0.time)} + 0.5 × ${sig(t0.acceleration)} × ${sig(t0.time)}²`, T`s = ${sig(t0.u * t0.time + 0.5 * t0.acceleration * t0.time ** 2)} m`], T`This is the area under the velocity–time line for that run.`),
        qExtreme('lab-acceleration-a3', tr, c('velocity'), 'largest', T`With the same starting velocity and time, the largest acceleration gives the largest final velocity.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['With u and t fixed, the gain in velocity (v − u) is proportional to the acceleration', 'The final velocity does not depend on the acceleration', 'Doubling the acceleration doubles the time taken', 'The velocity–time graph curves when the acceleration is constant'], answer: 0, explanation: 'v − u = a t: with t fixed, the gain in velocity grows in proportion to a, and each run’s velocity–time graph is a straight line.' },
    assessment: [
      mcq('lab-acceleration-s1', 'A car accelerates from 5 m/s at 2 m/s² for 6 s. What is its final velocity?', ['17 m/s', '12 m/s', '7 m/s', '60 m/s'], 'v = u + a t = 5 + 2 × 6 = 17 m/s.', 'Start from u.'),
      tf('lab-acceleration-s2', 'On a velocity–time graph, the gradient is the acceleration.', true, 'Gradient = change in velocity ÷ time taken, which is the acceleration.', 'Rise over run.'),
    ],
    relatedLessons: ['m-acceleration', 'm-vt-graphs', 'm-suvat'],
    tryThis: ['Set u = 0 and compare the distances travelled in 2 s and in 4 s.', 'Find the acceleration that takes the cart from 2 m/s to 14 m/s in 4 s.'],
    uses: 'Engineers plan train timetables and car safety systems by working out velocities and stopping distances with the constant-acceleration equations.',
  },
  // ───────────────────────── Forces ─────────────────────────
  {
    id: 'hooke',
    title: 'Hooke’s Law',
    tagline: 'Load a spring and measure how far it stretches.',
    category: 'Forces',
    difficulty: 1,
    minutes: 10,
    color: '#16a34a',
    icon: 'Activity',
    isNew: true,
    objective: 'Find how the extension of a spring depends on the force stretching it, and where Hooke’s law stops working.',
    intro: [
      'Hooke’s law says that the extension of a spring is proportional to the force on it: F = k x. The spring constant k tells you how stiff the spring is — a large k means a stiff spring.',
      'The law only holds up to the elastic limit. Stretch a spring further and it is permanently deformed: it no longer returns to its original length, and F and x stop being proportional.',
    ],
    formulas: [
      { expr: 'F = k x', meaning: 'force and extension (Hooke’s law)' },
      { expr: 'F = m g', meaning: 'weight of the hanging masses' },
      { expr: 'k = F / x', meaning: 'spring constant from one reading' },
    ],
    assumptions: ['The spring itself is light, and the masses hang at rest when you read the ruler.', 'Below the elastic limit the spring is perfectly elastic; beyond it, this model makes it stretch three times as easily.'],
    instructions: { change: 'Use one spring. Add masses 50 g at a time.', observe: 'Where the pointer meets the ruler, and the force F = mg.', record: 'Record each load. Use at least three different masses below the elastic limit.', compare: 'How the extension changes when the force doubles.', conclude: 'Whether the extension is proportional to the force, and the value of k.' },
    hypothesis: { prompt: 'The force on a spring is doubled, staying below the elastic limit. The extension…', options: ['doubles', 'halves', 'stays the same', 'becomes four times bigger'], answer: 0, explanation: 'Hooke’s law F = k x: the extension is proportional to the force.' },
    columns: [col('mass', 'Mass', 'g', 0), col('force', 'Force', 'N', 2), col('extension', 'Extension', 'cm', 1), col('k', 'F / x', 'N/m', 1)],
    vary: { key: 'mass', label: 'mass' },
    measure: { key: 'extension', label: 'extension' },
    minTrials: 3,
    trialRule: { test: (v) => v.elastic === 1 && v.extension > 0, message: 'Record loads above zero and below the elastic limit, where Hooke’s law applies.' },
    analysis: (tr) => {
      const c = colOf('hooke');
      const t0 = tr[0].values;
      const xm = t0.extension / 100;
      return compact([
        qFactor('lab-hooke-a1', tr, c('force'), c('extension'), T`Below the elastic limit, extension is directly proportional to force: double the force and the extension doubles.`),
        qCompute('lab-hooke-a2', T`Use trial 1: a force of ${sig(t0.force)} N stretched the spring by ${sig(t0.extension)} cm. Calculate the spring constant in N/m.`, t0.force / xm, 'N/m', [T`k = F / x`, T`x = ${sig(t0.extension)} cm = ${sig(xm)} m`, T`k = ${sig(t0.force)} / ${sig(xm)} = ${sig(t0.force / xm)} N/m`], T`Every reading below the elastic limit gives the same k: that is what proportional means.`),
        qExtreme('lab-hooke-a3', tr, c('extension'), 'largest', T`The largest load stretches the spring the most.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['Below the elastic limit, extension is directly proportional to force, so F / x is constant', 'Extension does not depend on force', 'Extension halves when the force doubles', 'Every spring has the same spring constant'], answer: 0, explanation: 'Your F / x column stays the same for one spring: that constant is k. A stiffer spring has a larger k.' },
    assessment: [
      mcq('lab-hooke-s1', 'A spring with k = 40 N/m is stretched by 0.05 m. What force is needed?', ['2.0 N', '800 N', '0.00125 N', '40 N'], 'F = k x = 40 × 0.05 = 2.0 N.', 'Multiply k by x in metres.'),
      tf('lab-hooke-s2', 'After being stretched past its elastic limit, a spring returns exactly to its original length.', false, 'Past the elastic limit the spring is permanently deformed and stays longer.', 'What does “elastic limit” mean?'),
    ],
    relatedLessons: ['s-hooke'],
    tryThis: ['Switch to the stiff spring and repeat the same loads.', 'Find the load at which the soft spring passes its elastic limit.'],
    uses: 'Spring balances, car suspensions and mattresses are designed with Hooke’s law, keeping their loads well below the elastic limit.',
  },
  // ───────────────────────── Energy and momentum ─────────────────────────
  {
    id: 'power',
    title: 'Mechanical Power',
    tagline: 'Lift a crate with a winch and measure the power.',
    category: 'Energy and Momentum',
    difficulty: 1,
    minutes: 8,
    color: '#ea580c',
    icon: 'Dumbbell',
    isNew: true,
    objective: 'Investigate how the power needed depends on the time taken to do the same work.',
    intro: [
      'Power is the rate of doing work: P = W / t, measured in watts (1 W = 1 J/s). Lifting a load through a height h takes work W = m g h, however quickly it is done.',
      'Doing the same work in half the time needs twice the power. That is why a lift that climbs quickly needs a more powerful motor than a slow one carrying the same load.',
    ],
    formulas: [
      { expr: 'W = m g h', meaning: 'work done lifting a mass' },
      { expr: 'P = W / t', meaning: 'power' },
      { expr: 'P = F v', meaning: 'power at a steady speed' },
    ],
    assumptions: ['The crate rises at a steady speed, so all the work goes into gravitational potential energy.', 'Friction and electrical losses in the winch are ignored: a real motor needs more input power.'],
    instructions: { change: 'Keep the mass and height the same. Change only the time taken.', observe: 'How fast the crate rises, and the power readout.', record: 'Let each lift finish, then record. Use at least three different times.', compare: 'The power for quick and slow lifts of the same crate.', conclude: 'How the power depends on the time for the same work.' },
    hypothesis: { prompt: 'The same crate is lifted the same height in half the time. The power needed…', options: ['doubles', 'halves', 'stays the same', 'becomes four times bigger'], answer: 0, explanation: 'P = W / t: the work is the same, so halving t doubles P.' },
    columns: [col('mass', 'Mass', 'kg', 0), col('height', 'Height', 'm', 0), col('time', 'Time', 's', 0), col('work', 'Work', 'J', 0), col('power', 'Power', 'W', 0)],
    vary: { key: 'time', label: 'time taken' },
    measure: { key: 'power', label: 'power' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('power');
      const t0 = tr[0].values;
      return compact([
        qFactor('lab-power-a1', tr, c('time'), c('power'), T`For the same work, power is inversely proportional to time: take twice as long and you need half the power.`),
        qCompute('lab-power-a2', T`Use trial 1: a ${sig(t0.mass)} kg crate was lifted ${sig(t0.height)} m in ${sig(t0.time)} s. Calculate the power. (g = 9.81 m/s²)`, (t0.mass * 9.81 * t0.height) / t0.time, 'W', [T`W = m g h = ${sig(t0.mass)} × 9.81 × ${sig(t0.height)} = ${sig(t0.mass * 9.81 * t0.height)} J`, T`P = W / t = ${sig(t0.mass * 9.81 * t0.height)} / ${sig(t0.time)}`, T`P = ${sig((t0.mass * 9.81 * t0.height) / t0.time)} W`], T`This matches the power in your table.`),
        qExtreme('lab-power-a3', tr, c('power'), 'largest', T`The quickest lift needs the most power.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['For the same work, power is inversely proportional to the time taken', 'Power does not depend on the time', 'A slower lift needs more power', 'Lifting slowly does less work'], answer: 0, explanation: 'W = mgh is the same in every trial and P = W / t, so the product P × t stays constant.' },
    assessment: [
      mcq('lab-power-s1', 'A 60 kg student climbs 3.0 m of stairs in 4.0 s. What is their useful power? (g = 9.8 m/s²)', ['441 W', '176 W', '1764 W', '45 W'], 'P = m g h / t = 60 × 9.8 × 3.0 / 4.0 = 441 W.', 'Find the work first.'),
      tf('lab-power-s2', 'Lifting a box slowly does less work than lifting it quickly through the same height.', false, 'The work mgh is the same either way; only the power is different.', 'Does time appear in W = mgh?'),
    ],
    relatedLessons: ['m-power', 'm-gpe'],
    tryThis: ['Double the mass and the time together: what happens to the power?', 'Find the shortest time that keeps the power below 1000 W for a 100 kg crate lifted 6 m.'],
    uses: 'Engineers rate lift motors, cranes and car engines by their power, so that loads can be moved as quickly as the job needs.',
  },
  // ───────────────────────── Statics and rotation ─────────────────────────
  {
    id: 'moments',
    title: 'Moments and Levers',
    tagline: 'Balance a beam by moving weights along it.',
    category: 'Statics and Rotation',
    difficulty: 1,
    minutes: 10,
    color: '#a16207',
    icon: 'Scale',
    isNew: true,
    objective: 'Find how the balancing distance of a weight depends on its size, using the principle of moments.',
    intro: [
      'The turning effect of a force is its moment: M = F d, where d is the perpendicular distance from the pivot. A larger force, or the same force further out, turns more.',
      'A beam balances when the clockwise moments equal the anticlockwise moments. So a small weight far from the pivot can balance a large weight close to it — the principle behind every lever.',
    ],
    formulas: [
      { expr: 'M = F d', meaning: 'moment of a force about the pivot' },
      { expr: 'W₁ d₁ = W₂ d₂', meaning: 'condition for balance (principle of moments)' },
      { expr: 'd₂ = W₁ d₁ / W₂', meaning: 'balancing distance for the weight W₂' },
    ],
    assumptions: ['The beam is light and pivoted at its centre, so its own weight has no moment.', 'Each weight acts at a single point at the distance shown.'],
    instructions: { change: 'Keep the left weight and distance fixed. Choose a right weight, then slide it until the beam balances.', observe: 'The tilt of the beam and the two moment readouts.', record: 'Record only when the beam is balanced. Use at least three different right weights.', compare: 'How the balancing distance changes as the right weight increases.', conclude: 'The relationship between the weight and its balancing distance.' },
    hypothesis: { prompt: 'The weight on the right is doubled. To balance the beam again, it must be…', options: ['moved to half the distance from the pivot', 'moved to twice the distance', 'left at the same distance', 'moved onto the pivot'], answer: 0, explanation: 'W₂ d₂ must equal the fixed W₁ d₁, so doubling W₂ halves d₂.' },
    columns: [col('w1', 'Left weight', 'N', 0), col('d1', 'Left distance', 'm', 2), col('w2', 'Right weight', 'N', 0), col('d2', 'Right distance', 'm', 2), col('m2', 'Clockwise moment', 'N·m', 2)],
    vary: { key: 'w2', label: 'right weight' },
    measure: { key: 'd2', label: 'balancing distance' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('moments');
      const t0 = tr[0].values;
      return compact([
        qFactor('lab-moments-a1', tr, c('w2'), c('d2'), T`At balance W₂ d₂ is fixed, so the balancing distance is inversely proportional to the weight.`),
        qCompute('lab-moments-a2', T`Use trial 1: ${sig(t0.w1)} N hangs ${sig(t0.d1)} m left of the pivot. Where must the ${sig(t0.w2)} N weight hang on the right?`, (t0.w1 * t0.d1) / t0.w2, 'm', [T`W₁ d₁ = W₂ d₂`, T`d₂ = ${sig(t0.w1)} × ${sig(t0.d1)} / ${sig(t0.w2)}`, T`d₂ = ${sig((t0.w1 * t0.d1) / t0.w2)} m`], T`The principle of moments predicts exactly the distance at which you balanced the beam.`),
        qExtreme('lab-moments-a3', tr, c('d2'), 'largest', T`The smallest weight has to hang furthest from the pivot.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['At balance the clockwise and anticlockwise moments are equal, so the balancing distance is inversely proportional to the weight', 'The beam balances whenever the two weights are equal, wherever they hang', 'A heavier weight must hang further from the pivot', 'Moments do not depend on distance'], answer: 0, explanation: 'Your clockwise-moment column is the same in every trial and equals W₁ d₁.' },
    assessment: [
      mcq('lab-moments-s1', 'A 400 N child sits 1.5 m from the pivot of a seesaw. Where must a 600 N adult sit to balance?', ['1.0 m from the pivot', '2.25 m from the pivot', '1.5 m from the pivot', '0.67 m from the pivot'], '600 × d = 400 × 1.5 = 600, so d = 1.0 m.', 'Make the two moments equal.'),
      tf('lab-moments-s2', 'A longer spanner makes a tight nut easier to undo because the same force gives a larger moment.', true, 'M = F d: a longer handle increases d.', 'Look at M = F d.'),
    ],
    relatedLessons: ['s-moments', 's-cw-acw', 's-levers'],
    tryThis: ['Put 6 N at 0.4 m on both sides — does it balance?', 'Find every position where a 12 N weight balances the left side.'],
    uses: 'Cranes, wheelbarrows, scissors and playground seesaws are all levers designed with the principle of moments.',
  },
  {
    id: 'stability',
    title: 'Centre of Mass and Stability',
    tagline: 'Tilt a block until it topples.',
    category: 'Statics and Rotation',
    difficulty: 2,
    minutes: 10,
    color: '#be185d',
    icon: 'Target',
    isNew: true,
    objective: 'Investigate how the width of an object’s base affects how far it can be tilted before it topples.',
    intro: [
      'An object topples when the vertical line through its centre of mass passes outside its base. Until then, its weight pulls it back onto its base.',
      'For a block of base width b with its centre of mass at height h, toppling starts when tan θ = (b / 2) / h. A wide base and a low centre of mass make an object stable.',
    ],
    formulas: [
      { expr: 'tan θ = (b / 2) / h', meaning: 'tipping angle of a uniform block' },
      { expr: 'M = W d', meaning: 'moment of the weight about the tipping edge' },
    ],
    assumptions: ['The block is uniform, so its centre of mass is at its centre.', 'Friction is large enough that the block topples before it can slide.'],
    instructions: { change: 'Keep the height of the centre of mass the same. Choose a base width.', observe: 'The dashed weight line: green while it falls inside the base, red once it is outside.', record: 'Tilt the platform slowly until the block topples, then record. Use at least three base widths.', compare: 'The tipping angles for narrow and wide bases.', conclude: 'How the base width affects stability.' },
    hypothesis: { prompt: 'A block’s base is made wider while its centre of mass stays at the same height. It can now be tilted…', options: ['further before it topples', 'less before it topples', 'exactly as far as before', 'any amount without toppling'], answer: 0, explanation: 'A wider base moves the tipping edge further from the weight line, so a larger tilt is needed: tan θ = (b / 2) / h grows.' },
    columns: [col('base', 'Base width', 'cm', 0), col('height', 'Centre of mass height', 'cm', 0), col('tipAngle', 'Toppled at', '°', 0), col('predicted', 'Predicted angle', '°', 1)],
    vary: { key: 'base', label: 'base width' },
    measure: { key: 'tipAngle', label: 'tipping angle' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('stability');
      const t0 = tr[0].values;
      const pred = deg(Math.atan(t0.base / 2 / t0.height));
      return compact([
        qExtreme('lab-stability-a1', tr, c('tipAngle'), 'largest', T`The widest base needs the largest tilt before it topples.`),
        qCompute('lab-stability-a2', T`Use trial 1: base ${sig(t0.base)} cm wide, centre of mass ${sig(t0.height)} cm high. Calculate the tipping angle.`, pred, '°', [T`tan θ = (b / 2) / h`, T`tan θ = ${sig(t0.base / 2)} / ${sig(t0.height)} = ${sig(t0.base / 2 / t0.height)}`, T`θ = ${sig(pred)}°`], T`The block toppled at the first whole degree past this angle — the model and your measurement agree.`),
        mcq('lab-stability-a3', T`Compare your measured and predicted angles. Why is each measured angle slightly larger?`, [T`The block only topples once the tilt has passed the predicted angle`, T`The model is wrong by a large amount`, T`Friction makes the block slide first`, T`The predicted angle ignores the base width`], T`The platform tilts in 1° steps, so toppling is detected at the first whole degree beyond the exact angle.`, T`Look at how the tilt slider moves.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['A wider base, or a lower centre of mass, lets an object tilt further before it topples', 'The base width has no effect on stability', 'Narrow objects are always more stable', 'Objects topple whenever their centre of mass is above the base'], answer: 0, explanation: 'Toppling begins when the weight line passes the edge of the base; a wider base moves that edge further away.' },
    assessment: [
      mcq('lab-stability-s1', 'Why do racing cars have wide wheelbases and low bodies?', ['A wide base and a low centre of mass make them hard to tip over in fast turns', 'To make them lighter', 'To reduce engine power', 'So that they can drive over bumps'], 'tan θ = (b / 2) / h is large when b is large and h is small.', 'Look at tan θ = (b / 2) / h.'),
      tf('lab-stability-s2', 'Loading heavy goods on the top shelf of a truck makes it more stable.', false, 'It raises the centre of mass, so the truck tips at a smaller angle.', 'What happens to h?'),
    ],
    relatedLessons: ['s-com', 's-stability'],
    tryThis: ['Raise the centre of mass to 80 cm: how much smaller is the tipping angle?', 'Find a base width and height that tip at exactly 45°.'],
    uses: 'Bus and lorry makers test how far vehicles can lean before they roll over, and tall furniture is given a wide base so that it cannot topple onto a child.',
  },
];

/** Column lookup used by the analysis builders. */
function colOf(id: string) {
  return (key: string) => V4_EXPERIMENTS.find((e) => e.id === id)!.columns.find((x) => x.key === key)!;
}
