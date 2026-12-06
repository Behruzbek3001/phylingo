import type { Question } from '../types';
import { extractQuestion, injectQuestion, type ProjectPack } from '../i18n/content/pack';

/**
 * Engineering projects: the "Create" part of PhyLingo. Each one is a design brief that has to be
 * worked through with a simulation, design calculations and a final assessment. A project is
 * complete only when every required step is done and the assessment is passed.
 */
export type ProjectStep =
  | { id: string; kind: 'read'; text: string; lessonId: string }
  | { id: string; kind: 'lab'; text: string; simId: string }
  /** revealAfter: a task whose wording contains the answer of an earlier task stays hidden until that task has a saved attempt. */
  | { id: string; kind: 'task'; text: string; question: Question; revealAfter?: string };

export interface Project {
  id: string;
  title: string;
  tagline: string;
  level: 1 | 2 | 3 | 4;
  minutes: number;
  icon: string;
  color: string;
  brief: string[];
  objectives: string[];
  steps: ProjectStep[];
  assessment: Question[];
}

const num = (id: string, prompt: string, answer: number, unit: string, steps: string[], explanation: string, hint: string, tolerance = 0.02): Question => ({ id, type: 'numeric', prompt, answer, unit, steps, explanation, hint, tolerance });
const mcq = (id: string, prompt: string, options: string[], explanation: string, hint: string): Question => ({ id, type: 'mcq', prompt, options, answer: 0, explanation, hint });
const tf = (id: string, prompt: string, answer: boolean, explanation: string, hint: string): Question => ({ id, type: 'truefalse', prompt, answer, explanation, hint });

