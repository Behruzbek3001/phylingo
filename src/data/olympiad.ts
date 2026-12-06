/**
 * Olympiad Prep (v5). Every problem here is ORIGINAL, written for PhyLingo in the style of the
 * International Physics Olympiad: none is an official IPhO past-paper question, and the app labels
 * them "IPhO-style (original)". Numerical answers are checked by tests/olympiad.test.ts, which
 * recomputes them from the givens (and, for the pendulum experiment, from the data table).
 *
 * Stages: 1 Foundations → 2 Qualifier practice → 3 IPhO-style challenge.
 */

export type OlyTopic = 'mechanics' | 'em' | 'thermo' | 'waves' | 'modern';
export type OlyStage = 1 | 2 | 3;

export interface OlyPart {
  id: string;
  prompt: string;
  /** A checkable final answer. Parts without one are marked against the scheme by the student. */
  answer?: { value: number; unit: string; tolerance: number };
  /** For a choice part: the options and the correct index. */
  choice?: { options: string[]; answer: number };
  hints: string[];
  solution: string[];
  /** The marking scheme: what earns each mark. Points add up to the part's total. */
  marks: { criterion: string; points: number }[];
}

export interface OlyProblem {
  id: string;
  title: string;
  topic: OlyTopic;
  stage: OlyStage;
  kind: 'theory' | 'experimental';
  minutes: number;
  /** PhyLingo lessons to study first. */
  prerequisites: string[];
  statement: string;
  variables: { sym: string; meaning: string; unit?: string }[];
  diagram?: 'incline' | 'atwood' | 'hoop' | 'rails' | 'pendulum' | 'two-slits' | 'charges';
  data?: { caption: string; columns: string[]; rows: (number | string)[][] };
  parts: OlyPart[];
}

export const OLY_TOPICS: { id: OlyTopic; label: string }[] = [
  { id: 'mechanics', label: 'Mechanics' },
  { id: 'em', label: 'Electromagnetism' },
  { id: 'thermo', label: 'Thermodynamics' },
  { id: 'waves', label: 'Waves and optics' },
  { id: 'modern', label: 'Modern physics' },
];
export const OLY_STAGES: { id: OlyStage; label: string; note: string }[] = [
  { id: 1, label: 'Foundations', note: 'One idea, applied carefully, with a limiting case.' },
  { id: 2, label: 'Qualifier practice', note: 'Several steps and a derivation, national-olympiad style.' },
  { id: 3, label: 'IPhO-style challenge', note: 'Multi-part reasoning, approximations, stability and data analysis.' },
];

/** The pendulum data: three timings of 10 oscillations for each length. */
export const PENDULUM_DATA: [number, number, number, number][] = [
  [0.2, 9.16, 9.19, 9.16],
  [0.35, 12.06, 12.04, 12.06],
  [0.5, 14.42, 14.4, 14.42],
  [0.65, 16.38, 16.39, 16.38],
  [0.8, 18.09, 18.17, 18.16],
  [0.95, 19.77, 19.7, 19.7],
];

/** v6: terminal voltage V against current I for one cell (voltmeter ±0.001 V, ammeter ±0.005 A). */
export const CELL_DATA: [number, number][] = [
  [0.1, 1.44],
  [0.2, 1.349],
  [0.3, 1.27],
  [0.4, 1.179],
  [0.5, 1.103],
  [0.6, 1.017],
  [0.7, 0.93],
];
/** v6: object distance u and sharp-image distance v for one converging lens (both ±2 mm). */
export const LENS_DATA: [number, number][] = [
  [0.15, 0.303],
  [0.2, 0.198],
  [0.25, 0.169],
  [0.3, 0.147],
  [0.4, 0.134],
  [0.5, 0.127],
];

