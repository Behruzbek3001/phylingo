import type { ExperimentTrial, Question } from '../types';
import type { Column, ExperimentDef } from './types';
import { compact, qCompute, qExtreme, qFactor, sig } from './analysis';
import { T } from '../i18n/lang';
import { BALLOON, CHARGE_PER_RUB_NC, G, RAMP_M, SAMPLE_N0, SENSOR_CHARGE_NC, ROCKET_DRY_KG } from './benchPhysics';

const col = (key: string, label: string, unit: string, digits = 2, format?: Column['format']): Column => ({ key, label, unit, digits, format });
const mcq = (id: string, prompt: string, options: string[], explanation: string, hint: string): Question => ({ id, type: 'mcq', prompt, options, answer: 0, explanation, hint });
const tf = (id: string, prompt: string, answer: boolean, explanation: string, hint: string): Question => ({ id, type: 'truefalse', prompt, answer, explanation, hint });
const C = (id: string) => (key: string) => V7_EXPERIMENTS.find((e) => e.id === id)!.columns.find((x) => x.key === key)!;
const sameAs = (tr: ExperimentTrial[], keys: string[]) => tr.filter((x) => keys.every((k) => x.values[k] === tr[0].values[k]));

/**
 * v7 laboratory: core labs for lessons that had no fitting experiment (two charged balloons,
 * timing a ball on a ramp, radioactive decay, a rocket's Δv) and two extension studies for
 * Electric Charge (a charge sensor for Plus, the force–distance exponent for Pro). Every analysis
 * question is computed from the student's own recorded trials.
 */
