import type { ExperimentTrial, Question } from '../types';
import type { Column, ExperimentDef } from './types';
import { compact, qCompute, qExtreme, qFactor, sig } from './analysis';
import { T, tr as translate } from '../i18n/lang';

const col = (key: string, label: string, unit: string, digits = 2, format?: Column['format']): Column => ({ key, label, unit, digits, format });
const mcq = (id: string, prompt: string, options: string[], explanation: string, hint: string): Question => ({ id, type: 'mcq', prompt, options, answer: 0, explanation, hint });
const tf = (id: string, prompt: string, answer: boolean, explanation: string, hint: string): Question => ({ id, type: 'truefalse', prompt, answer, explanation, hint });
/** Trials that share the given values with the first trial, so a law is tested with everything else held constant. */
const sameAs = (tr: ExperimentTrial[], keys: string[]) => tr.filter((x) => keys.every((k) => x.values[k] === tr[0].values[k]));

/** Oscillations, waves, electricity and reflection experiments added in v4. */
export const V4B_EXPERIMENTS: ExperimentDef[] = [
  // ───────────────────────── Oscillations and Waves ─────────────────────────
  {
    id: 'mass-spring',
    title: 'Mass–Spring Oscillation',
    tagline: 'Time a mass bouncing on a spring.',
    category: 'Oscillations and Waves',
    difficulty: 2,
    minutes: 12,
    color: '#8b5cf6',
    icon: 'Activity',
    isNew: true,
    objective: 'Find how the period of a mass bouncing on a spring depends on the mass, and use your timings to find the spring constant.',
    intro: [
      'A mass on a spring oscillates up and down about its rest position. The time for one complete oscillation is the period T. For a spring that obeys Hooke’s law, T = 2π √(m / k): a heavier mass or a softer spring gives a longer period.',
      'The period does not depend on how far you pull the mass down, as long as the spring stays within its elastic limit. To time it accurately, count ten oscillations as the mass passes a fixed marker, then divide the total time by ten.',
    ],
    formulas: [
      { expr: 'T = 2π √(m / k)', meaning: 'period of a mass on a spring' },
      { expr: 'T = t₁₀ / 10', meaning: 'period from the time for ten oscillations' },
      { expr: 'k = 4π² m / T²', meaning: 'spring constant from a measured period' },
    ],
    assumptions: ['The spring is light and obeys Hooke’s law throughout the motion.', 'There is no air resistance or friction, so the oscillations do not die away.'],
    instructions: { change: 'Use one spring and change only the mass.', observe: 'The mass passing the red marker, and the stopwatch.', record: 'Release the mass and let the timer count ten oscillations, then record. Use at least three masses.', compare: 'How the period changes when the mass is four times larger.', conclude: 'How the period depends on the mass, and what this tells you about k.' },
    hypothesis: { prompt: 'The mass on a spring is made four times larger. What happens to the period?', options: ['It doubles', 'It becomes four times longer', 'It stays the same', 'It halves'], answer: 0, explanation: 'T = 2π √(m / k), so T is proportional to √m: four times the mass gives √4 = 2 times the period.' },
    columns: [col('mass', 'Mass', 'g', 0), col('k', 'Spring constant', 'N/m', 0), col('time10', 'Time for 10 oscillations', 's', 2), col('period', 'Period', 's', 3), col('periodSq', 'Period squared', 's²', 3)],
    vary: { key: 'mass', label: 'mass' },
    measure: { key: 'period', label: 'period' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('mass-spring');
      const t0 = tr[0].values;
      const m = t0.mass / 1000;
      return compact([
        qFactor('lab-mass-spring-a1', sameAs(tr, ['k']), c('mass'), c('period'), T`T = 2π √(m / k): the period is proportional to the square root of the mass, so four times the mass doubles the period.`),
        qCompute(
          'lab-mass-spring-a2',
          T`Use trial 1: a ${sig(t0.mass)} g mass made 10 oscillations in ${sig(t0.time10, 4)} s. Calculate the spring constant k in N/m.`,
          (4 * Math.PI ** 2 * m) / t0.period ** 2,
          'N/m',
          [T`T = ${sig(t0.time10, 4)} / 10 = ${sig(t0.period, 4)} s`, T`k = 4π² m / T²`, T`k = 4π² × ${sig(m)} / ${sig(t0.period, 4)}² = ${sig((4 * Math.PI ** 2 * m) / t0.period ** 2)} N/m`],
          T`This matches the spring constant of the spring you used.`,
        ),
        qExtreme('lab-mass-spring-a3', sameAs(tr, ['k']), c('period'), 'largest', T`On the same spring, the heaviest mass oscillates most slowly: it has the longest period.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['The period is proportional to the square root of the mass, so T² is proportional to m', 'The period is directly proportional to the mass', 'The period does not depend on the mass', 'A heavier mass oscillates faster'], answer: 0, explanation: 'Your T² column grows in step with the mass: T² = (4π² / k) m, a straight line through the origin.' },
    assessment: [
      mcq('lab-mass-spring-s1', 'A 0.50 kg mass on a spring has a period of 1.0 s. What is the spring constant? (Use π² ≈ 9.87.)', ['about 20 N/m', 'about 5 N/m', 'about 2 N/m', 'about 40 N/m'], 'k = 4π² m / T² = 4 × 9.87 × 0.50 / 1.0² ≈ 19.7 N/m.', 'Rearrange T = 2π √(m / k) for k.'),
      tf('lab-mass-spring-s2', 'Pulling the mass further down before you let go makes the period longer.', false, 'For a spring that obeys Hooke’s law the period is the same for any amplitude: the mass travels further but moves faster.', 'Look at T = 2π √(m / k): is the amplitude in it?'),
    ],
    relatedLessons: ['w-shm', 'w-shm-intro', 'w-period'],
    tryThis: ['Change the amplitude from 2 cm to 8 cm with the same mass: does the period change?', 'Use the stiff spring with the same masses: by what factor are the periods shorter?'],
    uses: 'Car suspension, the springs in a weighing scale and buildings that sway in an earthquake all oscillate like a mass on a spring; engineers choose k and m so that the period is safe and comfortable.',
  },
  {
    id: 'waves',
    title: 'Wave Properties in a Ripple Tank',
    tagline: 'Freeze water waves with a strobe and measure them.',
    category: 'Oscillations and Waves',
    difficulty: 2,
    minutes: 12,
    color: '#0ea5e9',
    icon: 'Waves',
    isNew: true,
    objective: 'Find how the wavelength of water waves depends on their frequency, and use v = f λ to find the wave speed.',
    intro: [
      'In a ripple tank a vibrating bar makes straight waves on shallow water. A light shining through the tank shows each crest as a bright line on the screen below. A strobe flashing at the wave frequency makes the pattern appear to stand still, so you can measure it with a ruler.',
      'The speed of a wave is set by the medium it travels through, here the depth of the water. The frequency is set by the source. Because v = f λ, at one depth a higher frequency must give a shorter wavelength.',
    ],
    formulas: [
      { expr: 'v = f λ', meaning: 'the wave equation' },
      { expr: 'λ = L / n', meaning: 'wavelength from the length L of n whole waves' },
      { expr: 'T = 1 / f', meaning: 'period of the wave' },
    ],
    assumptions: ['At one depth every frequency travels at the same speed: 0.20 m/s at 5 mm and 0.30 m/s at 15 mm.', 'The strobe exactly matches the wave frequency, so the frozen pattern is the real pattern.'],
    instructions: { change: 'Keep the depth the same. Change only the frequency of the vibrating bar.', observe: 'The spacing of the bright lines (crests).', record: 'Freeze the waves, read the length of several waves on the ruler, then record. Use at least three frequencies.', compare: 'How the wavelength changes when the frequency doubles.', conclude: 'How the wavelength depends on the frequency, and whether the speed changes.' },
    hypothesis: { prompt: 'The vibrating bar is made to vibrate twice as fast, at the same water depth. The wavelength…', options: ['halves', 'doubles', 'stays the same', 'becomes four times shorter'], answer: 0, explanation: 'The speed is fixed by the depth, so λ = v / f: doubling f halves λ.' },
    columns: [col('frequency', 'Frequency', 'Hz', 0), col('depth', 'Water depth', 'mm', 0), col('waves', 'Waves measured', '', 0), col('span', 'Length measured', 'cm', 1), col('wavelength', 'Wavelength', 'cm', 2), col('speed', 'Speed f λ', 'm/s', 3)],
    vary: { key: 'frequency', label: 'frequency' },
    measure: { key: 'wavelength', label: 'wavelength' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('waves');
      const t0 = tr[0].values;
      const lm = t0.wavelength / 100;
      return compact([
        qFactor('lab-waves-a1', sameAs(tr, ['depth']), c('frequency'), c('wavelength'), T`At one depth the wave speed is fixed, so the wavelength is inversely proportional to the frequency: double f and λ halves.`),
        qCompute(
          'lab-waves-a2',
          T`Use trial 1: at ${sig(t0.frequency)} Hz, ${sig(t0.waves)} waves measured ${sig(t0.span)} cm. Calculate the wave speed in m/s.`,
          t0.frequency * lm,
          'm/s',
          [T`λ = ${sig(t0.span)} / ${sig(t0.waves)} = ${sig(t0.wavelength)} cm = ${sig(lm)} m`, T`v = f λ`, T`v = ${sig(t0.frequency)} × ${sig(lm)} = ${sig(t0.frequency * lm)} m/s`],
          T`Every trial at this depth gives the same speed: changing the frequency changes the wavelength, not the speed.`,
        ),
        qExtreme('lab-waves-a3', sameAs(tr, ['depth']), c('wavelength'), 'smallest', T`At the same depth, the highest frequency gives the shortest wavelength.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['At one depth the wave speed stays the same, so the wavelength is inversely proportional to the frequency', 'The wavelength is directly proportional to the frequency', 'Increasing the frequency makes the waves travel faster', 'The wavelength does not depend on the frequency'], answer: 0, explanation: 'Your f λ column is the same for every frequency at one depth: the medium sets the speed, the source sets the frequency.' },
    assessment: [
      mcq('lab-waves-s1', 'Water waves of frequency 4.0 Hz have a wavelength of 6.0 cm. What is their speed?', ['0.24 m/s', '0.67 m/s', '24 m/s', '1.5 m/s'], 'v = f λ = 4.0 × 0.060 = 0.24 m/s.', 'Convert the wavelength to metres first.'),
      tf('lab-waves-s2', 'When waves pass from deep water into shallow water, their frequency changes.', false, 'The frequency is set by the source and stays the same; the speed and wavelength both decrease in shallower water.', 'What sets the frequency of a wave?'),
    ],
    relatedLessons: ['w-speed', 'w-frequency', 'w-properties'],
    tryThis: ['Keep the frequency at 6 Hz and switch between the two depths: what happens to the wavelength?', 'Find the frequency that gives a wavelength of exactly 2.5 cm in 15 mm of water.'],
    uses: 'Harbour designers use wave tanks to test breakwaters, and the same v = f λ links the frequency and wavelength of sound, radio and light.',
  },
  // ───────────────────────── Electricity ─────────────────────────
  {
    id: 'circuits',
    title: 'Series and Parallel Circuits',
    tagline: 'Add resistors in series or in parallel and watch the ammeter.',
    category: 'Electricity',
    difficulty: 2,
    minutes: 12,
    color: '#eab308',
    icon: 'Zap',
    isNew: true,
    objective: 'Find how the current from a battery changes as identical resistors are added in series and in parallel.',
    intro: [
      'In a series circuit there is only one path, so the same current flows through every component and the voltage of the battery is shared between them. The total resistance is the sum: R = R₁ + R₂ + …',
      'In a parallel circuit each branch is connected directly across the battery, so each branch gets the full voltage and the currents in the branches add up. Adding a branch gives the charge another path, so the total resistance goes down: 1 / R = 1 / R₁ + 1 / R₂ + …',
    ],
    formulas: [
      { expr: 'R = R₁ + R₂ + …', meaning: 'resistors in series' },
      { expr: '1 / R = 1 / R₁ + 1 / R₂ + …', meaning: 'resistors in parallel' },
      { expr: 'I = V / R', meaning: 'current from the battery' },
    ],
    assumptions: ['The 6.0 V battery is ideal: it has no internal resistance.', 'The ammeter and voltmeter do not change the current or the voltage they measure.'],
    instructions: { change: 'Choose one arrangement and change the number of resistors.', observe: 'The ammeter, the voltmeter and the current in each branch.', record: 'Record 1 to 4 resistors in one arrangement, then switch and repeat. Use at least three numbers of resistors.', compare: 'How the current changes when you double the number of resistors in each arrangement.', conclude: 'Why adding resistors in series and in parallel has opposite effects.' },
    hypothesis: { prompt: 'A second identical resistor is connected in parallel with the first. The current from the battery…', options: ['doubles', 'halves', 'stays the same', 'becomes four times larger'], answer: 0, explanation: 'Each branch gets the full 6.0 V and carries the same current, so the total current doubles.' },
    columns: [col('arrangement', 'Arrangement', '', 0, (v) => translate(v ? 'Parallel' : 'Series')), col('n', 'Number of resistors', '', 0), col('rTotal', 'Total resistance', 'Ω', 1), col('current', 'Current from the battery', 'A', 3), col('vEach', 'Voltage across one resistor', 'V', 2)],
    vary: { key: 'n', label: 'number of resistors' },
    measure: { key: 'current', label: 'current' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('circuits');
      const t0 = tr[0].values;
      const par = t0.arrangement === 1;
      return compact([
        qFactor(
          'lab-circuits-a1',
          sameAs(tr, ['arrangement']),
          c('n'),
          c('current'),
          par ? T`In parallel every resistor gets the full battery voltage, so the current from the battery is proportional to the number of resistors.` : T`In series the resistances add, so the current is inversely proportional to the number of resistors.`,
        ),
        qCompute(
          'lab-circuits-a2',
          par ? T`Use trial 1: ${sig(t0.n)} resistors of 10 Ω in parallel across a 6.0 V battery. Calculate the current from the battery.` : T`Use trial 1: ${sig(t0.n)} resistors of 10 Ω in series with a 6.0 V battery. Calculate the current from the battery.`,
          t0.current,
          'A',
          [par ? T`1 / R = ${sig(t0.n)} / 10, so R = ${sig(t0.rTotal)} Ω` : T`R = ${sig(t0.n)} × 10 = ${sig(t0.rTotal)} Ω`, T`I = V / R = 6.0 / ${sig(t0.rTotal)} = ${sig(t0.current)} A`],
          T`This matches the ammeter reading.`,
        ),
        qExtreme('lab-circuits-a3', tr, c('current'), 'largest', T`The largest current flows when the total resistance is smallest.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['Adding resistors in series increases the total resistance and reduces the current; adding them in parallel reduces the total resistance and increases the current', 'Adding any resistor always reduces the current', 'The arrangement makes no difference to the current', 'Adding resistors in parallel increases the total resistance'], answer: 0, explanation: 'In series the charge must pass through every resistor; in parallel each new branch is an extra path for it.' },
    assessment: [
      mcq('lab-circuits-s1', 'Two 6 Ω resistors are connected in parallel. What is their combined resistance?', ['3 Ω', '12 Ω', '6 Ω', '36 Ω'], '1 / R = 1/6 + 1/6 = 2/6, so R = 3 Ω.', 'Add the reciprocals.'),
      tf('lab-circuits-s2', 'The lights in a house are wired in parallel so that each one gets the full mains voltage and can be switched on its own.', true, 'Each parallel branch is connected straight across the supply, so switching one branch off does not affect the others.', 'Think about what happens if one bulb in a series string fails.'),
    ],
    relatedLessons: ['e-circuits', 'e-parallel', 'e-equivalent'],
    tryThis: ['Compare 4 resistors in series with 4 in parallel: by what factor do the currents differ?', 'Watch the voltmeter as you add resistors in series: how is the 6.0 V shared?'],
    uses: 'House wiring puts sockets and lights in parallel so each gets the full voltage; series connections are used in fuses, switches and strings of decorative lights.',
  },
  {
    id: 'charges',
    title: 'Electric Charges and Forces',
    tagline: 'Measure the force between two charged spheres.',
    category: 'Electricity',
    difficulty: 3,
    minutes: 12,
    color: '#ef4444',
    icon: 'Atom',
    isNew: true,
    objective: 'Find how the force between two charged spheres depends on the distance between them.',
    intro: [
      'Like charges repel and unlike charges attract. The size of the force between two small charged spheres is given by Coulomb’s law: F = k q₁ q₂ / r², where r is the distance between their centres and k = 8.99 × 10⁹ N·m²/C².',
      'This is an inverse-square law, like gravity: double the distance and the force falls to a quarter. A sensitive force sensor under one sphere measures forces of a few millinewtons.',
    ],
    formulas: [
      { expr: 'F = k q₁ q₂ / r²', meaning: 'Coulomb’s law' },
      { expr: 'F r² = k q₁ q₂', meaning: 'stays the same if only r changes' },
    ],
    assumptions: ['The spheres are small enough to act like point charges, and they do not lose charge to the air.', 'Nothing else nearby is charged.'],
    instructions: { change: 'Keep both charges the same. Change only the distance between the centres.', observe: 'The force sensor reading.', record: 'Record the force at each distance. Use at least three distances.', compare: 'How the force changes when the distance doubles.', conclude: 'How the force depends on the distance, and what the F × r² column shows.' },
    hypothesis: { prompt: 'The distance between two charged spheres is doubled. The force between them…', options: ['falls to a quarter', 'halves', 'stays the same', 'doubles'], answer: 0, explanation: 'F ∝ 1 / r², so doubling r divides F by 2² = 4.' },
    columns: [col('distance', 'Distance between centres', 'cm', 0), col('q1', 'Charge q₁', 'nC', 0), col('q2', 'Charge q₂', 'nC', 0), col('force', 'Force', 'mN', 3), col('fr2', 'F × r²', 'mN·cm²', 3)],
    vary: { key: 'distance', label: 'distance between the centres' },
    measure: { key: 'force', label: 'force' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('charges');
      const t0 = tr[0].values;
      const F = (8.99e9 * t0.q1 * 1e-9 * Math.abs(t0.q2) * 1e-9) / (t0.distance / 100) ** 2;
      return compact([
        qFactor('lab-charges-a1', sameAs(tr, ['q1', 'q2']), c('distance'), c('force'), T`Coulomb’s law is an inverse-square law: double the distance and the force falls to a quarter.`),
        qCompute(
          'lab-charges-a2',
          T`Use trial 1: q₁ = ${sig(t0.q1)} nC, q₂ = ${sig(Math.abs(t0.q2))} nC and r = ${sig(t0.distance)} cm. Calculate the size of the force in mN.`,
          F * 1000,
          'mN',
          [T`F = k q₁ q₂ / r²`, T`F = 8.99 × 10⁹ × ${sig(t0.q1)} × 10⁻⁹ × ${sig(Math.abs(t0.q2))} × 10⁻⁹ / ${sig(t0.distance / 100)}²`, T`F = ${sig(F)} N = ${sig(F * 1000)} mN`],
          T`This matches the force sensor reading.`,
        ),
        qExtreme('lab-charges-a3', sameAs(tr, ['q1', 'q2']), c('force'), 'largest', T`With the same charges, the spheres that are closest together feel the largest force.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['The force is inversely proportional to the square of the distance, so F × r² stays the same', 'The force is inversely proportional to the distance', 'The force does not depend on the distance', 'The force increases as the spheres move apart'], answer: 0, explanation: 'Your F × r² column is constant for the same pair of charges: that constant is k q₁ q₂.' },
    assessment: [
      mcq('lab-charges-s1', 'Two charges 3 cm apart repel with a force of 36 mN. What is the force when they are 6 cm apart?', ['9 mN', '18 mN', '72 mN', '144 mN'], 'Doubling r divides F by 4: 36 / 4 = 9 mN.', 'F ∝ 1 / r².'),
      tf('lab-charges-s2', 'Doubling one of the charges doubles the force, as long as the distance stays the same.', true, 'F = k q₁ q₂ / r² is directly proportional to each charge.', 'Look at the top of Coulomb’s law.'),
    ],
    relatedLessons: ['e-coulomb', 'e-charge', 'e-field'],
    tryThis: ['Switch to unlike charges: does the size of the force change, or only its direction?', 'Double q₁ and double the distance together: what happens to the force?'],
    uses: 'Electrostatic forces are used in laser printers and photocopiers to place toner, in paint sprayers that wrap paint around car bodies, and in chimney filters that remove smoke particles.',
  },
  {
    id: 'wire-force',
    title: 'Magnetic Force on a Wire',
    tagline: 'Weigh the push on a current-carrying wire with a balance.',
    category: 'Electricity',
    difficulty: 3,
    minutes: 12,
    color: '#dc2626',
    icon: 'Magnet',
    isNew: true,
    objective: 'Find how the force on a wire in a magnetic field depends on the current, and use it to measure the field strength.',
    intro: [
      'A wire carrying a current across a magnetic field feels a force F = B I L, where B is the magnetic field strength, I the current and L the length of wire inside the field. The force is at right angles to both the wire and the field; Fleming’s left-hand rule gives its direction.',
      'In a current balance the magnet stands on a digital balance and the wire is clamped above it. When the wire is pushed up, the magnet is pushed down by an equal force (Newton’s third law), so the change in the balance reading measures the force: F = Δm × g.',
    ],
    formulas: [
      { expr: 'F = B I L', meaning: 'force on a wire at right angles to a field' },
      { expr: 'F = Δm g', meaning: 'force from the change in the balance reading' },
      { expr: 'B = F / (I L)', meaning: 'field strength from the measured force' },
    ],
    assumptions: ['The field between the magnets is uniform, 0.10 T, and zero outside the gap.', 'The wire is at right angles to the field, and the balance reads to 0.01 g.'],
    instructions: { change: 'Keep the number of magnet pairs the same. Change only the current.', observe: 'The change in the balance reading, and the direction of the force.', record: 'Record the reading for each current. Use at least three currents.', compare: 'How the force changes when the current doubles.', conclude: 'How the force depends on the current, and the value of B.' },
    hypothesis: { prompt: 'The current through the wire is doubled. The force on the wire…', options: ['doubles', 'stays the same', 'halves', 'becomes four times larger'], answer: 0, explanation: 'F = B I L: with B and L unchanged, F is proportional to I.' },
    columns: [col('current', 'Current', 'A', 1), col('length', 'Length of wire in the field', 'cm', 0), col('reading', 'Change in balance reading', 'g', 2), col('force', 'Force on the wire', 'mN', 2)],
    vary: { key: 'current', label: 'current' },
    measure: { key: 'force', label: 'force' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('wire-force');
      const k = Math.max(0, tr.findIndex((x) => x.values.current > 0));
      const tp = tr[k].values;
      const FN = (Math.abs(tp.reading) / 1000) * 9.81;
      const L = tp.length / 100;
      const B = tp.current > 0 ? FN / (tp.current * L) : 0;
      return compact([
        qFactor('lab-wire-force-a1', sameAs(tr, ['length']), c('current'), c('force'), T`F = B I L: with the same length of wire in the field, the force is proportional to the current.`),
        tp.current > 0
          ? qCompute(
              'lab-wire-force-a2',
              T`Use trial ${k + 1}: the reading changed by ${sig(Math.abs(tp.reading))} g with I = ${sig(tp.current)} A and L = ${sig(tp.length)} cm. Calculate the magnetic field strength B in tesla.`,
              B,
              'T',
              [T`F = Δm g = ${sig(Math.abs(tp.reading) / 1000)} kg × 9.81 = ${sig(FN)} N`, T`B = F / (I L)`, T`B = ${sig(FN)} / (${sig(tp.current)} × ${sig(L)}) = ${sig(B)} T`],
              T`The field between these magnets is 0.10 T; any small difference comes from the balance reading only to 0.01 g.`,
              0.04,
            )
          : null,
        qExtreme('lab-wire-force-a3', sameAs(tr, ['length']), c('force'), 'largest', T`With the same length of wire in the field, the largest current gives the largest force.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['The force on the wire is directly proportional to the current, and reversing the current reverses the force', 'The force does not depend on the current', 'The force is proportional to the square of the current', 'Reversing the current does not change the force'], answer: 0, explanation: 'Your force column grows in step with the current: F / I = B L is constant for one length of wire.' },
    assessment: [
      mcq('lab-wire-force-s1', 'A 5.0 cm length of wire carries 3.0 A at right angles to a 0.20 T field. What is the force on it?', ['0.030 N', '3.0 N', '0.30 N', '30 N'], 'F = B I L = 0.20 × 3.0 × 0.050 = 0.030 N.', 'Convert the length to metres.'),
      tf('lab-wire-force-s2', 'A wire carrying a current parallel to a magnetic field feels no force.', true, 'F = B I L sin θ, and sin 0° = 0: only the part of the current across the field feels a force.', 'Think about the angle between the current and the field.'),
    ],
    relatedLessons: ['e-wire-force', 'e-magnetic-fields', 'a-em'],
    tryThis: ['Reverse the current: what happens to the balance reading, and why?', 'Keep I = 4 A and compare one, two and three magnet pairs.'],
    uses: 'Electric motors, loudspeakers and the read heads of old hard drives all rely on the force on a current in a magnetic field.',
  },
  // ───────────────────────── Optics ─────────────────────────
  {
    id: 'reflection',
    title: 'Reflection from a Plane Mirror',
    tagline: 'Shine a ray box at a mirror on a protractor.',
    category: 'Optics',
    difficulty: 1,
    minutes: 8,
    color: '#f59e0b',
    icon: 'Lightbulb',
    isNew: true,
    objective: 'Find how the angle of reflection depends on the angle of incidence for a plane mirror.',
    intro: [
      'When a ray of light hits a mirror, both angles are measured from the normal: a line at 90° to the mirror at the point where the ray hits it. The angle of incidence i is between the incoming ray and the normal; the angle of reflection r is between the reflected ray and the normal.',
      'A smooth mirror sends a parallel beam off in one direction (specular reflection). A rough surface such as paper scatters it in all directions (diffuse reflection), which is why you can see paper from any angle but see yourself only in a mirror.',
    ],
    formulas: [
      { expr: 'r = i', meaning: 'the law of reflection' },
      { expr: 'angle between the rays = i + r = 2i', meaning: 'how far the ray is turned' },
    ],
    assumptions: ['The mirror is flat and smooth, and the ray is narrow.', 'You read the protractor to the nearest degree.'],
    instructions: { change: 'Change only the angle of incidence.', observe: 'Where the reflected ray crosses the protractor.', record: 'Record the angle of reflection for each angle of incidence. Use at least three angles.', compare: 'The angle of reflection with the angle of incidence in each row.', conclude: 'The rule that links the two angles.' },
    hypothesis: { prompt: 'A ray hits a plane mirror at 40° to the normal. The reflected ray leaves at…', options: ['40° to the normal', '50° to the normal', '80° to the normal', '20° to the normal'], answer: 0, explanation: 'The law of reflection: the angle of reflection equals the angle of incidence.' },
    columns: [col('incidence', 'Angle of incidence', '°', 0), col('reflection', 'Angle of reflection', '°', 0), col('between', 'Angle between the rays', '°', 0)],
    vary: { key: 'incidence', label: 'angle of incidence' },
    measure: { key: 'reflection', label: 'angle of reflection' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('reflection');
      const t0 = tr[0].values;
      return compact([
        qFactor('lab-reflection-a1', tr, c('incidence'), c('reflection'), T`The angle of reflection always equals the angle of incidence, so doubling i doubles r.`),
        qCompute('lab-reflection-a2', T`Use trial 1: the ray hit the mirror at ${sig(t0.incidence)}° to the normal. What is the angle between the incoming and reflected rays?`, 2 * t0.incidence, '°', [T`r = i = ${sig(t0.incidence)}°`, T`angle between the rays = i + r = ${sig(2 * t0.incidence)}°`], T`The normal splits the angle between the two rays exactly in half.`),
        qExtreme('lab-reflection-a3', tr, c('between'), 'largest', T`The larger the angle of incidence, the larger the angle between the two rays.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['The angle of reflection equals the angle of incidence, both measured from the normal', 'The angle of reflection is always 90°', 'The angle of reflection is half the angle of incidence', 'The angle of reflection depends on the colour of the ray box'], answer: 0, explanation: 'In every row of your table r = i. This is the law of reflection.' },
    assessment: [
      mcq('lab-reflection-s1', 'A ray strikes a mirror at 25° to the surface of the mirror. What is the angle of reflection?', ['65°', '25°', '50°', '130°'], 'Angles are measured from the normal: 90° − 25° = 65°, and r = i.', 'First find the angle to the normal.'),
      tf('lab-reflection-s2', 'Each tiny part of a rough surface still obeys the law of reflection.', true, 'The normals of a rough surface point in many directions, so the reflected rays spread out even though r = i for each one.', 'Think about what the normal looks like on a bumpy surface.'),
    ],
    relatedLessons: ['w-mirrors', 'w-plane-mirrors', 'w-reflection'],
    tryThis: ['Set i = 0°: where does the reflected ray go?', 'Switch to rough paper and explain why there is no single reflected ray.'],
    uses: 'Periscopes, car mirrors, road cat’s eyes and the mirrors in laser barcode scanners all depend on the law of reflection.',
  },
];

function colOf(id: string) {
  return (key: string) => V4B_EXPERIMENTS.find((e) => e.id === id)!.columns.find((x) => x.key === key)!;
}