export const PROJECTS: Project[] = [
  {
    id: 'pj-launcher',
    title: 'Design a Water-Balloon Launcher',
    tagline: 'Hit a target 40 m away, first time.',
    level: 2,
    minutes: 25,
    icon: 'Target',
    color: '#2563eb',
    brief: ['Your team must land a water balloon on a target 40 m away across level ground. The launcher’s angle and speed can both be set, but you only get one shot.', 'Use projectile motion to choose the settings, check that the shot clears an obstacle, and work out what would change somewhere with different gravity.'],
    objectives: ['Choose a launch speed for a required range', 'Find the time of flight and the height of the path', 'Judge how the real launch will differ from the ideal one'],
    steps: [
      { id: 'pj-launcher-s1', kind: 'read', text: 'Study how a projectile’s two motions combine.', lessonId: 'm-projectile' },
      { id: 'pj-launcher-s2', kind: 'lab', text: 'Complete the Projectile Motion experiment to see how range depends on angle.', simId: 'projectile' },
      { id: 'pj-launcher-s3', kind: 'task', text: 'Choose the launch speed.', question: num('pj-launcher-t1', 'The launcher is set to 45°. What launch speed is needed to land exactly 40 m away on level ground? (g = 9.8 m/s²)', 19.8, 'm/s', ['At 45°, sin 2θ = 1, so R = v² / g', 'v² = R · g = 40 × 9.8 = 392 m²/s²', 'v = √392 ≈ 19.8 m/s'], 'At 45° the range is v² / g, so v = √(40 × 9.8) ≈ 19.8 m/s.', 'At 45° the range formula simplifies to R = v² / g.') },
      { id: 'pj-launcher-s4', kind: 'task', text: 'Find how long the balloon is in the air.', question: num('pj-launcher-t2', 'With a launch speed of 19.8 m/s at 45° (sin 45° = 0.707), how long is the balloon in the air?', 2.86, 's', ['t = 2v sin θ / g', 't = 2 × 19.8 × 0.707 / 9.8', 't ≈ 2.86 s'], 'The vertical component is 19.8 × 0.707 = 14.0 m/s; the balloon takes 1.43 s to rise and the same to fall.', 'Use the vertical component of the velocity.') },
      { id: 'pj-launcher-s5', kind: 'task', text: 'Check the obstacle.', question: mcq('pj-launcher-t3', 'A fence 3 m high stands halfway to the target. The balloon reaches its greatest height there: v² sin²θ / 2g. Does the shot clear the fence?', ['Yes — the balloon is about 10 m high at that point', 'No — it is only about 2 m high there', 'Only just — it is about 3 m high there', 'It cannot be worked out'], 'Greatest height = 392 × 0.5 / (2 × 9.8) = 10 m, far above a 3 m fence.', 'sin² 45° = 0.5.') },
    ],
    assessment: [
      mcq('pj-launcher-a1', 'The target is moved to 30 m, but the launcher still fires at 19.8 m/s. Which launch angles will hit it?', ['About 24° or about 66°', 'Only 45°', 'Only about 37°', 'No angle will work'], 'sin 2θ = Rg / v² = 30 × 9.8 / 392 = 0.75, so 2θ = 48.6° or 131.4°. Two angles that add up to 90° give the same range.', 'Find sin 2θ first. There are two angles with that sine.'),
      tf('pj-launcher-a2', 'Because of air resistance, the real balloon will land short of the calculated range.', true, 'Drag removes energy throughout the flight, so the balloon travels less far than the ideal model predicts. A good engineer adds a margin.', 'Does drag help or hinder the balloon?'),
      num('pj-launcher-a3', 'The same launch (19.8 m/s at 45°) is repeated on the Moon, where g = 1.6 m/s². How far does the balloon travel?', 245, 'm', ['R = v² / g at 45°', 'R = 392 / 1.6', 'R = 245 m'], 'Range is inversely proportional to g, so weaker gravity gives a much longer flight.', 'v² is still 392 m²/s².'),
      mcq('pj-launcher-a4', 'For a 45° launch, which single change increases the range the most?', ['Doubling the launch speed', 'Doubling the mass of the balloon', 'Raising the angle to 60°', 'Halving the launch speed'], 'R = v² / g: doubling v multiplies the range by four. Mass does not appear, and 60° gives less range than 45°.', 'Which quantity is squared in the range formula?'),
    ],
  },
  {
    id: 'pj-clock',
    title: 'Build a Pendulum Clock',
    tagline: 'Make a pendulum that ticks once a second.',
    level: 2,
    minutes: 20,
    icon: 'Clock',
    color: '#7c3aed',
    brief: ['A traditional clock uses a pendulum with a period of exactly 2 seconds: one "tick" each way. You are to design one.', 'Find the length it needs, predict what happens if the clock is taken somewhere with different gravity, and decide how to adjust a clock that runs slow.'],
    objectives: ['Calculate the length of a pendulum for a required period', 'Predict how gravity changes the period', 'Decide how to correct a clock'],
    steps: [
      { id: 'pj-clock-s1', kind: 'read', text: 'Review oscillations and what sets their period.', lessonId: 'w-shm' },
      { id: 'pj-clock-s2', kind: 'lab', text: 'Complete the Pendulum experiment and see how the period depends on length.', simId: 'pendulum' },
      { id: 'pj-clock-s3', kind: 'task', text: 'Choose the length.', question: num('pj-clock-t1', 'A simple pendulum has period T = 2π√(L / g). What length gives a period of 2.0 s on Earth? (g = 9.8 m/s²)', 0.993, 'm', ['T = 2π√(L / g), so L = g T² / 4π²', 'L = 9.8 × 2.0² / (4 × 9.87)', 'L = 39.2 / 39.5 ≈ 0.993 m'], 'A "seconds pendulum" is almost exactly one metre long — which is how the metre was nearly defined.', 'Rearrange for L: square both sides first.') },
      { id: 'pj-clock-s4', kind: 'task', text: 'Take the clock to the Moon.', revealAfter: 'pj-clock-t1', question: num('pj-clock-t2', 'The same 0.993 m pendulum is taken to the Moon, where g = 1.6 m/s². What is its period there?', 4.95, 's', ['T = 2π√(L / g)', 'L / g = 0.993 / 1.6 = 0.621 s²', 'T = 2π × 0.788 ≈ 4.95 s'], 'Weaker gravity pulls the bob back more gently, so each swing takes about two and a half times longer.', 'Only g changes.') },
      { id: 'pj-clock-s5', kind: 'task', text: 'Correct a slow clock.', question: mcq('pj-clock-t3', 'Your clock loses time: its period is slightly too long. What should you do?', ['Shorten the pendulum a little', 'Lengthen the pendulum a little', 'Use a heavier bob', 'Give it a bigger push'], 'T is proportional to √L, so a shorter pendulum has a shorter period. Mass and (small) amplitude do not change the period.', 'Which quantities appear in T = 2π√(L / g)?') },
    ],
    assessment: [
      tf('pj-clock-a1', 'Replacing the bob with a heavier one changes the period of the pendulum.', false, 'Mass does not appear in T = 2π√(L / g). A heavier bob feels a larger force but is also harder to accelerate.', 'Is there an m in the formula?'),
      mcq('pj-clock-a2', 'To halve the period of a pendulum, its length must be made…', ['One quarter as long', 'Half as long', 'Twice as long', 'Four times as long'], 'T ∝ √L. Halving T needs √L to halve, so L must fall to one quarter.', 'The length sits under a square root.'),
      num('pj-clock-a3', 'How many complete swings does a pendulum with a period of 2.0 s make in one hour?', 1800, 'swings', ['One hour = 3600 s', 'Number of swings = 3600 / 2.0', '= 1800'], 'Each complete swing takes 2.0 s, so 3600 s holds 1800 of them.', 'Divide the time by the period.', 0.001),
      mcq('pj-clock-a4', 'For small swings, what happens to the period if the amplitude is doubled?', ['It stays almost exactly the same', 'It doubles', 'It halves', 'It becomes four times longer'], 'For small angles the period does not depend on amplitude — the property that makes pendulums good timekeepers.', 'Is amplitude in the formula?'),
    ],
  },
  {
    id: 'pj-rocket',
    title: 'Plan a Rocket’s Delta-v Budget',
    tagline: 'Decide whether your launcher can reach orbit.',
    level: 4,
    minutes: 30,
    icon: 'Rocket',
    color: '#1e3a8a',
    brief: ['You are designing a small launcher. Reaching low Earth orbit needs a total Δv of about 9400 m/s, including the losses to gravity and air resistance.', 'Work out what one stage can do, decide whether that is enough, and see what staging changes.'],
    objectives: ['Convert specific impulse to exhaust velocity', 'Apply the rocket equation to one and two stages', 'Check thrust against weight at lift-off'],
    steps: [
      { id: 'pj-rocket-s1', kind: 'read', text: 'Study thrust and lift-off.', lessonId: 'x-thrust' },
      { id: 'pj-rocket-s2', kind: 'read', text: 'Study the rocket equation.', lessonId: 'x-deltav' },
      { id: 'pj-rocket-s3', kind: 'task', text: 'Find the exhaust velocity.', question: num('pj-rocket-t1', 'Your engine has a specific impulse of 350 s. What is its exhaust velocity? (g₀ = 9.8 m/s²)', 3430, 'm/s', ['Isp = vₑ / g₀, so vₑ = Isp × g₀', 'vₑ = 350 × 9.8', 'vₑ = 3430 m/s'], 'Specific impulse in seconds times g₀ gives the exhaust velocity.', 'Multiply the specific impulse by g₀.') },
      { id: 'pj-rocket-s4', kind: 'task', text: 'Test a single stage.', question: num('pj-rocket-t2', 'A single stage has a full mass of 50 t and an empty mass of 5 t. With vₑ = 3430 m/s, what Δv can it deliver?', 7898, 'm/s', ['Δv = vₑ · ln(m₀ / m₁)', 'Mass ratio = 50 / 5 = 10, and ln 10 = 2.303', 'Δv = 3430 × 2.303 ≈ 7900 m/s'], 'Even with 90% of its mass as propellant, one stage gives about 7900 m/s — short of the 9400 m/s required.', 'The mass ratio is 10.') },
      { id: 'pj-rocket-s5', kind: 'task', text: 'Try two stages.', question: num('pj-rocket-t3', 'Instead, use two stages with the same engine, each with a mass ratio of 4. What is the total Δv?', 9510, 'm/s', ['Each stage: Δv = 3430 × ln 4 = 3430 × 1.386 ≈ 4755 m/s', 'Total = 2 × 4755', 'Total ≈ 9510 m/s'], 'The Δv of the stages add. Two modest stages beat one extreme one — and they are far easier to build.', 'Work out one stage, then double it.') },
    ],
    assessment: [
      mcq('pj-rocket-a1', 'Orbit needs 9400 m/s. Which design reaches it?', ['The two-stage rocket (about 9510 m/s)', 'The single stage (about 7900 m/s)', 'Both of them', 'Neither of them'], 'Only the two-stage design exceeds 9400 m/s, and only by a small margin.', 'Compare each Δv with 9400 m/s.'),
      tf('pj-rocket-a2', 'Doubling the propellant carried by a stage doubles its Δv.', false, 'Δv depends on the logarithm of the mass ratio, so each extra tonne of propellant adds less than the one before.', 'Think about what a logarithm does.'),
      num('pj-rocket-a3', 'At lift-off the rocket has a mass of 50 t (50 000 kg) and a thrust of 650 000 N. What is its thrust-to-weight ratio? (g = 9.8 m/s²)', 1.33, '', ['Weight = 50 000 × 9.8 = 490 000 N', 'Ratio = 650 000 / 490 000', 'Ratio ≈ 1.33'], 'The ratio is above 1, so the rocket lifts off, with an initial acceleration of about 0.33 g.', 'Find the weight first.'),
      mcq('pj-rocket-a4', 'Which change raises a stage’s Δv in direct proportion?', ['A higher exhaust velocity', 'More propellant', 'A larger payload', 'A wider rocket'], 'Δv = vₑ ln(m₀ / m₁): Δv is directly proportional to vₑ, but only logarithmic in the mass ratio. A larger payload makes it worse.', 'Which quantity sits outside the logarithm?'),
    ],
  },
  {
    id: 'pj-satellite',
    title: 'Choose an Orbit for a Satellite',
    tagline: 'Match the orbit to the mission.',
    level: 3,
    minutes: 25,
    icon: 'Orbit',
    color: '#0891b2',
    brief: ['A small Earth-observation satellite is to fly in a circular orbit 630 km above the surface: 7.0 × 10⁶ m from the Earth’s centre.', 'Find the speed it needs and how long each orbit takes, then decide which kind of orbit a different mission would need.'],
    objectives: ['Calculate the speed and period of a circular orbit', 'Use T² ∝ r³', 'Choose an orbit to suit a mission'],
    steps: [
      { id: 'pj-satellite-s1', kind: 'read', text: 'Review how gravity holds a satellite in orbit.', lessonId: 'a-orbits' },
      { id: 'pj-satellite-s2', kind: 'lab', text: 'Complete the Orbital Mechanics experiment: launch satellites into circles, ellipses and escape paths.', simId: 'orbit' },
      { id: 'pj-satellite-s3', kind: 'task', text: 'Find the orbital speed.', question: num('pj-satellite-t1', 'What speed does a satellite need for a circular orbit at r = 7.0 × 10⁶ m? (GM = 3.99 × 10¹⁴ m³/s²)', 7550, 'm/s', ['v = √(GM / r)', 'GM / r = 3.99 × 10¹⁴ / 7.0 × 10⁶ = 5.70 × 10⁷ m²/s²', 'v = √(5.70 × 10⁷) ≈ 7550 m/s'], 'About 7.55 km/s — slightly slower than the 7.9 km/s needed right at the surface, because the orbit is higher.', 'Divide GM by r, then take the square root.') },
      { id: 'pj-satellite-s4', kind: 'task', text: 'Find the period.', question: num('pj-satellite-t2', 'How long does one orbit take, in minutes? (Circumference 2πr at 7550 m/s.)', 97.1, 'min', ['T = 2πr / v = 2π × 7.0 × 10⁶ / 7550', 'T ≈ 5826 s', 'T = 5826 / 60 ≈ 97.1 min'], 'About 97 minutes, so the satellite passes overhead roughly 15 times a day.', 'Find the time in seconds, then divide by 60.') },
      { id: 'pj-satellite-s5', kind: 'task', text: 'Pick an orbit for a different mission.', question: mcq('pj-satellite-t3', 'A broadcasting satellite must stay above one city on the equator all the time. Which orbit does it need?', ['A geostationary orbit, 35 786 km above the equator', 'The same low orbit, 630 km up', 'An orbit over the poles', 'Any orbit, if its engine runs continuously'], 'Only at that height does the orbital period equal one rotation of the Earth, so the satellite keeps pace with the ground.', 'Its period must match the Earth’s rotation.') },
    ],
    assessment: [
      tf('pj-satellite-a1', 'A satellite in a higher circular orbit moves faster than one in a lower orbit.', false, 'v = √(GM / r): the larger the radius, the lower the speed. Higher satellites are slower and take longer.', 'Where is r in v = √(GM / r)?'),
      num('pj-satellite-a2', 'The radius of an orbit is made 4 times larger. By what factor does the period increase?', 8, '×', ['T² ∝ r³', 'r³ becomes 4³ = 64 times larger', 'T becomes √64 = 8 times longer'], 'Kepler’s third law: the period grows faster than the radius.', 'Cube the factor, then take the square root.', 0.001),
      mcq('pj-satellite-a3', 'Why does a satellite not need its engine running to stay in orbit?', ['Gravity alone supplies the centripetal force; it is in continuous free fall', 'There is no gravity in orbit', 'Its solar panels push it along', 'The atmosphere holds it up'], 'In a vacuum nothing slows the satellite, and gravity bends its path into a closed orbit. Engines are needed only to change orbit.', 'What force acts on it, and what does that force do?'),
      mcq('pj-satellite-a4', 'The satellite’s speed is raised to √2 times its circular-orbit speed. What happens?', ['It escapes from the Earth', 'It moves to a slightly higher circular orbit', 'It falls back to the surface', 'Nothing changes'], 'Escape speed is √2 times the circular orbital speed at the same radius.', 'What is special about √2 times the orbital speed?'),
    ],
  },
  {
    id: 'pj-ramp',
    title: 'Test the Efficiency of a Loading Ramp',
    tagline: 'Find out where the energy goes.',
    level: 2,
    minutes: 20,
    icon: 'TrendingUp',
    color: '#d97706',
    brief: ['A warehouse uses a ramp 5.0 m long to raise crates 1.5 m onto a platform. Workers say it is easier than lifting, but the manager wants to know how much energy is wasted.', 'Compare the useful work with the work put in, find the efficiency, and suggest an improvement.'],
    objectives: ['Calculate useful work and work input', 'Calculate efficiency', 'Explain where the wasted energy goes'],
    steps: [
      { id: 'pj-ramp-s1', kind: 'read', text: 'Review work, energy and power.', lessonId: 'm-energy' },
      { id: 'pj-ramp-s2', kind: 'lab', text: 'Complete the Conservation of Energy experiment, then switch friction on and watch the energy bars.', simId: 'energy' },
      { id: 'pj-ramp-s3', kind: 'task', text: 'Find the useful work.', question: num('pj-ramp-t1', 'A 20 kg crate is raised through a height of 1.5 m. How much useful work is done? (g = 9.8 N/kg)', 294, 'J', ['Useful work = gain in potential energy = mgh', 'W = 20 × 9.8 × 1.5', 'W = 294 J'], 'The useful result is the crate’s gain in gravitational potential energy.', 'Use mgh.') },
      { id: 'pj-ramp-s4', kind: 'task', text: 'Find the work put in.', question: num('pj-ramp-t2', 'A worker pushes the crate 5.0 m up the ramp with a force of 80 N along the slope. How much work does the worker do?', 400, 'J', ['Work = force × distance moved along the force', 'W = 80 × 5.0', 'W = 400 J'], 'The push acts along the full 5.0 m of the ramp.', 'Multiply the force by the length of the ramp.') },
      { id: 'pj-ramp-s5', kind: 'task', text: 'Find the efficiency.', question: num('pj-ramp-t3', 'What is the efficiency of the ramp, as a percentage?', 73.5, '%', ['Efficiency = useful work / work input', '= 294 / 400 = 0.735', '= 73.5%'], '294 J of the 400 J put in ends up as useful potential energy.', 'Divide the useful work by the total work.') },
    ],
    assessment: [
      mcq('pj-ramp-a1', 'What happens to the 106 J that is not transferred usefully?', ['It heats the crate and the ramp, because of friction', 'It is destroyed', 'It becomes extra potential energy', 'It is stored in the worker’s muscles'], 'Work done against friction ends up as thermal energy. Energy is never destroyed.', 'What force acts against the motion?'),
      tf('pj-ramp-a2', 'A ramp reduces the amount of work needed to raise a load.', false, 'A ramp reduces the force, not the work: the smaller force acts over a longer distance. With friction the work needed actually increases.', 'Work = force × distance.'),
      num('pj-ramp-a3', 'Without friction, how large a force along the slope would be needed to push the crate up at steady speed?', 58.8, 'N', ['Without friction, work in = useful work = 294 J', 'F × 5.0 = 294', 'F = 58.8 N'], 'The ideal force is the useful work divided by the length of the ramp: about 59 N instead of the crate’s 196 N weight.', 'Without friction, the work put in equals mgh.'),
      mcq('pj-ramp-a4', 'Which change would raise the efficiency of the ramp the most?', ['Fitting rollers to cut friction', 'Making the ramp longer', 'Using heavier crates', 'Pushing faster'], 'The loss is caused by friction. Rollers turn sliding into rolling, which wastes far less energy.', 'What causes the loss?'),
    ],
  },
  {
    id: 'pj-lighting',
    title: 'Design an LED Lighting Circuit',
    tagline: 'Light three LEDs safely from one battery.',
    level: 3,
    minutes: 25,
    icon: 'Lightbulb',
    color: '#ca8a04',
    brief: ['You have a 9.0 V battery and three LEDs. Each LED works properly with 2.0 V across it and a current of 20 mA; much more current would destroy it.', 'Choose the protective resistor, check how much power is wasted, and decide how to connect three LEDs so that one failure does not put the others out.'],
    objectives: ['Choose a series resistor with Ohm’s law', 'Calculate the power wasted in a resistor', 'Compare series and parallel designs'],
    steps: [
      { id: 'pj-lighting-s1', kind: 'read', text: 'Review Ohm’s law and electrical power.', lessonId: 'e-ohm' },
      { id: 'pj-lighting-s2', kind: 'lab', text: 'Complete the Ohm’s Law experiment and build an I–V graph.', simId: 'ohm' },
      { id: 'pj-lighting-s3', kind: 'task', text: 'Choose the resistor.', question: num('pj-lighting-t1', 'One LED (2.0 V, 20 mA) is connected to the 9.0 V battery through a series resistor. What resistance is needed?', 350, 'Ω', ['Voltage across the resistor = 9.0 − 2.0 = 7.0 V', 'Current = 20 mA = 0.020 A', 'R = V / I = 7.0 / 0.020 = 350 Ω'], 'The resistor must drop the 7.0 V that the LED does not use, at a current of 0.020 A.', 'Find the voltage left over for the resistor first.') },
      { id: 'pj-lighting-s4', kind: 'task', text: 'Check the wasted power.', question: num('pj-lighting-t2', 'How much power is wasted as heat in that 350 Ω resistor?', 0.14, 'W', ['P = V × I', 'P = 7.0 V × 0.020 A', 'P = 0.14 W'], '0.14 W is wasted in the resistor while only 0.04 W reaches the LED — a simple design, but not an efficient one.', 'Use the voltage across the resistor, not across the battery.') },
      { id: 'pj-lighting-s5', kind: 'task', text: 'Connect all three LEDs.', question: mcq('pj-lighting-t3', 'Each LED gets its own 350 Ω resistor, and the three branches are connected in parallel across the battery. What current does the battery supply?', ['60 mA', '20 mA', '6.7 mA', '180 mA'], 'Each parallel branch carries 20 mA, and branch currents add: 3 × 20 = 60 mA.', 'Currents in parallel branches add.') },
    ],
    assessment: [
      mcq('pj-lighting-a1', 'Why is the parallel design better than putting the three LEDs in one series chain?', ['If one LED fails, the others stay lit', 'It uses less current', 'It needs no resistors', 'The battery lasts longer'], 'In parallel each LED has its own complete path. In a series chain one failure breaks the circuit for all of them.', 'What happens to a series circuit when one component breaks?'),
      num('pj-lighting-a2', 'The battery can supply 500 mAh. For how many hours can it deliver 60 mA?', 8.33, 'h', ['Time = capacity / current', 't = 500 mAh / 60 mA', 't ≈ 8.33 h'], 'A capacity of 500 mAh means 500 mA for one hour, or 60 mA for 500 / 60 ≈ 8.3 hours.', 'Divide the capacity by the current.'),
      tf('pj-lighting-a3', 'Connecting an LED straight across the 9.0 V battery with no resistor is safe, because the LED only takes the current it needs.', false, 'An LED’s current rises very steeply with voltage. Without a resistor to limit it, the current would be far above 20 mA and the LED would burn out.', 'What limits the current in the circuit?'),
      mcq('pj-lighting-a4', 'You replace the 9.0 V battery with a 5.0 V supply. What series resistor now gives 20 mA through a 2.0 V LED?', ['150 Ω', '250 Ω', '350 Ω', '100 Ω'], 'The resistor must drop 5.0 − 2.0 = 3.0 V at 0.020 A: R = 3.0 / 0.020 = 150 Ω. Less is wasted than with the 9 V battery.', 'Find the voltage across the resistor first.'),
    ],
  },
];

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);
export const projectQuestions = (p: Project): Question[] => [...p.steps.flatMap((s) => (s.kind === 'task' ? [s.question] : [])), ...p.assessment];

export function extractProject(p: Project): ProjectPack {
  return { title: p.title, tagline: p.tagline, brief: [...p.brief], obj: [...p.objectives], steps: p.steps.map((s) => s.text), q: Object.fromEntries(projectQuestions(p).map((q) => [q.id, extractQuestion(q)])) };
}

export function injectProject(p: Project, pack: ProjectPack | undefined, en: ProjectPack) {
  p.title = pack?.title || en.title;
  p.tagline = pack?.tagline || en.tagline;
  p.brief = en.brief.map((x, i) => pack?.brief?.[i] || x);
  p.objectives = en.obj.map((x, i) => pack?.obj?.[i] || x);
  p.steps.forEach((s, i) => (s.text = pack?.steps?.[i] || en.steps[i]));
  for (const q of projectQuestions(p)) injectQuestion(q, pack?.q?.[q.id], en.q[q.id]);
}