export const V7_EXPERIMENTS: ExperimentDef[] = [
  {
    id: 'balloons',
    title: 'Two Charged Balloons',
    tagline: 'Rub two balloons on hair and watch them push apart.',
    category: 'Electricity',
    difficulty: 1,
    minutes: 10,
    color: '#ec4899',
    icon: 'Zap',
    isNew: true,
    objective: 'Charge two balloons the same way and find how their separation and the push between them change with the charge.',
    intro: [
      'Rubbing a balloon on hair moves electrons from the hair onto the balloon, so the balloon becomes negatively charged. Two balloons charged the same way carry charges of the same sign, so they push each other apart.',
      'Here two identical balloons hang from one hook on threads 80 cm long. Each rub moves about 20 nC onto a balloon. The more they are charged, the further apart they settle, where the electric push balances the pull of gravity.',
    ],
    formulas: [
      { expr: 'F = k q² / d²', meaning: 'the push between two equal charges a distance d apart' },
      { expr: 'F = m g tan θ', meaning: 'the push that holds a thread at angle θ from the vertical' },
      { expr: 'F × d² = k q²', meaning: 'stays the same for a given charge' },
    ],
    assumptions: ['Each rub moves the same charge, about 20 nC, onto each balloon, and the balloons do not lose charge to the air.', 'Each balloon has a mass of 4.0 g and acts like a small charged sphere.'],
    instructions: {
      change: 'Rub both balloons the same number of times. Change only the number of rubs.',
      observe: 'How far apart the balloons settle and the angle of each thread.',
      record: 'Record the separation and the angle for at least three different numbers of rubs.',
      compare: 'How the separation and the push change when the charge doubles.',
      conclude: 'Whether like charges attract or repel, and how the push depends on the charge.',
    },
    hypothesis: { prompt: 'Two balloons are charged the same way and brought close together. What will they do?', options: ['Push each other apart', 'Pull together and touch', 'Nothing: charges only affect hair', 'Spin around each other'], answer: 0, explanation: 'Both balloons gain electrons, so they carry the same sign of charge, and like charges repel.' },
    columns: [col('rubs', 'Rubs on each balloon', '', 0), col('charge', 'Charge on each balloon', 'nC', 0), col('separation', 'Separation of the centres', 'cm', 1), col('angle', 'Angle of each thread', '°', 2), col('force', 'Push between the balloons', 'mN', 3), col('fd2', 'F × d²', 'mN·cm²', 0)],
    vary: { key: 'rubs', label: 'number of rubs' },
    measure: { key: 'separation', label: 'separation' },
    minTrials: 3,
    trialRule: { test: (v) => v.rubs > 0, message: 'Rub the balloons at least once: uncharged balloons just hang straight down.' },
    analysis: (tr) => {
      const c = C('balloons');
      const t0 = tr[0].values;
      const F = BALLOON.massKg * G * Math.tan((t0.angle * Math.PI) / 180) * 1000;
      return compact([
        qExtreme('lab-balloons-a1', tr, c('separation'), 'largest', T`The balloons with the most charge push each other hardest, so they settle furthest apart.`),
        qCompute(
          'lab-balloons-a2',
          T`Use trial 1: each thread hangs at ${sig(t0.angle)}° and each balloon has a mass of 4.0 g. Calculate the push between the balloons, F = m g tan θ, in mN.`,
          F,
          'mN',
          [T`F = m g tan θ`, T`F = 0.0040 × 9.81 × tan ${sig(t0.angle)}°`, T`F = ${sig(F / 1000)} N = ${sig(F)} mN`],
          T`The sideways push must balance the sideways part of the thread’s pull.`,
          0.04,
        ),
        qFactor('lab-balloons-a3', tr, c('charge'), c('fd2'), T`F × d² = k q², so doubling the charge on each balloon makes F × d² four times larger.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['Like charges repel, and more charge gives a bigger push, so the balloons settle further apart', 'Like charges attract, so more charge pulls the balloons closer', 'The separation does not depend on the charge', 'The balloons only move apart because the threads stretch'], answer: 0, explanation: 'Your separation and push columns both grow with the number of rubs, and F × d² grows as the charge squared.' },
    assessment: [
      mcq('lab-balloons-s1', 'A balloon rubbed on hair sticks to a wall. Why?', ['Its charge pulls the opposite charges in the wall closer, so it is attracted', 'The wall is positively charged all the time', 'Rubbing makes the balloon sticky', 'Gravity pulls it sideways'], 'The charged balloon shifts charges in the wall: the nearer side becomes oppositely charged, and attraction wins.', 'Think about what the balloon’s charge does to the charges in the wall.'),
      tf('lab-balloons-s2', 'If one balloon was rubbed on hair and the other on a silk scarf that gives it the opposite charge, they would attract.', true, 'Unlike charges attract.', 'Compare the signs of the two charges.'),
    ],
    relatedLessons: ['e-charge', 'e-attract', 'e-charge-transfer', 'e-conductors', 'e-coulomb'],
    tryThis: ['Rub only once, then eight times: how many times further apart do the balloons settle?', 'Look at the F × d² column: does it grow in step with the charge, or faster?'],
    uses: 'The same push and pull between charges sorts recycled plastics, holds toner on paper in laser printers and makes dust cling to screens.',
  },
  {
    id: 'ramp-timing',
    title: 'Timing a Ball on a Ramp',
    tagline: 'Time the same run three times and report a fair result.',
    category: 'Motion',
    difficulty: 1,
    minutes: 10,
    color: '#0ea5e9',
    icon: 'Ruler',
    isNew: true,
    objective: 'Time a ball rolling down a ramp three times at each angle, report the mean and its spread, and find how the time depends on the angle.',
    intro: [
      'No measurement is exact. When you start and stop a stopwatch by hand, your reaction time adds a small random error, so three timings of the same run are rarely identical.',
      'Physicists repeat a measurement, report the mean as the best value and use half the range (the biggest minus the smallest, divided by two) as a simple estimate of the uncertainty. Here a ball rolls 1.20 m down a ramp whose angle you can change.',
    ],
    formulas: [
      { expr: 'mean = (t₁ + t₂ + t₃) / 3', meaning: 'the best value from three timings' },
      { expr: 'uncertainty ≈ (t_max − t_min) / 2', meaning: 'half the range of the timings' },
    ],
    assumptions: ['The ball rolls without slipping, and the ramp is the same length every time.', 'The scatter in the timings comes from starting and stopping the stopwatch by hand.'],
    instructions: {
      change: 'Change only the angle of the ramp.',
      observe: 'The three stopwatch readings for the same run.',
      record: 'Time three runs at each angle, then record them. Use at least three angles.',
      compare: 'How the mean time changes as the ramp gets steeper, and how big the spread is.',
      conclude: 'Why you repeat a measurement, and how the time depends on the angle.',
    },
    hypothesis: { prompt: 'You time the same run three times by hand. What will you see?', options: ['Three slightly different times, so you take the mean', 'Exactly the same time three times', 'Times that keep getting longer', 'Times that differ by several seconds'], answer: 0, explanation: 'Reaction time varies a little every time, so hand timings scatter by a few hundredths of a second.' },
    columns: [col('angle', 'Ramp angle', '°', 0), col('t1', 'Time 1', 's', 2), col('t2', 'Time 2', 's', 2), col('t3', 'Time 3', 's', 2), col('mean', 'Mean time', 's', 2), col('spread', 'Half the range', 's', 2)],
    vary: { key: 'angle', label: 'ramp angle' },
    measure: { key: 'mean', label: 'mean time' },
    minTrials: 3,
    analysis: (tr) => {
      const c = C('ramp-timing');
      const t0 = tr[0].values;
      const mean = (t0.t1 + t0.t2 + t0.t3) / 3;
      const half = (Math.max(t0.t1, t0.t2, t0.t3) - Math.min(t0.t1, t0.t2, t0.t3)) / 2;
      return compact([
        qCompute('lab-ramp-timing-a1', T`Use trial 1: the three times were ${sig(t0.t1)} s, ${sig(t0.t2)} s and ${sig(t0.t3)} s. Calculate the mean time in s.`, mean, 's', [T`mean = (${sig(t0.t1)} + ${sig(t0.t2)} + ${sig(t0.t3)}) / 3`, T`mean = ${sig(mean, 4)} s`], T`The mean is the best single value from repeated timings.`, 0.01),
        half > 0 ? qCompute('lab-ramp-timing-a2', T`Use trial 1 again. Estimate the uncertainty as half the range of the three times, in s.`, half, 's', [T`range = ${sig(Math.max(t0.t1, t0.t2, t0.t3))} − ${sig(Math.min(t0.t1, t0.t2, t0.t3))} s`, T`half the range = ${sig(half)} s`], T`Report the result as mean ± half the range.`, 0.05) : null,
        qExtreme('lab-ramp-timing-a3', tr, c('mean'), 'smallest', T`On the steepest ramp the ball speeds up fastest, so it takes the shortest time.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['Repeated timings scatter a little, so the mean is the best value; a steeper ramp gives a shorter time', 'One timing is enough because a stopwatch is exact', 'The time does not depend on the angle', 'A steeper ramp gives a longer time'], answer: 0, explanation: 'Your three times differ by a few hundredths of a second at every angle, and the mean time falls as the angle grows.' },
    assessment: [
      mcq('lab-ramp-timing-s1', 'Three timings are 2.31 s, 2.27 s and 2.35 s. How should you report the result?', ['2.31 ± 0.04 s', '2.27 s', '2.3100 ± 0.0001 s', '6.93 s'], 'Mean = 2.31 s; half the range = (2.35 − 2.27) / 2 = 0.04 s.', 'Take the mean, then half the range.'),
      tf('lab-ramp-timing-s2', 'Timing ten runs instead of three usually gives a more reliable mean.', true, 'Random errors partly cancel out when more readings are averaged.', 'Think about what happens to random errors when you average many readings.'),
    ],
    relatedLessons: ['f-intro', 'f-observe', 'f-hypothesis', 'f-quantities', 'f-measuring', 'f-measurement', 'f-uncertainty', 'f-sigfigs'],
    tryThis: ['Press Time again at the same angle: do you get the same three numbers?', 'At which angle is the spread biggest compared with the mean time?'],
    uses: 'Sports timing, medical tests and every scientific measurement report a best value with its uncertainty, so others know how far to trust it.',
  },
  {
    id: 'half-life',
    title: 'Radioactive Half-Life',
    tagline: 'Watch a sample of 1000 nuclei decay and find its half-life.',
    category: 'Atoms and Nuclei',
    difficulty: 2,
    minutes: 10,
    color: '#84cc16',
    icon: 'Atom',
    isNew: true,
    objective: 'Count how many of 1000 unstable nuclei are left after different times and find the half-life from your own counts.',
    intro: [
      'An unstable nucleus decays at a random moment: nobody can say when one particular nucleus will decay. But in a large sample the same fraction decays in each equal stretch of time.',
      'The half-life is the time for half of the nuclei that are left to decay. After one half-life half remain, after two half-lives a quarter, after three an eighth. Choose an isotope, let time run and count the nuclei that are left.',
    ],
    formulas: [
      { expr: 'N = N₀ × (1/2)^(t / T½)', meaning: 'the number of nuclei left after a time t' },
      { expr: 'N / N₀', meaning: 'the fraction still left' },
    ],
    assumptions: ['The sample starts with exactly 1000 nuclei of one isotope.', 'Each nucleus decays at random, independently of the others.'],
    instructions: {
      change: 'Keep the same isotope. Change only the time that has passed.',
      observe: 'How many nuclei are still undecayed.',
      record: 'Record the number left at at least three different times.',
      compare: 'How the number left changes over equal stretches of time.',
      conclude: 'What the half-life of your isotope is.',
    },
    hypothesis: { prompt: 'A sample has a half-life of 20 s. About how much is left after 40 s?', options: ['A quarter', 'Half', 'None', 'Three quarters'], answer: 0, explanation: '40 s is two half-lives: half of a half is a quarter.' },
    columns: [col('halfLife', 'Half-life of the isotope', 's', 0), col('time', 'Time passed', 's', 0), col('left', 'Nuclei left', '', 0), col('fraction', 'Fraction left N / N₀', '', 3)],
    vary: { key: 'time', label: 'time passed' },
    measure: { key: 'left', label: 'nuclei left' },
    minTrials: 3,
    analysis: (tr) => {
      const c = C('half-life');
      const same = sameAs(tr, ['halfLife']);
      const t0 = same.find((x) => x.values.time > 0)?.values ?? same[0].values;
      return compact([
        qCompute('lab-half-life-a1', T`Use your trial at ${sig(t0.time)} s: ${sig(t0.left)} of 1000 nuclei were left. What fraction was left?`, t0.left / SAMPLE_N0, '', [T`N / N₀ = ${sig(t0.left)} / 1000 = ${sig(t0.left / SAMPLE_N0)}`], T`A fraction of 0.5 means one half-life has passed; 0.25 means two.`, 0.02),
        qExtreme('lab-half-life-a2', same, c('left'), 'smallest', T`The longer you wait, the fewer nuclei are left: decay never runs backwards.`),
        mcq('lab-half-life-a3', T`Your isotope’s half-life is ${sig(same[0].values.halfLife)} s. About how many of the 1000 nuclei should be left after ${sig(2 * same[0].values.halfLife)} s?`, [T`about 250`, T`about 500`, T`about 0`, T`about 125`], T`Two half-lives leave 1000 × ½ × ½ = 250; random decay makes the count close to this, not exact.`, T`Count how many half-lives fit into the time.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['In each half-life about half of the remaining nuclei decay, so the number left falls by equal fractions in equal times', 'The same number of nuclei decays every second', 'All nuclei decay after two half-lives', 'The number left does not change with time'], answer: 0, explanation: 'Your counts fall to about 500, 250 and 125 after one, two and three half-lives: equal fractions, not equal numbers.' },
    assessment: [
      mcq('lab-half-life-s1', 'A source has a half-life of 6 hours. What fraction is left after one day?', ['1/16', '1/4', '1/8', '1/24'], '24 h is four half-lives: (1/2)⁴ = 1/16.', 'How many 6-hour periods fit into 24 hours?'),
      tf('lab-half-life-s2', 'You can predict exactly when one particular nucleus will decay.', false, 'Decay is random for each nucleus; only the behaviour of a large sample is predictable.', 'Is the half-life about one nucleus or many?'),
    ],
    relatedLessons: ['a-nuclear', 'a-half-life', 'a-isotopes'],
    tryThis: ['Switch to Isotope B: how much longer does it take to fall to 500?', 'Record the count at 0, 1, 2 and 3 half-lives: how close are you to 1000, 500, 250 and 125?'],
    uses: 'Half-lives date ancient objects with carbon-14, decide how long medical tracers stay in the body and how long nuclear waste must be stored.',
  },
  {
    id: 'rocket',
    title: 'Rocket Fuel and Δv',
    tagline: 'Load fuel into a rocket and measure the speed it can gain.',
    category: 'Gravitation and Space',
    difficulty: 2,
    minutes: 10,
    color: '#f97316',
    icon: 'Rocket',
    isNew: true,
    objective: 'Find how the change in speed a rocket can make (its Δv) depends on the mass of fuel it carries.',
    intro: [
      'A rocket pushes hot exhaust backwards and the exhaust pushes the rocket forwards. The total change in speed it can make by burning all its fuel is called Δv. It depends on the exhaust speed and on how much of the rocket’s starting mass is fuel.',
      'Tsiolkovsky’s rocket equation gives Δv = vₑ ln(m₀ / m_f), where m₀ is the mass with fuel and m_f the mass when the fuel is gone. Because of the logarithm, doubling the fuel does not double the Δv. Here the empty rocket has a mass of 1000 kg.',
    ],
    formulas: [
      { expr: 'Δv = vₑ ln(m₀ / m_f)', meaning: 'the rocket equation' },
      { expr: 'm₀ = m_f + m_fuel', meaning: 'starting mass = empty mass + fuel' },
    ],
    assumptions: ['The rocket is far from any planet, so gravity and air resistance do not slow it.', 'The engine’s exhaust speed stays the same while it burns.'],
    instructions: {
      change: 'Keep the same engine. Change only the mass of fuel.',
      observe: 'The Δv the rocket gains after burning all its fuel.',
      record: 'Record Δv for at least three different fuel masses.',
      compare: 'What happens to Δv when the fuel mass doubles.',
      conclude: 'How Δv depends on the fuel, and why rockets use stages.',
    },
    hypothesis: { prompt: 'A rocket’s fuel is doubled. Its Δv…', options: ['grows, but less than twice', 'exactly doubles', 'stays the same', 'more than doubles'], answer: 0, explanation: 'Δv grows with the logarithm of the mass ratio, and extra fuel must also lift the fuel above it.' },
    columns: [col('ve', 'Exhaust speed vₑ', 'm/s', 0), col('fuel', 'Fuel mass', 'kg', 0), col('ratio', 'Mass ratio m₀ / m_f', '', 2), col('dv', 'Δv', 'm/s', 0)],
    vary: { key: 'fuel', label: 'fuel mass' },
    measure: { key: 'dv', label: 'Δv' },
    minTrials: 3,
    trialRule: { test: (v) => v.fuel > 0, message: 'Load some fuel first: with no fuel the rocket cannot change its speed.' },
    analysis: (tr) => {
      const c = C('rocket');
      const same = sameAs(tr, ['ve']);
      const t0 = same[0].values;
      const dv = t0.ve * Math.log((ROCKET_DRY_KG + t0.fuel) / ROCKET_DRY_KG);
      return compact([
        qFactor('lab-rocket-a1', same, c('fuel'), c('dv'), T`Δv grows with the logarithm of the mass ratio, so doubling the fuel gives less than twice the Δv.`),
        qCompute('lab-rocket-a2', T`Use trial 1: vₑ = ${sig(t0.ve)} m/s, an empty mass of 1000 kg and ${sig(t0.fuel)} kg of fuel. Calculate Δv in m/s.`, dv, 'm/s', [T`m₀ / m_f = (1000 + ${sig(t0.fuel)}) / 1000 = ${sig(t0.ratio)}`, T`Δv = ${sig(t0.ve)} × ln ${sig(t0.ratio)} = ${sig(dv)} m/s`], T`ln is the natural logarithm (the ln key on a calculator).`),
        qExtreme('lab-rocket-a3', same, c('dv'), 'largest', T`The most fuel gives the largest Δv, but each extra kilogram adds less than the one before.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['More fuel gives more Δv, but doubling the fuel gives less than twice the Δv', 'Δv is proportional to the fuel mass', 'Δv does not depend on the fuel', 'A faster exhaust gives a smaller Δv'], answer: 0, explanation: 'Your Δv column grows with fuel, but the factor is always less than the fuel’s factor: that is the logarithm in the rocket equation.' },
    assessment: [
      mcq('lab-rocket-s1', 'Why do rockets drop empty fuel tanks during the flight?', ['So the engines no longer have to speed up dead mass, which raises the mass ratio of the next stage', 'To make the rocket look smaller', 'Because empty tanks are dangerous', 'To slow down for landing'], 'Dropping dry mass lets the remaining fuel give a much bigger Δv.', 'Look at m_f in the rocket equation.'),
      tf('lab-rocket-s2', 'An engine with a faster exhaust gives more Δv from the same fuel.', true, 'Δv is proportional to vₑ.', 'Look at the factor in front of the logarithm.'),
    ],
    relatedLessons: ['x-thrust', 'x-rocket-momentum', 'x-launch', 'x-deltav', 'x-stages'],
    tryThis: ['Switch to the hydrogen engine: how much more Δv do you get from the same fuel?', 'Find the fuel mass that gives a mass ratio of e ≈ 2.72: what is Δv then?'],
    uses: 'Mission planners add up the Δv needed for each step of a trip, such as reaching orbit or going to the Moon, and choose engines and stages to deliver it.',
  },
  {
    id: 'charge-sensor',
    title: 'Charge Sensor: Charge per Rub',
    tagline: 'Measure the charge each rub moves onto a balloon.',
    category: 'Electricity',
    difficulty: 2,
    minutes: 10,
    color: '#db2777',
    icon: 'BatteryCharging',
    isNew: true,
    tier: 'plus',
    extensionOf: ['e-charge', 'e-charge-transfer', 'e-conductors'],
    objective: 'Use a Faraday pail and a charge sensor to measure how much charge each rub moves onto a balloon.',
    intro: [
      'A Faraday pail is a metal can on an insulating stand, connected to a charge sensor (a coulombmeter). When a charged balloon is lowered into the pail, the sensor reads the balloon’s charge without the charge having to jump across.',
      'Rub the balloon a chosen number of times, lower it into the pail and read the charge. If every rub moves the same amount, the charge is proportional to the number of rubs, and the charge per rub is the gradient of your graph.',
    ],
    formulas: [
      { expr: 'Q = n × q₁', meaning: 'total charge after n rubs, if each rub moves q₁' },
      { expr: 'q₁ = Q / n', meaning: 'charge per rub' },
    ],
    assumptions: ['The pail is earthed and reset to zero between readings.', 'The balloon loses no charge between rubbing and the reading.'],
    instructions: {
      change: 'Change only the number of rubs.',
      observe: 'The charge sensor reading.',
      record: 'Record the charge for at least three different numbers of rubs.',
      compare: 'What happens to the charge when the number of rubs doubles.',
      conclude: 'How much charge one rub moves.',
    },
    hypothesis: { prompt: 'Rubbing a balloon twice as many times gives…', options: ['about twice the charge', 'the same charge', 'four times the charge', 'half the charge'], answer: 0, explanation: 'If each rub moves the same charge, the total is proportional to the number of rubs.' },
    columns: [col('rubs', 'Number of rubs', '', 0), col('charge', 'Charge on the sensor', 'nC', 1), col('perRub', 'Charge per rub', 'nC', 2)],
    vary: { key: 'rubs', label: 'number of rubs' },
    measure: { key: 'charge', label: 'charge' },
    minTrials: 3,
    analysis: (tr) => {
      const c = C('charge-sensor');
      const t0 = tr[0].values;
      return compact([
        qCompute('lab-charge-sensor-a1', T`Use trial 1: after ${sig(t0.rubs)} rubs the sensor read ${sig(t0.charge)} nC. Calculate the charge per rub in nC.`, t0.charge / t0.rubs, 'nC', [T`q₁ = Q / n = ${sig(t0.charge)} / ${sig(t0.rubs)} = ${sig(t0.charge / t0.rubs)} nC`], T`About ${CHARGE_PER_RUB_NC} nC per rub; small differences are measurement scatter.`),
        qFactor('lab-charge-sensor-a2', tr, c('rubs'), c('charge'), T`The charge is proportional to the number of rubs, so its factor matches the rubs’ factor.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['The charge is proportional to the number of rubs, so each rub moves about the same charge', 'The charge does not depend on the number of rubs', 'Each rub moves more charge than the one before', 'Rubbing removes charge from the balloon'], answer: 0, explanation: 'Your charge-per-rub column is nearly constant, about 20 nC.' },
    assessment: [mcq('lab-charge-sensor-s1', 'Why is the balloon lowered into the pail instead of touched to a plate?', ['The pail collects the reading without charge having to jump, so none is lost to the air', 'The pail adds charge', 'A plate would be too heavy', 'It makes the balloon lighter'], 'Inside a closed metal can the induced charge equals the balloon’s charge.', 'Think about where the charge could escape.'),
      tf('lab-charge-sensor-s2', 'If the graph of charge against rubs is a straight line through the origin, every rub moves the same charge.', true, 'Proportional means a constant charge per rub, which is the gradient.', 'What does a straight line through the origin mean?'),
    ],
    relatedLessons: ['e-charge', 'e-charge-transfer', 'e-conductors'],
    tryThis: ['Plot charge against rubs: does the line pass through zero?'],
    uses: 'Charge sensors check how much static builds up on packaging, fuel hoses and electronics in factories.',
  },
  {
    id: 'coulomb-exponent',
    title: 'Force and Distance: Finding the Power',
    tagline: 'Measure the force at several distances and find n in F ∝ 1/rⁿ.',
    category: 'Electricity',
    difficulty: 3,
    minutes: 15,
    color: '#be185d',
    icon: 'ChartLine',
    isNew: true,
    tier: 'pro',
    extensionOf: ['e-charge', 'e-coulomb'],
    objective: 'Measure the force between two 40 nC spheres at several distances and work out the power n in F ∝ 1/rⁿ from your own data.',
    intro: [
      'Suppose you did not know Coulomb’s law. If F ∝ 1/rⁿ, then the ratio of two forces is F₁ / F₂ = (r₂ / r₁)ⁿ. Taking logarithms gives n = ln(F₁ / F₂) / ln(r₂ / r₁).',
      'A force sensor reads the push between two equal 40 nC spheres to a thousandth of a millinewton, with about 1 % scatter. Measure at distances far apart to get the most reliable value of n.',
    ],
    formulas: [
      { expr: 'n = ln(F₁ / F₂) / ln(r₂ / r₁)', meaning: 'the power from two measurements' },
      { expr: 'ln F = −n ln r + constant', meaning: 'a straight line of gradient −n on a log–log graph' },
    ],
    assumptions: ['Both spheres keep a charge of 40 nC.', 'The spheres are small compared with the distance between them.'],
    instructions: {
      change: 'Change only the distance between the centres.',
      observe: 'The force sensor reading.',
      record: 'Record the force at at least three distances, spread as widely as you can.',
      compare: 'The ratio of forces against the ratio of distances.',
      conclude: 'The value of n, and how close it is to a whole number.',
    },
    hypothesis: { prompt: 'Which value of n do you expect for the electric force?', options: ['2', '1', '3', '0'], answer: 0, explanation: 'Coulomb’s law is an inverse-square law.' },
    columns: [col('distance', 'Distance between centres', 'cm', 1), col('force', 'Force', 'mN', 3), col('lnr', 'ln r', '', 3), col('lnF', 'ln F', '', 3)],
    vary: { key: 'distance', label: 'distance' },
    measure: { key: 'force', label: 'force' },
    minTrials: 3,
    analysis: (tr) => {
      const rows = [...tr].sort((a, b) => a.values.distance - b.values.distance);
      const a = rows[0].values;
      const b = rows[rows.length - 1].values;
      const n = Math.log(a.force / b.force) / Math.log(b.distance / a.distance);
      return compact([
        b.distance > a.distance
          ? qCompute(
              'lab-coulomb-exponent-a1',
              T`Use your closest and furthest trials: ${sig(a.force)} mN at ${sig(a.distance)} cm and ${sig(b.force)} mN at ${sig(b.distance)} cm. Calculate n = ln(F₁ / F₂) / ln(r₂ / r₁).`,
              n,
              '',
              [T`F₁ / F₂ = ${sig(a.force / b.force)}`, T`r₂ / r₁ = ${sig(b.distance / a.distance)}`, T`n = ln ${sig(a.force / b.force)} / ln ${sig(b.distance / a.distance)} = ${sig(n)}`],
              T`n comes out close to 2: the electric force is an inverse-square force.`,
              0.03,
            )
          : null,
        qExtreme('lab-coulomb-exponent-a2', tr, C('coulomb-exponent')('force'), 'largest', T`The closest spheres feel by far the largest force: with n = 2, a third of the distance gives nine times the force.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['n is close to 2, so the force falls with the square of the distance', 'n is close to 1', 'n is close to 3', 'The force does not depend on the distance'], answer: 0, explanation: 'Measurement scatter makes your n slightly different from 2, but far closer to 2 than to 1 or 3.' },
    assessment: [tf('lab-coulomb-exponent-s1', 'Measuring at distances far apart gives a more reliable value of n than measuring at two nearby distances.', true, 'A 1 % scatter matters less when the ratio of forces is large.', 'Compare a 1 % error with a small ratio and with a large ratio.'),
      mcq('lab-coulomb-exponent-s2', 'On a graph of ln F against ln r, what is the gradient for an inverse-square force?', ['−2', '2', '−1', '1/2'], 'ln F = −2 ln r + constant, a straight line of gradient −2.', 'Take the logarithm of F = A / r².'),
    ],
    relatedLessons: ['e-charge', 'e-coulomb'],
    tryThis: ['Use the two closest distances only: how far from 2 is n now?'],
    uses: 'The same log–log method finds the power in any law of the form y ∝ xⁿ, from planetary orbits to animal metabolism.',
  },
];

/** Constants the sims display (kept with the experiments that state them). */
export const V7_FACTS = { rampM: RAMP_M, sensorChargeNC: SENSOR_CHARGE_NC };