export const OLYMPIAD: OlyProblem[] = [
  // ───────────── Mechanics ─────────────
  {
    id: 'oly-incline',
    title: 'Sliding down a rough ramp',
    topic: 'mechanics',
    stage: 1,
    kind: 'theory',
    minutes: 15,
    prerequisites: ['m-incline', 'm-friction', 'm-suvat'],
    statement: 'A block of mass m = 2.0 kg is released from rest on a ramp inclined at θ = 30° to the horizontal. The coefficient of kinetic friction is μ_k = 0.20. Take g = 9.81 m/s².',
    variables: [
      { sym: 'm', meaning: 'mass of the block', unit: 'kg' },
      { sym: 'θ', meaning: 'angle of the ramp', unit: '°' },
      { sym: 'μ_k', meaning: 'coefficient of kinetic friction' },
      { sym: 'a', meaning: 'acceleration down the ramp', unit: 'm/s²' },
    ],
    diagram: 'incline',
    parts: [
      {
        id: 'a',
        prompt: 'Derive an expression for the acceleration a in terms of g, θ and μ_k, then evaluate it.',
        answer: { value: 3.21, unit: 'm/s²', tolerance: 0.02 },
        hints: ['Resolve the weight into components along and perpendicular to the ramp.', 'The normal force is N = m g cos θ, so friction is μ_k m g cos θ.', 'Newton’s second law along the ramp: m a = m g sin θ − μ_k m g cos θ.'],
        solution: ['Along the ramp: m a = m g sin θ − μ_k N, with N = m g cos θ.', 'a = g (sin θ − μ_k cos θ)', 'a = 9.81 × (0.500 − 0.20 × 0.866) = 9.81 × 0.327 = 3.21 m/s²', 'The mass cancels: every block on this ramp has the same acceleration.'],
        marks: [
          { criterion: 'Correct free-body diagram: weight, normal force, friction up the ramp', points: 1 },
          { criterion: 'N = m g cos θ', points: 1 },
          { criterion: 'a = g (sin θ − μ_k cos θ)', points: 1 },
          { criterion: 'Numerical value 3.2 m/s²', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'How far does the block slide in the first 2.0 s?',
        answer: { value: 6.41, unit: 'm', tolerance: 0.02 },
        hints: ['The acceleration is constant and the block starts from rest.', 's = ½ a t²'],
        solution: ['s = ½ a t² = 0.5 × 3.21 × 2.0² = 6.41 m'],
        marks: [
          { criterion: 'Uses s = ½ a t² with u = 0', points: 1 },
          { criterion: 'Value 6.4 m', points: 1 },
        ],
      },
      {
        id: 'c',
        prompt: 'Limiting case: above what value of μ does a block placed at rest stay at rest? (Assume the static coefficient equals that value.)',
        answer: { value: 0.577, unit: '', tolerance: 0.02 },
        hints: ['At the threshold the friction needed equals the friction available.', 'm g sin θ = μ m g cos θ'],
        solution: ['The block stays at rest if μ m g cos θ ≥ m g sin θ, so μ ≥ tan θ.', 'tan 30° = 0.577'],
        marks: [
          { criterion: 'Condition μ ≥ tan θ', points: 1 },
          { criterion: 'Value 0.58', points: 1 },
        ],
      },
    ],
  },
  {
    id: 'oly-atwood',
    title: 'An Atwood machine with a heavy pulley',
    topic: 'mechanics',
    stage: 2,
    kind: 'theory',
    minutes: 25,
    prerequisites: ['m-pulleys', 'm-tension', 'm-rotation'],
    statement: 'Masses m₁ = 3.0 kg and m₂ = 2.0 kg hang from a light string over a pulley that is a uniform disc of mass M = 2.0 kg and radius R. The string does not slip, and the axle is frictionless. Take g = 9.81 m/s². (Moment of inertia of a uniform disc: I = ½ M R².)',
    variables: [
      { sym: 'm₁, m₂', meaning: 'the hanging masses', unit: 'kg' },
      { sym: 'M', meaning: 'mass of the pulley', unit: 'kg' },
      { sym: 'T₁, T₂', meaning: 'tensions on the two sides', unit: 'N' },
      { sym: 'a', meaning: 'acceleration of the masses', unit: 'm/s²' },
    ],
    diagram: 'atwood',
    parts: [
      {
        id: 'a',
        prompt: 'Show that a = (m₁ − m₂) g / (m₁ + m₂ + M/2) and evaluate it.',
        answer: { value: 1.635, unit: 'm/s²', tolerance: 0.02 },
        hints: ['Write Newton’s second law for each mass, and the rotational law for the pulley.', 'For the pulley: (T₁ − T₂) R = I α, with α = a / R.', 'Add the three equations so that the tensions cancel.'],
        solution: ['m₁ g − T₁ = m₁ a', 'T₂ − m₂ g = m₂ a', '(T₁ − T₂) R = ½ M R² × (a / R), so T₁ − T₂ = ½ M a', 'Adding: (m₁ − m₂) g = (m₁ + m₂ + ½ M) a', 'a = 1.0 × 9.81 / 6.0 = 1.635 m/s²'],
        marks: [
          { criterion: 'Equations of motion for both masses', points: 2 },
          { criterion: 'Torque equation with α = a/R', points: 2 },
          { criterion: 'Correct expression for a', points: 1 },
          { criterion: 'Value 1.64 m/s²', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'Find the tension T₁ on the side of the heavier mass.',
        answer: { value: 24.5, unit: 'N', tolerance: 0.02 },
        hints: ['Use the equation of motion of m₁.'],
        solution: ['T₁ = m₁ (g − a) = 3.0 × (9.81 − 1.635) = 24.5 N', 'Check: T₂ = m₂ (g + a) = 22.9 N, and T₁ − T₂ = 1.6 N = ½ M a ✓'],
        marks: [
          { criterion: 'T₁ = m₁ (g − a)', points: 1 },
          { criterion: 'Value 24.5 N and the tensions differ', points: 1 },
        ],
      },
      {
        id: 'c',
        prompt: 'Check the limiting case M → 0. What acceleration do you get, and why must the tensions then be equal?',
        answer: { value: 1.962, unit: 'm/s²', tolerance: 0.02 },
        hints: ['Set M = 0 in your formula.', 'A massless pulley needs no net torque to accelerate.'],
        solution: ['a = (m₁ − m₂) g / (m₁ + m₂) = 9.81 / 5.0 = 1.96 m/s²', 'With I = 0 the torque equation gives T₁ = T₂: a massless pulley cannot sustain a net torque.'],
        marks: [
          { criterion: 'Value 1.96 m/s²', points: 1 },
          { criterion: 'Explains equal tensions from zero moment of inertia', points: 1 },
        ],
      },
    ],
  },
  {
    id: 'oly-hoop',
    title: 'A bead on a spinning hoop',
    topic: 'mechanics',
    stage: 3,
    kind: 'theory',
    minutes: 40,
    prerequisites: ['m-centripetal-force', 'm-conservation', 'w-shm'],
    statement: 'A small bead slides without friction on a vertical circular hoop of radius R = 0.20 m. The hoop spins about its vertical diameter at constant angular speed ω. The bead’s position is the angle θ from the bottom of the hoop. Take g = 9.81 m/s².',
    variables: [
      { sym: 'R', meaning: 'radius of the hoop', unit: 'm' },
      { sym: 'ω', meaning: 'angular speed of the hoop', unit: 'rad/s' },
      { sym: 'θ', meaning: 'angle of the bead from the bottom', unit: 'rad' },
      { sym: 'Ω', meaning: 'angular frequency of small oscillations', unit: 'rad/s' },
    ],
    diagram: 'hoop',
    parts: [
      {
        id: 'a',
        prompt: 'In the rotating frame, write the effective potential energy U(θ) of the bead (gravity plus the centrifugal term).',
        hints: ['Height above the bottom: R(1 − cos θ).', 'Distance from the axis: r = R sin θ; the centrifugal potential is −½ m ω² r².'],
        solution: ['U(θ) = m g R (1 − cos θ) − ½ m ω² R² sin² θ (constant terms do not matter)'],
        marks: [
          { criterion: 'Gravitational term m g R (1 − cos θ)', points: 1 },
          { criterion: 'Centrifugal term −½ m ω² R² sin² θ with the correct sign', points: 2 },
        ],
      },
      {
        id: 'b',
        prompt: 'Find the equilibrium angles. For ω = 10 rad/s, give the equilibrium angle away from the bottom, in degrees.',
        answer: { value: 60.6, unit: '°', tolerance: 0.01 },
        hints: ['Set dU/dθ = 0.', 'dU/dθ = m R sin θ (g − ω² R cos θ).', 'Besides θ = 0 (and θ = π), there is cos θ₀ = g / (ω² R) — when is that possible?'],
        solution: ['dU/dθ = m R sin θ (g − ω² R cos θ) = 0', 'θ = 0, θ = π, and cos θ₀ = g / (ω² R) when ω² R > g', 'cos θ₀ = 9.81 / (100 × 0.20) = 0.4905, so θ₀ = 60.6°'],
        marks: [
          { criterion: 'Correct derivative', points: 1 },
          { criterion: 'All equilibria, with the condition ω² > g/R for the off-axis one', points: 2 },
          { criterion: 'Value 60.6°', points: 1 },
        ],
      },
      {
        id: 'c',
        prompt: 'Above what angular speed does the bottom of the hoop stop being a stable equilibrium?',
        answer: { value: 7.0, unit: 'rad/s', tolerance: 0.02 },
        hints: ['Stability needs d²U/dθ² > 0 at θ = 0.', 'd²U/dθ² at θ = 0 is m R (g − ω² R).'],
        solution: ['d²U/dθ² (θ = 0) = m R (g − ω² R)', 'Stable while ω² < g / R; critical ω = √(g / R) = √(9.81 / 0.20) = 7.0 rad/s', 'Above it the bottom becomes unstable and the bead moves out to θ₀: a symmetry-breaking bifurcation.'],
        marks: [
          { criterion: 'Second derivative at θ = 0', points: 1 },
          { criterion: 'Critical ω = √(g/R) = 7.0 rad/s', points: 2 },
        ],
      },
      {
        id: 'd',
        prompt: 'For ω = 10 rad/s, find the angular frequency Ω of small oscillations about θ₀.',
        answer: { value: 8.71, unit: 'rad/s', tolerance: 0.02 },
        hints: ['Kinetic energy in the rotating frame: ½ m R² θ̇².', 'Ω² = U″(θ₀) / (m R²).', 'Use cos θ₀ = g / (ω² R) to simplify U″(θ₀).'],
        solution: ['U″(θ) = m g R cos θ − m ω² R² cos 2θ', 'At cos θ₀ = g/(ω² R): U″ = m ω² R² (cos² θ₀ − cos 2θ₀) = m ω² R² sin² θ₀', 'Ω = ω sin θ₀ = 10 × sin 60.6° = 8.71 rad/s', 'Limiting case: as ω → √(g/R), θ₀ → 0 and Ω → 0 — the oscillation softens at the bifurcation.'],
        marks: [
          { criterion: 'Ω² = U″(θ₀) / (m R²)', points: 1 },
          { criterion: 'Simplifies to Ω = ω sin θ₀', points: 2 },
          { criterion: 'Value 8.7 rad/s', points: 1 },
        ],
      },
    ],
  },
  // ───────────── Electromagnetism ─────────────
  {
    id: 'oly-null-point',
    title: 'Where the field vanishes',
    topic: 'em',
    stage: 1,
    kind: 'theory',
    minutes: 15,
    prerequisites: ['e-coulomb', 'e-field', 'e-field-direction'],
    statement: 'A charge q₁ = +2.0 μC is at x = 0 and a charge q₂ = +8.0 μC is at x = 0.30 m. Take k = 8.99 × 10⁹ N m²/C².',
    variables: [
      { sym: 'q₁, q₂', meaning: 'the two charges', unit: 'C' },
      { sym: 'x', meaning: 'position on the line', unit: 'm' },
    ],
    diagram: 'charges',
    parts: [
      {
        id: 'a',
        prompt: 'Find the point between the charges where the electric field is zero.',
        answer: { value: 0.1, unit: 'm', tolerance: 0.02 },
        hints: ['Between two like charges the fields point in opposite directions.', 'k q₁ / x² = k q₂ / (0.30 − x)²', 'Take square roots: (0.30 − x) / x = √(q₂ / q₁) = 2.'],
        solution: ['k q₁ / x² = k q₂ / (0.30 − x)²', '(0.30 − x) / x = √(8.0 / 2.0) = 2', 'x = 0.10 m — closer to the smaller charge, as it must be.'],
        marks: [
          { criterion: 'Equal magnitudes of the two fields', points: 1 },
          { criterion: 'x = 0.10 m', points: 1 },
          { criterion: 'Comments that the point lies nearer the smaller charge', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'Find the magnitude of the force between the charges.',
        answer: { value: 1.6, unit: 'N', tolerance: 0.02 },
        hints: ['F = k q₁ q₂ / r²'],
        solution: ['F = 8.99 × 10⁹ × 2.0 × 10⁻⁶ × 8.0 × 10⁻⁶ / 0.30² = 1.60 N (repulsive)'],
        marks: [{ criterion: 'Value 1.6 N, repulsive', points: 2 }],
      },
    ],
  },
  {
    id: 'oly-rc',
    title: 'Charging a capacitor through a resistor',
    topic: 'em',
    stage: 2,
    kind: 'theory',
    minutes: 25,
    prerequisites: ['e-capacitors', 'e-cap-energy', 'e-kvl'],
    statement: 'An uncharged capacitor C = 100 μF is connected through a resistor R = 20 kΩ to a battery of emf ε = 9.0 V at t = 0.',
    variables: [
      { sym: 'τ', meaning: 'time constant R C', unit: 's' },
      { sym: 'V_C', meaning: 'voltage across the capacitor', unit: 'V' },
    ],
    parts: [
      {
        id: 'a',
        prompt: 'Starting from Kirchhoff’s loop rule, derive V_C(t) and find the time when V_C = 6.0 V.',
        answer: { value: 2.2, unit: 's', tolerance: 0.02 },
        hints: ['ε = I R + Q / C with I = dQ/dt.', 'The solution is V_C = ε (1 − e^(−t/τ)) with τ = R C.', 't = −τ ln(1 − V_C / ε)'],
        solution: ['ε = R dQ/dt + Q/C ⇒ V_C(t) = ε (1 − e^(−t/τ)), τ = R C = 2.0 s', '6.0 = 9.0 (1 − e^(−t/2.0)) ⇒ e^(−t/2.0) = 1/3', 't = 2.0 × ln 3 = 2.20 s'],
        marks: [
          { criterion: 'Loop equation with I = dQ/dt', points: 1 },
          { criterion: 'Solves the differential equation with V_C(0) = 0', points: 2 },
          { criterion: 'Value 2.2 s', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'How much energy is turned into heat in the resistor while the capacitor charges fully?',
        answer: { value: 4.05, unit: 'mJ', tolerance: 0.02 },
        hints: ['The battery delivers Q ε = C ε² in total.', 'The capacitor stores ½ C ε².'],
        solution: ['Energy from the battery: C ε² = 8.1 mJ', 'Stored: ½ C ε² = 4.05 mJ', 'Heat: the difference, 4.05 mJ — exactly half, whatever the value of R.'],
        marks: [
          { criterion: 'Battery energy C ε²', points: 1 },
          { criterion: 'Heat = ½ C ε² = 4.05 mJ', points: 1 },
          { criterion: 'Notes that it does not depend on R', points: 1 },
        ],
      },
    ],
  },
  {
    id: 'oly-rails',
    title: 'A rod gliding on magnetic rails',
    topic: 'em',
    stage: 3,
    kind: 'theory',
    minutes: 35,
    prerequisites: ['e-induction', 'e-wire-force', 'm-kinetic'],
    statement: 'A metal rod of mass m = 0.050 kg slides without friction on two horizontal rails L = 0.40 m apart, joined at one end by a resistor R = 0.20 Ω (all other resistance negligible). A uniform vertical magnetic field B = 0.50 T fills the region. The rod is given a speed v₀ = 2.0 m/s and released.',
    variables: [
      { sym: 'm', meaning: 'mass of the rod', unit: 'kg' },
      { sym: 'L', meaning: 'separation of the rails', unit: 'm' },
      { sym: 'B', meaning: 'magnetic flux density', unit: 'T' },
      { sym: 'τ', meaning: 'time constant of the motion', unit: 's' },
    ],
    diagram: 'rails',
    parts: [
      {
        id: 'a',
        prompt: 'Show that v(t) = v₀ e^(−t/τ) and find τ.',
        answer: { value: 0.25, unit: 's', tolerance: 0.02 },
        hints: ['Induced emf ε = B L v, current I = B L v / R.', 'The magnetic force on the rod is B I L and opposes the motion (Lenz).', 'm dv/dt = −B² L² v / R'],
        solution: ['ε = B L v, I = B L v / R, F = B I L = B² L² v / R', 'm dv/dt = −(B² L² / R) v ⇒ v = v₀ e^(−t/τ)', 'τ = m R / (B² L²) = 0.050 × 0.20 / (0.25 × 0.16) = 0.25 s'],
        marks: [
          { criterion: 'emf and current', points: 1 },
          { criterion: 'Retarding force B² L² v / R with the right direction', points: 2 },
          { criterion: 'Exponential solution and τ', points: 1 },
          { criterion: 'Value 0.25 s', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'How far does the rod travel before it stops?',
        answer: { value: 0.5, unit: 'm', tolerance: 0.02 },
        hints: ['Integrate v(t) from 0 to ∞.'],
        solution: ['x = ∫ v₀ e^(−t/τ) dt = v₀ τ = 2.0 × 0.25 = 0.50 m', 'The rod never quite stops, but its total distance is finite.'],
        marks: [
          { criterion: 'x = v₀ τ', points: 1 },
          { criterion: 'Value 0.50 m', points: 1 },
        ],
      },
      {
        id: 'c',
        prompt: 'What total charge flows through the resistor? Check that the heat produced equals the rod’s initial kinetic energy.',
        answer: { value: 0.5, unit: 'C', tolerance: 0.02 },
        hints: ['Q = ∫ I dt = (B L / R) ∫ v dt', 'Heat: ∫ I² R dt.'],
        solution: ['Q = B L x / R = 0.50 × 0.40 × 0.50 / 0.20 = 0.50 C', 'Heat = ∫ (B L v)² / R dt = (B² L² v₀² / R) × τ/2 = ½ m v₀² = 0.10 J ✓'],
        marks: [
          { criterion: 'Q = B L x / R = 0.50 C', points: 1 },
          { criterion: 'Energy check equals ½ m v₀²', points: 2 },
        ],
      },
    ],
  },
  // ───────────── Thermodynamics ─────────────
  {
    id: 'oly-mixing',
    title: 'Mixing hot and cold water',
    topic: 'thermo',
    stage: 1,
    kind: 'theory',
    minutes: 15,
    prerequisites: ['a-specific-heat', 'a-internal'],
    statement: '0.20 kg of water at 80 °C is poured into 0.30 kg of water at 20 °C in an insulated cup of negligible heat capacity.',
    variables: [{ sym: 'T_f', meaning: 'final temperature', unit: '°C' }],
    parts: [
      {
        id: 'a',
        prompt: 'Find the final temperature.',
        answer: { value: 44, unit: '°C', tolerance: 0.01 },
        hints: ['Energy lost by the hot water = energy gained by the cold water.', 'm₁ c (80 − T_f) = m₂ c (T_f − 20)'],
        solution: ['0.20 (80 − T_f) = 0.30 (T_f − 20)', 'T_f = (0.20 × 80 + 0.30 × 20) / 0.50 = 44 °C', 'The specific heat capacity cancels because both are water.'],
        marks: [
          { criterion: 'Energy balance', points: 1 },
          { criterion: 'Value 44 °C', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'Is the mixing reversible? Estimate the total entropy change, using ΔS = m c ln(T_f/T_i) with temperatures in kelvin (c = 4180 J/(kg K)).',
        answer: { value: 8.8, unit: 'J/K', tolerance: 0.05 },
        hints: ['Convert to kelvin: 353.15 K, 293.15 K, 317.15 K.', 'Hot water: ΔS < 0; cold water: ΔS > 0. Add them.'],
        solution: ['ΔS_hot = 0.20 × 4180 × ln(317.15/353.15) = −89.9 J/K', 'ΔS_cold = 0.30 × 4180 × ln(317.15/293.15) = +98.7 J/K', 'Total ΔS = +8.8 J/K > 0: entropy is created, so the mixing is irreversible.'],
        marks: [
          { criterion: 'Uses kelvin temperatures', points: 1 },
          { criterion: 'Opposite signs for the two parts', points: 1 },
          { criterion: 'Positive total: irreversible', points: 1 },
        ],
      },
    ],
  },
  {
    id: 'oly-compression',
    title: 'Squeezing a gas two ways',
    topic: 'thermo',
    stage: 2,
    kind: 'theory',
    minutes: 25,
    prerequisites: ['a-gas', 'a-gas-work', 'a-thermo'],
    statement: 'One mole of an ideal diatomic gas (C_V = 5R/2, γ = 1.4) at 300 K is compressed to half its volume, either slowly at constant temperature, or quickly with no heat exchange. R = 8.314 J/(mol K).',
    variables: [
      { sym: 'γ', meaning: 'ratio of heat capacities C_P/C_V' },
      { sym: 'W', meaning: 'work done ON the gas', unit: 'J' },
    ],
    parts: [
      {
        id: 'a',
        prompt: 'Work done on the gas in the isothermal compression.',
        answer: { value: 1729, unit: 'J', tolerance: 0.01 },
        hints: ['W_on = −∫ p dV with p = n R T / V.'],
        solution: ['W_on = n R T ln(V₁/V₂) = 1 × 8.314 × 300 × ln 2 = 1729 J'],
        marks: [
          { criterion: 'Integral of p dV at constant T', points: 1 },
          { criterion: 'Value 1.73 kJ', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'Final temperature in the adiabatic compression.',
        answer: { value: 395.9, unit: 'K', tolerance: 0.01 },
        hints: ['T V^(γ − 1) is constant in a reversible adiabatic process.'],
        solution: ['T₂ = T₁ (V₁/V₂)^(γ − 1) = 300 × 2^0.4 = 395.9 K'],
        marks: [
          { criterion: 'T V^(γ−1) = constant', points: 1 },
          { criterion: 'Value 396 K', points: 1 },
        ],
      },
      {
        id: 'c',
        prompt: 'Work done on the gas in the adiabatic compression. Explain why it is larger than in (a).',
        answer: { value: 1992, unit: 'J', tolerance: 0.01 },
        hints: ['No heat flows, so W_on = ΔU = n C_V ΔT.'],
        solution: ['W_on = n C_V (T₂ − T₁) = 1 × 20.79 × 95.9 = 1992 J', 'With no heat leaving, the gas warms, so its pressure rises faster during the squeeze: more work is needed than when heat can flow out.'],
        marks: [
          { criterion: 'W_on = n C_V ΔT', points: 1 },
          { criterion: 'Value 1.99 kJ', points: 1 },
          { criterion: 'Explanation in terms of pressure on the p–V diagram', points: 1 },
        ],
      },
    ],
  },
  {
    id: 'oly-finite-engine',
    title: 'An engine between two finite bodies',
    topic: 'thermo',
    stage: 3,
    kind: 'theory',
    minutes: 35,
    prerequisites: ['a-engines', 'a-thermo', 'a-heat'],
    statement: 'Two identical bodies, each of constant heat capacity C = 1000 J/K, start at T₁ = 400 K and T₂ = 100 K. A reversible heat engine works between them until they reach the same temperature T_f.',
    variables: [
      { sym: 'C', meaning: 'heat capacity of each body', unit: 'J/K' },
      { sym: 'T_f', meaning: 'common final temperature', unit: 'K' },
      { sym: 'W', meaning: 'total work delivered', unit: 'J' },
    ],
    parts: [
      {
        id: 'a',
        prompt: 'Use the fact that the total entropy does not change to find T_f.',
        answer: { value: 200, unit: 'K', tolerance: 0.01 },
        hints: ['ΔS of a body heated from T_i to T_f is C ln(T_f / T_i).', 'C ln(T_f/T₁) + C ln(T_f/T₂) = 0'],
        solution: ['C ln(T_f/T₁) + C ln(T_f/T₂) = 0 ⇒ T_f² = T₁ T₂', 'T_f = √(400 × 100) = 200 K'],
        marks: [
          { criterion: 'Entropy of each body', points: 1 },
          { criterion: 'Total entropy change zero for a reversible engine', points: 1 },
          { criterion: 'T_f = √(T₁T₂) = 200 K', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'Find the total work delivered.',
        answer: { value: 100000, unit: 'J', tolerance: 0.01 },
        hints: ['Energy conservation: W = heat out of the hot body − heat into the cold body.'],
        solution: ['W = C (T₁ − T_f) − C (T_f − T₂) = C (T₁ + T₂ − 2 T_f)', 'W = 1000 × (500 − 400) = 1.0 × 10⁵ J'],
        marks: [
          { criterion: 'Energy balance', points: 1 },
          { criterion: 'Value 1.0 × 10⁵ J', points: 1 },
        ],
      },
      {
        id: 'c',
        prompt: 'Compare with simply putting the bodies in contact. What is the final temperature then, and why is no work obtained?',
        answer: { value: 250, unit: 'K', tolerance: 0.01 },
        hints: ['With no engine, energy is conserved as heat only.'],
        solution: ['T = (T₁ + T₂)/2 = 250 K', 'The arithmetic mean is above the geometric mean (200 K): the extra internal energy is exactly the work the reversible engine could have extracted, now lost as entropy is created.'],
        marks: [
          { criterion: 'Value 250 K', points: 1 },
          { criterion: 'Links the lost work to entropy production (AM ≥ GM)', points: 2 },
        ],
      },
    ],
  },
  // ───────────── Waves and optics ─────────────
  {
    id: 'oly-lens',
    title: 'Image from a converging lens',
    topic: 'waves',
    stage: 1,
    kind: 'theory',
    minutes: 15,
    prerequisites: ['w-lenses', 'w-ray-diagrams'],
    statement: 'An object stands 30 cm in front of a thin converging lens of focal length f = 10 cm.',
    variables: [
      { sym: 'u', meaning: 'object distance', unit: 'cm' },
      { sym: 'v', meaning: 'image distance', unit: 'cm' },
    ],
    parts: [
      {
        id: 'a',
        prompt: 'Find the image distance (real images positive).',
        answer: { value: 15, unit: 'cm', tolerance: 0.01 },
        hints: ['1/f = 1/u + 1/v (real-is-positive convention).'],
        solution: ['1/v = 1/10 − 1/30 = 2/30', 'v = 15 cm, a real image on the far side'],
        marks: [{ criterion: 'Lens equation and v = 15 cm', points: 2 }],
      },
      {
        id: 'b',
        prompt: 'Find the magnification (a negative value means inverted).',
        answer: { value: -0.5, unit: '', tolerance: 0.01 },
        hints: ['m = −v / u'],
        solution: ['m = −15 / 30 = −0.5: inverted and half the size'],
        marks: [{ criterion: 'm = −0.5 with interpretation', points: 2 }],
      },
      {
        id: 'c',
        prompt: 'Limiting case: what happens to the image as the object approaches the focal point (u → f)?',
        choice: { options: ['The image moves to infinity', 'The image moves to the lens', 'The image stays at 2f'], answer: 0 },
        hints: ['Look at 1/v = 1/f − 1/u as u → f.'],
        solution: ['1/v → 0, so v → ∞: the rays leave parallel, which is how a projector or a magnifier set to infinity works.'],
        marks: [{ criterion: 'v → ∞ with reason', points: 1 }],
      },
    ],
  },
  {
    id: 'oly-glass-slit',
    title: 'A glass sheet over one slit',
    topic: 'waves',
    stage: 2,
    kind: 'theory',
    minutes: 20,
    prerequisites: ['w-interference', 'w-light-interference', 'w-refraction'],
    statement: 'In a double-slit experiment with light of wavelength λ = 600 nm, a thin glass sheet of refractive index n = 1.50 is placed over one slit. The central bright fringe moves to where the 5th bright fringe used to be.',
    variables: [
      { sym: 't', meaning: 'thickness of the glass', unit: 'μm' },
      { sym: 'n', meaning: 'refractive index' },
    ],
    diagram: 'two-slits',
    parts: [
      {
        id: 'a',
        prompt: 'Find the thickness of the sheet.',
        answer: { value: 6.0, unit: 'μm', tolerance: 0.02 },
        hints: ['The glass adds an optical path (n − 1) t to one beam.', 'A shift of N fringes means the extra path is N λ.'],
        solution: ['(n − 1) t = N λ', 't = 5 × 600 nm / 0.50 = 6.0 μm'],
        marks: [
          { criterion: 'Extra optical path (n − 1) t', points: 2 },
          { criterion: 'Value 6.0 μm', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'Towards which slit does the pattern move?',
        choice: { options: ['Towards the covered slit', 'Away from the covered slit', 'It does not move sideways'], answer: 0 },
        hints: ['The central fringe sits where the two optical paths are equal.'],
        solution: ['The covered beam has the longer optical path, so equal paths occur closer to the covered slit: the pattern shifts towards it.'],
        marks: [{ criterion: 'Direction with reason', points: 1 }],
      },
    ],
  },
  {
    id: 'oly-soap-film',
    title: 'The colour of a soap film',
    topic: 'waves',
    stage: 3,
    kind: 'theory',
    minutes: 30,
    prerequisites: ['w-light-interference', 'w-refraction', 'w-em-spectrum'],
    statement: 'A soap film (n = 1.33) of thickness 300 nm, with air on both sides, is lit with white light at normal incidence.',
    variables: [
      { sym: 't', meaning: 'film thickness', unit: 'nm' },
      { sym: 'm', meaning: 'order (0, 1, 2 …)' },
    ],
    parts: [
      {
        id: 'a',
        prompt: 'Explain why the condition for strong reflection is 2 n t = (m + ½) λ.',
        hints: ['One of the two reflections happens at a boundary to a higher index; the other does not.'],
        solution: ['Reflection at air → film (higher n) gives a half-wave phase change; film → air does not.', 'The round trip adds 2 n t of optical path, so constructive interference needs 2 n t = (m + ½) λ.'],
        marks: [
          { criterion: 'One phase reversal identified', points: 2 },
          { criterion: 'Round-trip optical path 2 n t', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'Which visible wavelength is reflected most strongly?',
        answer: { value: 532, unit: 'nm', tolerance: 0.01 },
        hints: ['λ = 2 n t / (m + ½) = 798 nm / (m + ½). Try m = 0, 1, 2.'],
        solution: ['m = 0: 1596 nm (infrared); m = 1: 532 nm (green); m = 2: 319 nm (ultraviolet)', 'The film looks green.'],
        marks: [
          { criterion: 'Lists the orders and rejects the invisible ones', points: 1 },
          { criterion: 'Value 532 nm', points: 1 },
        ],
      },
      {
        id: 'c',
        prompt: 'Limiting case: why does a film look black just before it bursts (t ≪ λ)?',
        hints: ['Let t → 0 in the path difference, keeping the phase change.'],
        solution: ['As t → 0 the path difference vanishes but the half-wave phase change remains, so the two reflections cancel for every wavelength: no reflected light — the film looks black.'],
        marks: [{ criterion: 'Destructive interference for all λ from the phase change alone', points: 2 }],
      },
    ],
  },
  // ───────────── Modern physics ─────────────
  {
    id: 'oly-photoelectric',
    title: 'Stopping the photoelectrons',
    topic: 'modern',
    stage: 1,
    kind: 'theory',
    minutes: 15,
    prerequisites: ['a-photoelectric', 'a-duality'],
    statement: 'Light of wavelength 250 nm falls on a metal with work function φ = 4.50 eV. Use h c = 1240 eV nm.',
    variables: [
      { sym: 'φ', meaning: 'work function', unit: 'eV' },
      { sym: 'V_s', meaning: 'stopping potential', unit: 'V' },
    ],
    parts: [
      {
        id: 'a',
        prompt: 'Find the stopping potential.',
        answer: { value: 0.46, unit: 'V', tolerance: 0.03 },
        hints: ['Photon energy E = h c / λ.', 'e V_s = E − φ'],
        solution: ['E = 1240 / 250 = 4.96 eV', 'e V_s = 4.96 − 4.50 = 0.46 eV, so V_s = 0.46 V'],
        marks: [
          { criterion: 'Photon energy', points: 1 },
          { criterion: 'Value 0.46 V', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'What is the longest wavelength that releases any electrons?',
        answer: { value: 275.6, unit: 'nm', tolerance: 0.01 },
        hints: ['At threshold the photon energy equals φ.'],
        solution: ['λ_max = h c / φ = 1240 / 4.50 = 276 nm'],
        marks: [{ criterion: 'Value 276 nm', points: 1 }],
      },
    ],
  },
  {
    id: 'oly-balmer',
    title: 'The red line of hydrogen',
    topic: 'modern',
    stage: 2,
    kind: 'theory',
    minutes: 20,
    prerequisites: ['a-energy-levels', 'a-atom'],
    statement: 'In the Bohr model the hydrogen levels are E_n = −13.6 eV / n². Use h c = 1240 eV nm.',
    variables: [{ sym: 'E_n', meaning: 'energy of level n', unit: 'eV' }],
    parts: [
      {
        id: 'a',
        prompt: 'Find the wavelength of the photon emitted in the transition n = 3 → n = 2.',
        answer: { value: 656, unit: 'nm', tolerance: 0.01 },
        hints: ['ΔE = 13.6 (1/4 − 1/9) eV'],
        solution: ['ΔE = 13.6 × 5/36 = 1.889 eV', 'λ = 1240 / 1.889 = 656 nm — the red Hα line'],
        marks: [
          { criterion: 'Energy difference', points: 1 },
          { criterion: 'Value 656 nm', points: 1 },
        ],
      },
      {
        id: 'b',
        prompt: 'Limiting case: what is the shortest wavelength in the series of transitions ending on n = 2?',
        answer: { value: 364.7, unit: 'nm', tolerance: 0.01 },
        hints: ['The series limit is the transition from n → ∞.'],
        solution: ['ΔE = 13.6 / 4 = 3.40 eV', 'λ = 1240 / 3.40 = 365 nm'],
        marks: [{ criterion: 'Series limit and value 365 nm', points: 2 }],
      },
    ],
  },
  {
    id: 'oly-muons',
    title: 'Muons reaching the ground',
    topic: 'modern',
    stage: 3,
    kind: 'theory',
    minutes: 30,
    prerequisites: ['a-time-dilation', 'a-length-contraction', 'a-half-life'],
    statement: 'Muons are produced 15 km above the ground and travel straight down at v = 0.995 c. Their mean lifetime at rest is τ₀ = 2.2 μs. Take c = 3.00 × 10⁸ m/s.',
    variables: [
      { sym: 'γ', meaning: 'Lorentz factor', unit: '' },
      { sym: 'τ₀', meaning: 'mean lifetime at rest', unit: 's' },
    ],
    parts: [
      {
        id: 'a',
        prompt: 'Find γ.',
        answer: { value: 10.01, unit: '', tolerance: 0.01 },
        hints: ['γ = 1 / √(1 − v²/c²)'],
        solution: ['γ = 1 / √(1 − 0.995²) = 1 / √0.009975 = 10.01'],
        marks: [{ criterion: 'Value 10.0', points: 1 }],
      },
      {
        id: 'b',
        prompt: 'In the Earth’s frame, what is the mean distance a muon travels before decaying (in km)?',
        answer: { value: 6.57, unit: 'km', tolerance: 0.02 },
        hints: ['In the Earth frame the lifetime is dilated to γ τ₀.'],
        solution: ['d = v γ τ₀ = 0.995 × 3.00 × 10⁸ × 10.01 × 2.2 × 10⁻⁶ = 6.57 km', 'Without relativity it would be only v τ₀ ≈ 0.66 km.'],
        marks: [
          { criterion: 'Uses γ τ₀', points: 1 },
          { criterion: 'Value 6.6 km and the comparison', points: 1 },
        ],
      },
      {
        id: 'c',
        prompt: 'What fraction of the muons reach the ground? Show that the muon’s own frame (length contraction) gives the same answer.',
        answer: { value: 0.102, unit: '', tolerance: 0.03 },
        hints: ['N/N₀ = e^(−d/λ) with λ the mean decay length.', 'In the muon frame the 15 km shrinks to 15/γ km while the lifetime is τ₀.'],
        solution: ['N/N₀ = e^(−15 / 6.57) = e^(−2.28) = 0.102', 'Muon frame: distance 15 / 10.01 = 1.50 km at speed v takes 5.02 μs = 2.28 τ₀ — the same exponent, as it must be.'],
        marks: [
          { criterion: 'Exponential decay law', points: 1 },
          { criterion: 'Value ≈ 0.10', points: 1 },
          { criterion: 'Consistency check in the muon frame', points: 2 },
        ],
      },
    ],
  },
  // ───────────── Experimental ─────────────
  {
    id: 'oly-pendulum-lab',
    title: 'Measuring g with a pendulum — and catching a timing error',
    topic: 'mechanics',
    stage: 3,
    kind: 'experimental',
    minutes: 50,
    prerequisites: ['w-pendulum', 'f-uncertainty', 'f-graphs'],
    statement:
      'A student times 10 oscillations of a simple pendulum three times for each of six lengths L (measured to the centre of the bob, uncertainty ±1 mm). The small-angle model is T = 2π √(L/g). Use the mean of the three timings, divided by 10, as the period T.',
    variables: [
      { sym: 'L', meaning: 'length of the pendulum', unit: 'm' },
      { sym: 'T', meaning: 'period', unit: 's' },
      { sym: 'δ', meaning: 'a constant timing offset per period', unit: 's' },
    ],
    diagram: 'pendulum',
    data: {
      caption: 'Time for 10 oscillations, three trials per length',
      columns: ['L (m)', 't₁ (s)', 't₂ (s)', 't₃ (s)'],
      rows: PENDULUM_DATA,
    },
    parts: [
      {
        id: 'a',
        prompt: 'Which graph should be a straight line through the origin if the model is right?',
        choice: { options: ['T² against L', 'T against L', 'T against 1/L', 'log T against L'], answer: 0 },
        hints: ['Square both sides of T = 2π √(L/g).'],
        solution: ['T² = (4π²/g) L: T² against L is a straight line through the origin with gradient 4π²/g.'],
        marks: [{ criterion: 'T² against L, gradient 4π²/g', points: 2 }],
      },
      {
        id: 'b',
        prompt: 'Fit a straight line (with an intercept) to T² against L. What value of g does the gradient give?',
        answer: { value: 9.7, unit: 'm/s²', tolerance: 0.006 },
        hints: ['Periods: 0.917, 1.205, 1.441, 1.638, 1.814, 1.972 s.', 'Least-squares gradient ≈ 4.07 s²/m.', 'g = 4π² / gradient'],
        solution: ['T = mean/10: 0.9170, 1.2053, 1.4413, 1.6383, 1.8140, 1.9723 s', 'Least-squares fit of T²: gradient 4.070 s²/m, intercept 0.033 s²', 'g = 4π² / 4.070 = 9.70 m/s²'],
        marks: [
          { criterion: 'Periods computed from the mean of the trials', points: 1 },
          { criterion: 'Sensible straight-line fit (least squares or a careful best-fit line)', points: 2 },
          { criterion: 'g ≈ 9.7 m/s²', points: 1 },
        ],
      },
      {
        id: 'c',
        prompt: 'Estimate the uncertainty in g from the fit.',
        answer: { value: 0.031, unit: 'm/s²', tolerance: 0.5 },
        hints: ['The standard error of the gradient is about 0.013 s²/m.', 'Δg / g = Δ(gradient) / gradient'],
        solution: ['Residual scatter s ≈ 0.008 s²; gradient error ≈ s / √Σ(L − L̄)² ≈ 0.013 s²/m', 'Δg = g × 0.013 / 4.07 ≈ 0.03 m/s², so g = 9.70 ± 0.03 m/s²', 'The repeated timings scatter by only ≈ 0.02 s, consistent with this.'],
        marks: [
          { criterion: 'Uncertainty from the gradient (or from max/min lines)', points: 2 },
          { criterion: 'Correct propagation to g, result about ±0.03 m/s²', points: 1 },
        ],
      },
      {
        id: 'd',
        prompt: 'The fit has a positive intercept (0.033 ± 0.008 s²) and the residuals form an arch. Suppose every period is measured too long by a constant δ: T = 2π √(L/g) + δ. Which graph is then a straight line? Find δ.',
        answer: { value: 0.022, unit: 's', tolerance: 0.2 },
        hints: ['With an offset, T (not T²) is linear in √L.', 'Plot T against √L: gradient 2π/√g, intercept δ.', 'Least-squares: gradient ≈ 2.003 s/√m, intercept ≈ 0.022 s.'],
        solution: ['T = (2π/√g) √L + δ: T against √L is a straight line with intercept δ', 'Fit: gradient 2.003 ± 0.005 s m^(−1/2), intercept δ = 0.022 ± 0.004 s', 'Its residuals show no pattern, unlike the T² fit, so the offset model explains them.'],
        marks: [
          { criterion: 'Chooses T against √L', points: 1 },
          { criterion: 'δ ≈ 0.02 s from the intercept', points: 1 },
          { criterion: 'Compares residual patterns of the two fits', points: 1 },
        ],
      },
      {
        id: 'e',
        prompt: 'With the offset allowed for, what is g?',
        answer: { value: 9.84, unit: 'm/s²', tolerance: 0.006 },
        hints: ['Use the gradient of T against √L.', 'g = (2π / gradient)²'],
        solution: ['g = (2π / 2.003)² = 9.84 m/s²', 'From the gradient uncertainty (±0.005): g = 9.84 ± 0.05 m/s², consistent with the accepted 9.81 m/s²'],
        marks: [
          { criterion: 'Corrected g ≈ 9.84 m/s² from the T against √L gradient', points: 1 },
          { criterion: 'Uncertainty of about ±0.05 m/s² stated', points: 1 },
        ],
      },
      {
        id: 'f',
        prompt: 'Explain the timing error: what physical cause could make every period too long by the same δ?',
        hints: ['δ is per period. How large is it over the 10 oscillations that were actually timed?', 'Think about how a person starts and stops a stopwatch.'],
        solution: ['δ ≈ 0.022 s per period is ≈ 0.2 s over each timing of 10 oscillations.', 'The same extra time in every timing suggests a human reaction-time delay: stopping the watch late (or starting it early) by about 0.2 s.', 'A constant error per timing becomes a constant offset per period because every timing covered the same number of oscillations.'],
        marks: [
          { criterion: 'Converts δ to ≈ 0.2 s per timing of 10 oscillations', points: 1 },
          { criterion: 'Identifies a systematic reaction-time delay of the timer', points: 1 },
          { criterion: 'Explains why it is the same for every length (same number of oscillations timed)', points: 1 },
        ],
      },
      {
        id: 'g',
        prompt: 'Propose one improvement to the method that would reduce the effect of δ, and say why it works.',
        hints: ['The delay happens once per timing, not once per oscillation.', 'Where in the swing is the bob easiest to time precisely?'],
        solution: ['Time more oscillations per run (for example 50): the same ≈ 0.2 s delay is shared over five times as many periods.', 'Start and stop the timing as the bob passes the lowest point, against a fixed mark, where it moves fastest and the moment is sharpest.', 'Or use a light gate and electronic timer, which removes the human delay altogether.'],
        marks: [
          { criterion: 'A practical change (more oscillations, lowest-point fiducial mark, or a light gate)', points: 1 },
          { criterion: 'Explains how it reduces the effect of the constant delay', points: 1 },
        ],
      },
    ],
  },

  // ───────────── v6: original experimental investigations ─────────────
  {
    id: 'oly-cell-lab',
    title: 'The hidden resistor inside a cell',
    topic: 'em',
    stage: 2,
    kind: 'experimental',
    minutes: 35,
    prerequisites: ['e-ohm', 'f-graphs', 'f-uncertainty'],
    statement:
      'A student connects a cell to a variable resistor with an ammeter in series and a voltmeter across the cell’s terminals. For each setting they record the current I and the terminal voltage V. The model is V = ε − I r, where ε is the emf and r the internal resistance. Meter uncertainties: V ± 0.001 V, I ± 0.005 A.',
    variables: [
      { sym: 'V', meaning: 'terminal voltage', unit: 'V' },
      { sym: 'I', meaning: 'current', unit: 'A' },
      { sym: 'ε', meaning: 'emf of the cell', unit: 'V' },
      { sym: 'r', meaning: 'internal resistance', unit: 'Ω' },
    ],
    data: { caption: 'Terminal voltage against current', columns: ['I (A)', 'V (V)'], rows: CELL_DATA },
    parts: [
      {
        id: 'a',
        prompt: 'Which graph is a straight line if the model is right, and what do its gradient and intercept give?',
        choice: { options: ['V against I: intercept ε, gradient −r', 'V against 1/I: intercept r, gradient ε', 'V² against I: intercept ε², gradient −r', 'I against V: intercept r, gradient ε'], answer: 0 },
        hints: ['Compare V = ε − I r with y = c + m x.'],
        solution: ['V = ε + (−r) I: V against I is a straight line with intercept ε and gradient −r.'],
        marks: [{ criterion: 'V against I, intercept ε, gradient −r', points: 2 }],
      },
      {
        id: 'b',
        prompt: 'Fit a straight line to the data. What is the emf ε?',
        answer: { value: 1.521, unit: 'V', tolerance: 0.004 },
        hints: ['Least-squares or a careful best-fit line through all seven points.', 'Extrapolate to I = 0.'],
        solution: ['Least-squares fit: V = 1.521 − 0.843 I', 'ε is the intercept: ε = 1.521 V (±0.003 V from the fit)'],
        marks: [
          { criterion: 'A sensible straight-line fit using all the data', points: 1 },
          { criterion: 'ε = 1.52 V from the intercept', points: 1 },
        ],
      },
      {
        id: 'c',
        prompt: 'What is the internal resistance r?',
        answer: { value: 0.843, unit: 'Ω', tolerance: 0.02 },
        hints: ['r is minus the gradient.'],
        solution: ['Gradient = −0.843 V/A, so r = 0.843 Ω'],
        marks: [
          { criterion: 'Uses the gradient, not a single pair of readings', points: 1 },
          { criterion: 'r ≈ 0.84 Ω with the unit', points: 1 },
        ],
      },
      {
        id: 'd',
        prompt: 'Estimate the uncertainty in r from the scatter of the points.',
        answer: { value: 0.007, unit: 'Ω', tolerance: 0.5 },
        hints: ['Residual scatter is about 0.004 V.', 'Standard error of the gradient ≈ s / √Σ(I − Ī)², with Σ(I − Ī)² = 0.28 A².'],
        solution: ['Residuals have standard deviation s ≈ 0.0036 V', 'Δr ≈ s / √0.28 ≈ 0.007 Ω, so r = 0.843 ± 0.007 Ω', 'Max/min-gradient lines give a similar range (accept 0.004–0.012 Ω).'],
        marks: [
          { criterion: 'Uncertainty from the fit or from max/min lines', points: 1 },
          { criterion: 'Result of the order of ±0.01 Ω', points: 1 },
        ],
      },
      {
        id: 'e',
        prompt: 'When the student repeats the highest-current reading after a minute, V has dropped a little. Explain a likely cause and how to change the procedure.',
        hints: ['What happens to a cell, and the wires, when a large current flows for a while?'],
        solution: ['A large current warms the cell and the resistor, and the cell’s chemistry briefly changes (polarisation), so ε and r drift during the experiment.', 'Take each reading quickly and switch off between readings, and take the readings in a mixed order so that drift does not masquerade as a trend.'],
        marks: [
          { criterion: 'Identifies heating or polarisation changing the cell during the run', points: 1 },
          { criterion: 'Short readings with the circuit switched off in between', points: 1 },
          { criterion: 'Random or alternating order of readings to expose drift', points: 1 },
        ],
      },
    ],
  },
  {
    id: 'oly-lens-lab',
    title: 'Finding the focal length of a lens',
    topic: 'waves',
    stage: 2,
    kind: 'experimental',
    minutes: 35,
    prerequisites: ['w-lenses', 'f-graphs', 'f-uncertainty'],
    statement:
      'An illuminated object, a thin converging lens and a screen sit on an optical bench. For each object distance u the screen is moved until the image is sharp, and the image distance v is read. For a thin lens (real distances positive) 1/u + 1/v = 1/f. Both distances are read to ±2 mm.',
    variables: [
      { sym: 'u', meaning: 'object distance', unit: 'm' },
      { sym: 'v', meaning: 'image distance', unit: 'm' },
      { sym: 'f', meaning: 'focal length', unit: 'm' },
    ],
    data: { caption: 'Sharp-image positions', columns: ['u (m)', 'v (m)'], rows: LENS_DATA },
    parts: [
      {
        id: 'a',
        prompt: 'Which graph should be a straight line with gradient −1?',
        choice: { options: ['1/v against 1/u', 'v against u', 'v against 1/u', 'uv against u + v'], answer: 0 },
        hints: ['Rewrite the lens equation as 1/v = … .'],
        solution: ['1/v = −1/u + 1/f: 1/v against 1/u has gradient −1 and both intercepts equal to 1/f.'],
        marks: [{ criterion: '1/v against 1/u, gradient −1, intercepts 1/f', points: 2 }],
      },
      {
        id: 'b',
        prompt: 'Fit a straight line. What focal length do the data give?',
        answer: { value: 0.1, unit: 'm', tolerance: 0.02 },
        hints: ['1/u runs from 2.0 to 6.67 m⁻¹.', 'Fit gives an intercept on the 1/v axis of about 9.94 m⁻¹ and on the 1/u axis of about 10.06 m⁻¹.'],
        solution: ['Least-squares: 1/v = −0.988 (1/u) + 9.94 m⁻¹', 'The two intercepts, 9.94 and 10.06 m⁻¹, average 10.0 m⁻¹', 'f = 1 / 10.0 = 0.100 m'],
        marks: [
          { criterion: 'Converts to reciprocals and fits a line', points: 1 },
          { criterion: 'Uses the intercept(s) for 1/f', points: 1 },
          { criterion: 'f = 0.100 m (accept 0.098–0.102 m)', points: 1 },
        ],
      },
      {
        id: 'c',
        prompt: 'Is the measured gradient consistent with the thin-lens model? Give its value and uncertainty.',
        answer: { value: -0.99, unit: '', tolerance: 0.03 },
        hints: ['Gradient standard error ≈ 0.03.'],
        solution: ['Gradient = −0.988 ± 0.027, which includes −1: the thin-lens model fits these data.'],
        marks: [
          { criterion: 'Gradient ≈ −0.99 with an uncertainty of a few hundredths', points: 1 },
          { criterion: 'Concludes it is consistent with −1', points: 1 },
        ],
      },
      {
        id: 'd',
        prompt: 'Name the largest source of uncertainty in this experiment and one way to reduce it.',
        hints: ['Which reading involves a judgement?'],
        solution: ['Judging where the image is sharpest: the image looks sharp over a range of a few millimetres, worst when v is large.', 'Approach the sharp position from both sides and take the mean of the two positions; repeat each reading; or use a smaller aperture to make the in-focus position easier to judge.'],
        marks: [
          { criterion: 'Identifies judging the sharp-image position (depth of focus)', points: 1 },
          { criterion: 'A practical improvement, such as approaching from both sides and averaging', points: 1 },
        ],
      },
    ],
  },
];

export const getOlyProblem = (id: string) => OLYMPIAD.find((p) => p.id === id);
export const partPoints = (p: OlyPart) => p.marks.reduce((a, m) => a + m.points, 0);
export const problemPoints = (p: OlyProblem) => p.parts.reduce((a, x) => a + partPoints(x), 0);
