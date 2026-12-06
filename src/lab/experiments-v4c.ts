import type { ExperimentTrial, Question } from '../types';
import type { Column, ExperimentDef } from './types';
import { compact, qCompute, qExtreme, qFactor, sig } from './analysis';
import { T, tr as translate } from '../i18n/lang';

const col = (key: string, label: string, unit: string, digits = 2, format?: Column['format']): Column => ({ key, label, unit, digits, format });
const mcq = (id: string, prompt: string, options: string[], explanation: string, hint: string): Question => ({ id, type: 'mcq', prompt, options, answer: 0, explanation, hint });
const tf = (id: string, prompt: string, answer: boolean, explanation: string, hint: string): Question => ({ id, type: 'truefalse', prompt, answer, explanation, hint });
const sameAs = (tr: ExperimentTrial[], keys: string[]) => tr.filter((x) => keys.every((k) => x.values[k] === tr[0].values[k]));

const METAL_NAMES = ['Aluminium', 'Copper', 'Iron', 'Lead'];
const METAL_C = [900, 385, 450, 130];

/** Fluids, heat, wave optics and electromagnetism experiments added in v4. */
export const V4C_EXPERIMENTS: ExperimentDef[] = [
  // ───────────────────────── Fluids and Heat ─────────────────────────
  {
    id: 'pressure',
    title: 'Liquid Pressure and Depth',
    tagline: 'Lower a probe into a tank and read a manometer.',
    category: 'Fluids and Heat',
    difficulty: 1,
    minutes: 10,
    color: '#0284c7',
    icon: 'Droplets',
    isNew: true,
    objective: 'Find how the pressure in a liquid depends on the depth, and how it depends on the density of the liquid.',
    intro: [
      'The pressure in a liquid comes from the weight of the liquid above. At a depth h in a liquid of density ρ, the extra pressure is p = ρ g h. It acts equally in all directions, so turning the probe does not change it.',
      'A U-tube manometer measures pressure as a difference in height: the probe pushes the water in one arm down and the other arm up. For a water manometer, p = ρ g Δh, where ρ = 1000 kg/m³ is the density of water.',
    ],
    formulas: [
      { expr: 'p = ρ g h', meaning: 'pressure at depth h in a liquid' },
      { expr: 'p = ρ_water g Δh', meaning: 'pressure from a water manometer' },
      { expr: 'Δh = (ρ / ρ_water) h', meaning: 'manometer reading for a probe at depth h' },
    ],
    assumptions: ['The liquid is at rest and has the same density at every depth.', 'The air in the tube does not compress noticeably, and the manometer is read to the nearest millimetre.'],
    instructions: { change: 'Keep the same liquid. Change only the depth of the probe.', observe: 'The difference in height between the two arms of the manometer.', record: 'Record the reading at each depth. Use at least three depths.', compare: 'How the pressure changes when the depth doubles.', conclude: 'How pressure depends on depth, and what difference the liquid makes.' },
    hypothesis: { prompt: 'The probe is lowered to twice the depth in the same liquid. The pressure on it…', options: ['doubles', 'stays the same', 'halves', 'becomes four times larger'], answer: 0, explanation: 'p = ρ g h: in the same liquid, p is proportional to h.' },
    columns: [col('depth', 'Depth', 'cm', 0), col('density', 'Density of the liquid', 'kg/m³', 0), col('dh', 'Manometer difference', 'cm', 1), col('pressure', 'Pressure', 'Pa', 0)],
    vary: { key: 'depth', label: 'depth' },
    measure: { key: 'pressure', label: 'pressure' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('pressure');
      const k = Math.max(0, tr.findIndex((x) => x.values.depth > 0));
      const tp = tr[k].values;
      const p = tp.density * 9.81 * (tp.depth / 100);
      return compact([
        qFactor('lab-pressure-a1', sameAs(tr, ['density']), c('depth'), c('pressure'), T`p = ρ g h: in the same liquid the pressure is directly proportional to the depth.`),
        tp.depth > 0
          ? qCompute(
              'lab-pressure-a2',
              T`Use trial ${k + 1}: the probe was ${sig(tp.depth)} cm deep in a liquid of density ${sig(tp.density, 4)} kg/m³. Calculate the pressure from p = ρ g h, in pascals.`,
              p,
              'Pa',
              [T`p = ρ g h`, T`p = ${sig(tp.density, 4)} × 9.81 × ${sig(tp.depth / 100)}`, T`p = ${sig(p)} Pa`],
              T`This agrees with the pressure from the water manometer, ρ g Δh, to within the millimetre you can read.`,
            )
          : null,
        qExtreme('lab-pressure-a3', sameAs(tr, ['density']), c('pressure'), 'largest', T`In the same liquid, the deepest point has the largest pressure.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['Pressure is directly proportional to depth, and a denser liquid gives a larger pressure at the same depth', 'Pressure does not depend on depth', 'Pressure depends on which way the probe faces', 'Pressure is greatest near the surface'], answer: 0, explanation: 'Your pressure column grows in step with the depth: p / h = ρ g is constant for one liquid.' },
    assessment: [
      mcq('lab-pressure-s1', 'What is the extra pressure 10 m below the surface of the sea? (ρ = 1030 kg/m³, g = 9.81 m/s²)', ['about 101 000 Pa', 'about 10 300 Pa', 'about 1010 Pa', 'about 1 010 000 Pa'], 'p = ρ g h = 1030 × 9.81 × 10 ≈ 101 000 Pa, about one extra atmosphere.', 'Use p = ρ g h with h in metres.'),
      tf('lab-pressure-s2', 'A dam is built thicker at the bottom than at the top because the water pressure is greatest at the bottom.', true, 'Pressure increases with depth, so the force on each square metre of the dam is largest at the bottom.', 'How does p change with h?'),
    ],
    relatedLessons: ['s-pressure', 'a-fluid-pressure'],
    tryThis: ['Keep the probe at 30 cm and turn it to face up, sideways and down: does the reading change?', 'Compare water and salt water at the same depth: by what factor do the pressures differ?'],
    uses: 'Dam walls, submarine hulls and divers’ depth gauges are all designed around p = ρ g h; nurses use the same idea when they raise a drip bag to push fluid into a vein.',
  },
  {
    id: 'specific-heat',
    title: 'Specific Heat Capacity',
    tagline: 'Drop a hot metal block into cold water and measure the temperature rise.',
    category: 'Fluids and Heat',
    difficulty: 3,
    minutes: 15,
    color: '#f97316',
    icon: 'Thermometer',
    isNew: true,
    objective: 'Use the method of mixtures to measure the specific heat capacity of a metal, and see how heat losses affect your result.',
    intro: [
      'The specific heat capacity c of a material is the energy needed to warm 1 kg of it by 1 °C. Water has a very large value, 4180 J/(kg·°C), so it warms up slowly.',
      'In the method of mixtures, a metal sample is heated to 100 °C in boiling water and quickly moved into cold water in an insulated cup (a calorimeter). If no heat escapes, the energy the metal loses as it cools equals the energy the water gains as it warms up.',
    ],
    formulas: [
      { expr: 'E = m c ΔT', meaning: 'energy to change the temperature of a mass m' },
      { expr: 'm_s c_s (100 − T) = m_w c_w (T − T₀)', meaning: 'energy lost by the metal = energy gained by the water' },
      { expr: 'c_s = m_w c_w (T − T₀) / (m_s (100 − T))', meaning: 'specific heat capacity of the metal' },
    ],
    assumptions: ['The sample is at 100 °C when it leaves the boiling water and carries no hot water with it.', 'The cup itself absorbs no heat. With a lid and insulation about 3% of the heat still escapes; from an open cup about 20% escapes.'],
    instructions: { change: 'Keep the metal, the mass of water and the cup the same. Change only the mass of the sample.', observe: 'The thermometer in the calorimeter until it stops rising.', record: 'Transfer the sample, stir, and record the highest temperature. Use at least three masses.', compare: 'How the temperature rise changes with the mass of the sample.', conclude: 'The specific heat capacity of the metal, and how heat losses affect it.' },
    hypothesis: { prompt: 'A heavier block of the same hot metal is dropped into the same cold water. The final temperature of the water will be…', options: ['higher', 'lower', 'the same', 'exactly 100 °C'], answer: 0, explanation: 'A heavier block carries more energy at 100 °C, so it warms the water more.' },
    columns: [
      col('metal', 'Metal', '', 0, (v) => translate(METAL_NAMES[v] ?? '')),
      col('insulated', 'Lid and insulation', '', 0, (v) => translate(v ? 'Yes' : 'No')),
      col('ms', 'Mass of sample', 'g', 0),
      col('mw', 'Mass of water', 'g', 0),
      col('tf', 'Highest temperature', '°C', 1),
      col('rise', 'Temperature rise', '°C', 1),
      col('c', 'Specific heat capacity', 'J/(kg·°C)', 0),
    ],
    vary: { key: 'ms', label: 'mass of the sample' },
    measure: { key: 'rise', label: 'temperature rise' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('specific-heat');
      const t0 = tr[0].values;
      const Ew = (t0.mw / 1000) * 4180 * t0.rise;
      const name = translate(METAL_NAMES[t0.metal] ?? '');
      const accepted = METAL_C[t0.metal] ?? 0;
      return compact([
        qCompute(
          'lab-specific-heat-a1',
          T`Use trial 1: a ${sig(t0.ms)} g sample at 100 °C warmed ${sig(t0.mw)} g of water from 20.0 °C to ${t0.tf.toFixed(1)} °C. Calculate the specific heat capacity of the metal.`,
          t0.c,
          'J/(kg·°C)',
          [T`energy gained by the water = ${sig(t0.mw / 1000)} × 4180 × ${t0.rise.toFixed(1)} = ${sig(Ew)} J`, T`c = ${sig(Ew)} / (${sig(t0.ms / 1000)} × (100 − ${t0.tf.toFixed(1)}))`, T`c = ${sig(t0.c)} J/(kg·°C)`],
          t0.insulated
            ? T`The accepted value for ${name} is ${accepted} J/(kg·°C). Your value is a little lower because some heat still escapes, even with a lid.`
            : T`The accepted value for ${name} is ${accepted} J/(kg·°C). Your value is much lower because an open cup lets about a fifth of the heat escape.`,
        ),
        qExtreme('lab-specific-heat-a2', sameAs(tr, ['metal', 'mw', 'insulated']), c('rise'), 'largest', T`The heaviest sample carries the most energy, so it warms the water the most.`),
        mcq(
          'lab-specific-heat-a3',
          T`If some heat escapes from the calorimeter, how does it affect your value of c?`,
          [T`It makes c too small`, T`It makes c too large`, T`It has no effect`, T`It makes c exactly right`],
          T`Lost heat never reaches the water, so the measured temperature rise is too small and the calculated c is too small.`,
          T`Does the water receive all the energy the metal gives out?`,
        ),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['The energy lost by the metal equals the energy gained by the water, so the temperature rise gives c; heat losses make the value too low', 'All metals warm the water by the same amount', 'The temperature rise does not depend on the mass of the sample', 'Heat losses make the value of c too high'], answer: 0, explanation: 'Each trial gives nearly the same c for one metal. With the open cup the values fall further below the accepted value, because energy escapes before the water can gain it.' },
    assessment: [
      mcq('lab-specific-heat-s1', 'How much energy is needed to warm 2.0 kg of water from 20 °C to 70 °C? (c = 4180 J/(kg·°C))', ['418 000 J', '209 000 J', '836 000 J', '8360 J'], 'E = m c ΔT = 2.0 × 4180 × 50 = 418 000 J.', 'ΔT = 70 − 20.'),
      tf('lab-specific-heat-s2', 'Given the same mass and the same energy, lead warms up more than aluminium.', true, 'Lead has a much smaller c (about 130 J/(kg·°C) compared with 900), so the same energy gives a larger temperature rise.', 'ΔT = E / (m c).'),
    ],
    relatedLessons: ['a-specific-heat', 'a-internal', 'a-heat'],
    tryThis: ['Repeat one trial with the open cup: how far does your value of c fall?', 'Compare copper and aluminium samples of the same mass: which warms the water more, and why?'],
    uses: 'Engineers use water in car radiators and central heating because of its large specific heat capacity, and choose metals with small values for pans that need to heat up quickly.',
  },
  {
    id: 'gas-laws',
    title: 'Gas Laws',
    tagline: 'Squeeze and heat trapped air and read the pressure.',
    category: 'Fluids and Heat',
    difficulty: 2,
    minutes: 14,
    color: '#14b8a6',
    icon: 'Gauge',
    isNew: true,
    objective: 'Find how the pressure of a fixed amount of air depends on its volume at constant temperature, and on its temperature at constant volume.',
    intro: [
      'Gas pressure comes from molecules hitting the walls of their container. Squeeze the gas into half the volume at the same temperature and the molecules hit the walls twice as often, so the pressure doubles: p V stays constant (Boyle’s law).',
      'Heat the gas while keeping its volume fixed and the molecules move faster, so they hit the walls harder and more often. The pressure is proportional to the absolute temperature: p / T stays constant (the pressure law). Temperatures must be in kelvin: T(K) = θ(°C) + 273.15.',
    ],
    formulas: [
      { expr: 'p V = constant', meaning: 'Boyle’s law (constant temperature)' },
      { expr: 'p / T = constant', meaning: 'the pressure law (constant volume, T in kelvin)' },
      { expr: 'p V / T = constant', meaning: 'the combined gas law' },
    ],
    assumptions: ['The air behaves as an ideal gas and none leaks out of the syringe.', 'The volume is changed slowly, so the air stays at room temperature (20 °C).'],
    instructions: { change: 'Keep the temperature constant. Change only the volume of the air.', observe: 'The pressure gauge.', record: 'Record the pressure at each volume. Use at least three volumes. Then you can clamp the piston and record pressures at different temperatures.', compare: 'How the pressure changes when the volume halves.', conclude: 'How pressure depends on volume, and on temperature.' },
    hypothesis: { prompt: 'The air in the syringe is squeezed into half its volume at the same temperature. Its pressure…', options: ['doubles', 'halves', 'stays the same', 'becomes four times larger'], answer: 0, explanation: 'Boyle’s law: p V is constant, so halving V doubles p.' },
    columns: [
      col('mode', 'Kept constant', '', 0, (v) => translate(v ? 'volume' : 'temperature')),
      col('volume', 'Volume', 'cm³', 0),
      col('temperature', 'Temperature', '°C', 0),
      col('pressure', 'Pressure', 'kPa', 1),
      col('pV', 'p V', 'kPa·cm³', 0),
      col('pT', 'p / T', 'kPa/K', 3),
    ],
    vary: { key: 'volume', label: 'volume' },
    measure: { key: 'pressure', label: 'pressure' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('gas-laws');
      const boyle = tr.filter((x) => x.values.mode === 0);
      const law = tr.filter((x) => x.values.mode === 1);
      const b0 = boyle[0]?.values;
      const l0 = law[0]?.values;
      return compact([
        qFactor('lab-gas-laws-a1', boyle, c('volume'), c('pressure'), T`Boyle’s law: at constant temperature p V stays the same, so the pressure is inversely proportional to the volume.`),
        b0
          ? qCompute(
              'lab-gas-laws-a2',
              T`At ${sig(b0.volume)} cm³ the pressure was ${b0.pressure.toFixed(1)} kPa. At the same temperature, what pressure would you expect at ${sig(b0.volume / 2)} cm³?`,
              b0.pressure * 2,
              'kPa',
              [T`p₁ V₁ = p₂ V₂`, T`p₂ = ${b0.pressure.toFixed(1)} × ${sig(b0.volume)} / ${sig(b0.volume / 2)}`, T`p₂ = ${sig(b0.pressure * 2, 4)} kPa`],
              T`Halving the volume doubles the pressure.`,
            )
          : null,
        l0
          ? qCompute(
              'lab-gas-laws-a3',
              T`At constant volume the pressure was ${l0.pressure.toFixed(1)} kPa at ${sig(l0.temperature)} °C. What pressure would you expect at 100 °C?`,
              (l0.pressure * 373.15) / (l0.temperature + 273.15),
              'kPa',
              [T`T₁ = ${sig(l0.temperature)} + 273.15 = ${sig(l0.temperature + 273.15, 5)} K, T₂ = 373.15 K`, T`p₂ = p₁ T₂ / T₁ = ${l0.pressure.toFixed(1)} × 373.15 / ${sig(l0.temperature + 273.15, 5)}`, T`p₂ = ${sig((l0.pressure * 373.15) / (l0.temperature + 273.15), 4)} kPa`],
              T`The pressure law only works with temperatures in kelvin.`,
            )
          : qExtreme('lab-gas-laws-a3', boyle, c('pressure'), 'largest', T`The smallest volume gives the largest pressure.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['At constant temperature the pressure is inversely proportional to the volume, so p V stays the same', 'The pressure is directly proportional to the volume', 'The pressure does not depend on the volume', 'Halving the volume halves the pressure'], answer: 0, explanation: 'Your p V column is the same in every constant-temperature trial, to the 0.1 kPa the sensor reads.' },
    assessment: [
      mcq('lab-gas-laws-s1', 'A gas at 100 kPa is heated at constant volume from 27 °C to 327 °C. What is its new pressure?', ['200 kPa', '1210 kPa', '100 kPa', '50 kPa'], 'Use kelvin: 300 K to 600 K doubles T, so p doubles to 200 kPa.', 'Convert both temperatures to kelvin first.'),
      tf('lab-gas-laws-s2', 'Absolute zero, 0 K, is the temperature at which an ideal gas would exert no pressure.', true, 'p is proportional to T in kelvin, so the line of p against T meets p = 0 at 0 K (−273.15 °C).', 'Extend the p–T graph back to p = 0.'),
    ],
    relatedLessons: ['a-gas', 'a-gas-work'],
    tryThis: ['Clamp the piston at 50 cm³ and heat the bath from 0 °C to 100 °C: does p / T stay the same?', 'Find the volume at which the pressure is about 200 kPa at room temperature.'],
    uses: 'Bicycle pumps, diving cylinders, car tyres and weather balloons all follow the gas laws; tyre pressures are checked cold because the pressure rises as the tyre warms up.',
  },
  // ───────────────────────── Optics ─────────────────────────
  {
    id: 'double-slit',
    title: 'Young’s Double Slit',
    tagline: 'Measure the fringes made by laser light through two slits.',
    category: 'Optics',
    difficulty: 3,
    minutes: 14,
    color: '#22c55e',
    icon: 'Sparkles',
    isNew: true,
    objective: 'Find how the fringe spacing depends on the distance to the screen, and use it to measure the wavelength of laser light.',
    intro: [
      'Light from a laser passes through two narrow slits a distance d apart. The slits act as two sources that stay in step, and where their waves overlap on a screen they interfere: bright fringes where they arrive in step, dark fringes where they cancel.',
      'When the screen is a distance D away, much larger than d, the spacing of the bright fringes is w = λ D / d. Measuring w, D and d lets you find the wavelength λ of the light, a length smaller than a millionth of a metre, with a tape measure and calipers.',
    ],
    formulas: [
      { expr: 'w = λ D / d', meaning: 'fringe spacing' },
      { expr: 'λ = w d / D', meaning: 'wavelength from your measurements' },
      { expr: 'd sin θ = n λ', meaning: 'direction of the nth bright fringe' },
    ],
    assumptions: ['The slits are narrow and the screen is far away compared with the slit separation (D ≫ d).', 'The laser gives light of a single wavelength, and both slits are lit by the same beam.'],
    instructions: { change: 'Keep the laser and the slits the same. Change only the distance D to the screen.', observe: 'The spacing of the bright fringes on the screen.', record: 'Measure across ten fringe spacings, then record. Use at least three distances.', compare: 'How the fringe spacing changes when D doubles.', conclude: 'How w depends on D, and the wavelength of the laser.' },
    hypothesis: { prompt: 'The screen is moved twice as far from the slits. The spacing of the fringes…', options: ['doubles', 'halves', 'stays the same', 'becomes four times larger'], answer: 0, explanation: 'w = λ D / d: with λ and d unchanged, w is proportional to D.' },
    columns: [col('wavelength', 'Laser wavelength', 'nm', 0), col('slits', 'Slit separation', 'mm', 2), col('distance', 'Slits to screen', 'm', 2), col('tenW', 'Ten fringe spacings', 'mm', 1), col('spacing', 'Fringe spacing', 'mm', 2)],
    vary: { key: 'distance', label: 'distance to the screen' },
    measure: { key: 'spacing', label: 'fringe spacing' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('double-slit');
      const t0 = tr[0].values;
      const lambda = ((t0.spacing * t0.slits) / t0.distance) * 1000; // nm
      return compact([
        qFactor('lab-double-slit-a1', sameAs(tr, ['wavelength', 'slits']), c('distance'), c('spacing'), T`w = λ D / d: with the same laser and slits, the fringe spacing is directly proportional to the distance to the screen.`),
        qCompute(
          'lab-double-slit-a2',
          T`Use trial 1: ten fringe spacings measured ${t0.tenW.toFixed(1)} mm, with d = ${sig(t0.slits)} mm and D = ${sig(t0.distance)} m. Calculate the wavelength in nanometres.`,
          lambda,
          'nm',
          [T`w = ${t0.tenW.toFixed(1)} / 10 = ${sig(t0.spacing)} mm`, T`λ = w d / D`, T`λ = ${sig(t0.spacing)} × 10⁻³ × ${sig(t0.slits)} × 10⁻³ / ${sig(t0.distance)} = ${sig(lambda)} nm`],
          T`The laser’s stated wavelength is ${t0.wavelength} nm; any small difference comes from reading the calipers to 0.1 mm.`,
        ),
        qExtreme('lab-double-slit-a3', sameAs(tr, ['wavelength', 'slits']), c('spacing'), 'largest', T`The screen furthest from the slits shows the widest fringes.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['The fringe spacing is directly proportional to the distance to the screen, as w = λ D / d predicts', 'The fringe spacing does not depend on the distance', 'The fringe spacing is inversely proportional to the distance', 'Moving the screen changes the wavelength of the light'], answer: 0, explanation: 'Your w / D values are the same for one laser and one pair of slits: that constant is λ / d.' },
    assessment: [
      mcq('lab-double-slit-s1', 'Red light (λ = 650 nm) passes through slits 0.20 mm apart onto a screen 2.0 m away. What is the fringe spacing?', ['6.5 mm', '0.65 mm', '65 mm', '3.2 mm'], 'w = λ D / d = 650 × 10⁻⁹ × 2.0 / (0.20 × 10⁻³) = 6.5 × 10⁻³ m = 6.5 mm.', 'Convert nanometres and millimetres to metres first.'),
      tf('lab-double-slit-s2', 'Using blue light instead of red, with everything else the same, brings the fringes closer together.', true, 'Blue light has a shorter wavelength, and w is proportional to λ.', 'Which colour has the shorter wavelength?'),
    ],
    relatedLessons: ['w-light-interference', 'w-interference', 'w-diffraction'],
    tryThis: ['Switch from the red laser to the blue laser at the same D and d: how much closer are the fringes?', 'Halve the slit separation: what happens to the fringe spacing?'],
    uses: 'The same interference is used to measure tiny distances in interferometers, to check how flat a lens is, and in the detectors that first recorded gravitational waves.',
  },
  // ───────────────────────── Electricity ─────────────────────────
  {
    id: 'induction',
    title: 'Electromagnetic Induction',
    tagline: 'Push a magnet through a coil and record the emf.',
    category: 'Electricity',
    difficulty: 3,
    minutes: 14,
    color: '#a855f7',
    icon: 'Magnet',
    isNew: true,
    objective: 'Find how the emf induced in a coil depends on the speed of a magnet passing through it and on the number of turns.',
    intro: [
      'When the magnetic flux through a coil changes, an emf is induced across it (Faraday’s law): ε = −N ΔΦ / Δt. Moving a magnet faster changes the flux in less time, so the emf is larger, and a coil with more turns adds up more emf.',
      'The induced emf opposes the change that causes it (Lenz’s law). As the magnet enters the coil the emf has one sign; as it leaves, the opposite sign. Turning the magnet round reverses both.',
    ],
    formulas: [
      { expr: 'ε = −N ΔΦ / Δt', meaning: 'Faraday’s law (the minus sign is Lenz’s law)' },
      { expr: 'ε_peak ∝ N v', meaning: 'peak emf for a magnet passing at speed v' },
    ],
    assumptions: ['The magnet moves at a steady speed along the axis of the coil.', 'The data logger draws almost no current, so it measures the emf.'],
    instructions: { change: 'Keep the coil and the magnet the same. Change only the speed of the magnet.', observe: 'The emf trace and the meter needle as the magnet enters and leaves.', record: 'Push the magnet through, then record the peak emf. Use at least three speeds.', compare: 'How the peak emf changes when the speed doubles.', conclude: 'How the induced emf depends on the speed and on the number of turns.' },
    hypothesis: { prompt: 'The magnet is pushed through the coil twice as fast. The peak emf…', options: ['doubles', 'stays the same', 'halves', 'becomes four times larger'], answer: 0, explanation: 'The flux changes by the same amount in half the time, so ΔΦ / Δt, and with it the emf, doubles.' },
    columns: [col('speed', 'Speed of the magnet', 'm/s', 1), col('turns', 'Turns', '', 0), col('peak', 'Peak emf', 'mV', 1), col('first', 'First peak', '', 0, (v) => (v > 0 ? '+' : '−'))],
    vary: { key: 'speed', label: 'speed of the magnet' },
    measure: { key: 'peak', label: 'peak emf' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('induction');
      const t0 = tr[0].values;
      return compact([
        qFactor('lab-induction-a1', sameAs(tr, ['turns']), c('speed'), c('peak'), T`Faraday’s law: the faster the flux changes, the larger the emf. The peak emf is proportional to the speed.`),
        qCompute(
          'lab-induction-a2',
          T`Use trial 1: the peak emf was ${t0.peak.toFixed(1)} mV at ${sig(t0.speed)} m/s with ${sig(t0.turns)} turns. Predict the peak emf at twice the speed with twice as many turns.`,
          t0.peak * 4,
          'mV',
          [T`ε ∝ N v`, T`ε = ${t0.peak.toFixed(1)} × 2 × 2 = ${sig(t0.peak * 4)} mV`],
          T`Doubling both the speed and the number of turns makes the emf four times larger.`,
        ),
        mcq(
          'lab-induction-a3',
          T`In every pass the emf changes sign. Why?`,
          [T`The flux increases as the magnet enters and decreases as it leaves`, T`The magnet swaps its poles inside the coil`, T`The data logger changes range`, T`The coil runs out of charge`],
          T`Lenz’s law: the emf opposes the change in flux, and that change reverses when the magnet leaves.`,
          T`Is the flux growing or shrinking as the magnet leaves?`,
        ),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['The peak emf is proportional to the speed of the magnet, and more turns give a larger emf', 'The emf does not depend on the speed', 'A faster magnet gives a smaller emf', 'The emf only appears while the magnet is resting inside the coil'], answer: 0, explanation: 'Your peak emf column grows in step with the speed for one coil: ε ∝ N v.' },
    assessment: [
      mcq('lab-induction-s1', 'A magnet resting inside a coil produces…', ['no emf, because the flux is not changing', 'a large steady emf', 'an emf that grows over time', 'an emf only if the coil has many turns'], 'An emf is induced only while the flux through the coil is changing.', 'Faraday’s law depends on ΔΦ / Δt.'),
      tf('lab-induction-s2', 'Turning the magnet round so that its south pole enters first reverses the induced emf.', true, 'The flux now changes the other way, so by Lenz’s law the emf reverses.', 'Try it in the simulation.'),
    ],
    relatedLessons: ['e-induction', 'e-generators'],
    tryThis: ['Switch to the south pole first: what happens to the trace?', 'Compare 100 and 400 turns at 0.5 m/s: by what factor does the peak change?'],
    uses: 'Power-station generators, bicycle dynamos, induction hobs, wireless phone chargers and electric-guitar pickups all work by electromagnetic induction.',
  },
  {
    id: 'capacitor',
    title: 'Parallel-Plate Capacitor',
    tagline: 'Change the gap between two plates and measure the capacitance.',
    category: 'Electricity',
    difficulty: 2,
    minutes: 10,
    color: '#6366f1',
    icon: 'BatteryCharging',
    isNew: true,
    objective: 'Find how the capacitance of two parallel plates depends on their separation and on the material between them.',
    intro: [
      'A capacitor is two conductors separated by an insulator. For two flat plates of area A a distance d apart, C = ε₀ εr A / d, where ε₀ = 8.85 × 10⁻¹² F/m and εr is the relative permittivity of the material between the plates (1.0 for air).',
      'Closer plates store more charge at the same voltage, so C is inversely proportional to d. An insulator such as polythene or mica between the plates increases C by a factor εr. Capacitances this small are measured in picofarads: 1 pF = 10⁻¹² F.',
    ],
    formulas: [
      { expr: 'C = ε₀ εr A / d', meaning: 'capacitance of parallel plates' },
      { expr: 'Q = C V', meaning: 'charge stored at voltage V' },
      { expr: 'C d = ε₀ εr A', meaning: 'stays the same if only d changes' },
    ],
    assumptions: ['The plates are much wider than the gap, so the field between them is uniform and edge effects can be ignored.', 'The material fills the whole gap, and the meter was zeroed with its leads attached.'],
    instructions: { change: 'Keep the material between the plates the same. Change only their separation.', observe: 'The capacitance meter.', record: 'Record the capacitance at each separation. Use at least three separations.', compare: 'How the capacitance changes when the separation doubles.', conclude: 'How C depends on d, and what the material between the plates does.' },
    hypothesis: { prompt: 'The gap between the plates is doubled. The capacitance…', options: ['halves', 'doubles', 'stays the same', 'falls to a quarter'], answer: 0, explanation: 'C = ε₀ εr A / d, so C is inversely proportional to d.' },
    columns: [col('spacing', 'Separation', 'mm', 1), col('epsilon', 'Relative permittivity', '', 1), col('capacitance', 'Capacitance', 'pF', 1), col('cd', 'C × d', 'pF·mm', 0)],
    vary: { key: 'spacing', label: 'separation of the plates' },
    measure: { key: 'capacitance', label: 'capacitance' },
    minTrials: 3,
    analysis: (tr) => {
      const c = colOf('capacitor');
      const t0 = tr[0].values;
      const C = ((8.85e-12 * t0.epsilon * 0.04) / (t0.spacing / 1000)) * 1e12;
      return compact([
        qFactor('lab-capacitor-a1', sameAs(tr, ['epsilon']), c('spacing'), c('capacitance'), T`C = ε₀ εr A / d: the capacitance is inversely proportional to the separation of the plates.`),
        qCompute(
          'lab-capacitor-a2',
          T`Use trial 1: plates 20 cm × 20 cm, ${sig(t0.spacing)} mm apart, with εr = ${sig(t0.epsilon)}. Calculate the capacitance in pF. (ε₀ = 8.85 × 10⁻¹² F/m)`,
          C,
          'pF',
          [T`A = 0.20 × 0.20 = 0.040 m²`, T`C = ε₀ εr A / d = 8.85 × 10⁻¹² × ${sig(t0.epsilon)} × 0.040 / ${sig(t0.spacing / 1000)}`, T`C = ${sig(C)} pF`],
          T`This matches the meter reading.`,
        ),
        qExtreme('lab-capacitor-a3', sameAs(tr, ['epsilon']), c('capacitance'), 'largest', T`With the same material, the plates that are closest together have the largest capacitance.`),
      ]);
    },
    conclusion: { prompt: 'Which statement do your results support?', options: ['The capacitance is inversely proportional to the separation, and an insulating material between the plates increases it', 'The capacitance is directly proportional to the separation', 'The capacitance does not depend on the separation', 'Putting an insulator between the plates reduces the capacitance'], answer: 0, explanation: 'Your C × d column is the same for one material: that constant is ε₀ εr A.' },
    assessment: [
      mcq('lab-capacitor-s1', 'A 100 pF air capacitor is filled with a material of εr = 3.0 without moving the plates. What is its new capacitance?', ['300 pF', '33 pF', '100 pF', '103 pF'], 'C is proportional to εr: 3.0 × 100 = 300 pF.', 'Look at where εr appears in C = ε₀ εr A / d.'),
      tf('lab-capacitor-s2', 'Some keyboards detect a key press because pushing the key moves two plates closer and changes a capacitance.', true, 'When d gets smaller, C gets larger, and the circuit detects the change.', 'What happens to C when d gets smaller?'),
    ],
    relatedLessons: ['e-capacitors', 'e-cap-energy'],
    tryThis: ['Put mica between the plates at 2 mm: by what factor does C increase compared with air?', 'Find the separation at which the air capacitor reads about 100 pF.'],
    uses: 'Touchscreens, keyboard keys, microphones and aircraft fuel gauges all sense a change in capacitance as a gap, or the material between two plates, changes.',
  },
];

function colOf(id: string) {
  return (key: string) => V4C_EXPERIMENTS.find((e) => e.id === id)!.columns.find((x) => x.key === key)!;
}
