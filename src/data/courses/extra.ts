import type { Unit } from '../../types';

/**
 * Units added in v2. They are appended to the END of their courses so that nothing a v1 student
 * had already unlocked becomes locked again.
 */

export const staticsFluids: Unit = {
  id: 'statics-u3',
  title: 'Fluids and Materials',
  description: 'Pressure in solids and liquids, and how materials stretch.',
  lessons: [
    {
      id: 's-pressure',
      title: 'Density and Pressure',
      tagline: 'Why snowshoes work and dams are thicker at the bottom',
      concepts: [
        { heading: 'Pressure is force per area', body: '**Pressure** tells you how concentrated a force is: p = F / A. The same push on a smaller area gives a larger pressure — which is why a drawing pin has a wide head for your thumb and a sharp point for the wall. The unit is the **pascal** (1 Pa = 1 N/m²).' },
        { heading: 'Density', body: '**Density** is mass per unit volume, ρ = m / V. Water is 1000 kg/m³; steel about 7800 kg/m³; air only 1.2 kg/m³. An object floats in a fluid if its average density is lower than the fluid’s.' },
        { heading: 'Pressure in a liquid', body: 'A liquid presses on everything inside it, in **all directions**. The pressure due to the liquid depends only on **depth**, density and g: p = ρ g h. It does not depend on the shape or width of the container. At the surface, the atmosphere already adds about 101 kPa.' },
      ],
      formulas: [
        { name: 'Pressure', expr: 'p = F / A', vars: [{ sym: 'p', meaning: 'pressure', unit: 'Pa (N/m²)' }, { sym: 'F', meaning: 'force acting at right angles to the surface', unit: 'N' }, { sym: 'A', meaning: 'area the force acts on', unit: 'm²' }] },
        { name: 'Pressure due to a liquid column', expr: 'p = ρ · g · h', vars: [{ sym: 'ρ', meaning: 'density of the liquid', unit: 'kg/m³' }, { sym: 'g', meaning: 'gravitational field strength', unit: 'N/kg' }, { sym: 'h', meaning: 'depth below the surface', unit: 'm' }], note: 'This is the pressure added by the liquid alone (gauge pressure). Add atmospheric pressure for the total.' },
      ],
      visual: { kind: 'pressure', caption: 'Lower the sensor and change the liquid. Pressure grows in proportion to depth and density.' },
      questions: [
        { id: 's-pres-q1', type: 'mcq', predict: true, prompt: 'You push a drawing pin into a board. The force on the head and on the point is the same. Where is the pressure greater?', options: ['At the point — the area is much smaller', 'At the head — the area is larger', 'It is equal at both ends', 'There is no pressure at the point'], answer: 0, explanation: 'p = F / A. The same force spread over a tiny area gives a huge pressure — enough to pierce wood — while the wide head keeps the pressure on your thumb low.', hint: 'Same F, very different A.', mistake: 'Force and pressure are not the same thing: the force is equal at both ends, but the pressure is not.' },
        { id: 's-pres-q2', type: 'numeric', prompt: 'A 600 N hiker stands on snowshoes with a total area of 0.30 m². What pressure do they exert on the snow?', answer: 2000, unit: 'Pa', steps: ['p = F / A', 'p = 600 N / 0.30 m²', 'p = 2000 Pa'], explanation: 'p = 600 / 0.30 = 2000 Pa. In ordinary boots (about 0.05 m²) the pressure would be six times larger, so they would sink.', hint: 'Divide the force by the area.', mistake: '180 comes from multiplying F × A. Pressure is force PER area.' },
        { id: 's-pres-q3', type: 'fill', prompt: 'A diver is 5.0 m below the surface of a lake (ρ = 1000 kg/m³, g = 9.8 N/kg).', sentence: 'Pressure due to the water = ___ Pa', answer: 49000, unit: 'Pa', explanation: 'p = ρgh = 1000 × 9.8 × 5.0 = 49 000 Pa — about half an atmosphere on top of the air pressure above.', hint: 'Multiply density, g and depth.' },
        { id: 's-pres-q4', type: 'truefalse', prompt: 'At the same depth, the water pressure in a wide lake is greater than in a narrow well.', answer: false, explanation: 'Liquid pressure depends on depth, density and g only: p = ρgh. The amount of water around you makes no difference.', hint: 'Which quantities appear in p = ρgh?' },
        { id: 's-pres-q5', type: 'order', prompt: 'A box of known mass rests on a table. Put the steps for finding the pressure it exerts in order.', items: ['Find the weight: W = m·g', 'Find the contact area: A = length × width (in m²)', 'Divide: p = W / A', 'State the answer in pascals'], explanation: 'You need a force and an area before you can divide. Converting the dimensions to metres first avoids the most common mistake.', hint: 'You cannot divide until you have both F and A.' },
      ],
      review: ['Pressure p = F / A, in pascals.', 'Density ρ = m / V.', 'Liquid pressure p = ρgh depends on depth, not container shape.', 'It acts in all directions.'],
    },
    {
      id: 's-hooke',
      title: "Elasticity and Hooke's Law",
      tagline: 'How materials stretch — and when they stop springing back',
      concepts: [
        { heading: 'Elastic and plastic', body: 'A material deforms **elastically** if it returns to its original shape when the force is removed, like a spring or a rubber band. Stretch it too far and it deforms **plastically** — it stays permanently bent or stretched.' },
        { heading: "Hooke's law", body: 'For a spring that is not over-stretched, the **extension is proportional to the force**: F = k x. Double the load, double the extension. The constant **k** is the spring constant: a stiff spring has a large k. The law holds up to the **limit of proportionality**.' },
        { heading: 'Stored energy', body: 'Stretching a spring stores **elastic potential energy**: E = ½ k x². It is the area under the force–extension graph. Trampolines, bows and car suspensions all store and release energy this way.' },
      ],
      formulas: [
        { name: "Hooke's law", expr: 'F = k · x', vars: [{ sym: 'F', meaning: 'force applied to the spring', unit: 'N' }, { sym: 'k', meaning: 'spring constant (stiffness)', unit: 'N/m' }, { sym: 'x', meaning: 'extension from the natural length', unit: 'm' }], note: 'Valid only up to the limit of proportionality.' },
        { name: 'Elastic potential energy', expr: 'E = ½ · k · x²', vars: [{ sym: 'E', meaning: 'energy stored in the spring', unit: 'J' }] },
      ],
      visual: { kind: 'spring', caption: 'Hang more load on the spring. The extension follows F = kx until the limit of proportionality.', params: { mode: 'load' } },
      questions: [
        { id: 's-hooke-q1', type: 'mcq', predict: true, prompt: 'A spring stretches 4 cm when a 2 N weight hangs from it. How far will it stretch with 6 N (staying within its limit)?', options: ['12 cm', '8 cm', '6 cm', '24 cm'], answer: 0, explanation: 'Extension is proportional to force. Three times the force gives three times the extension: 3 × 4 cm = 12 cm.', hint: 'How many times bigger is the new force?' },
        { id: 's-hooke-q2', type: 'numeric', prompt: 'A force of 10 N stretches a spring by 0.05 m. What is its spring constant?', answer: 200, unit: 'N/m', steps: ['F = k·x, so k = F / x', 'k = 10 N / 0.05 m', 'k = 200 N/m'], explanation: 'k = F / x = 10 / 0.05 = 200 N/m.', hint: 'Rearrange F = kx for k.', mistake: '0.5 comes from multiplying F × x. Stiffness is force per metre of extension.' },
        { id: 's-hooke-q3', type: 'fill', prompt: 'A spring with k = 200 N/m is stretched by 0.10 m.', sentence: 'Energy stored = ___ J', answer: 1, unit: 'J', explanation: 'E = ½kx² = ½ × 200 × 0.10² = ½ × 200 × 0.01 = 1 J.', hint: 'Square the extension first, then multiply by ½k.', mistake: '10 J forgets to square x; 2 J forgets the ½.' },
        { id: 's-hooke-q4', type: 'graph', prompt: 'This is the force–extension graph for a spring. Up to what extension does it obey Hooke’s law?', graph: { xLabel: 'extension (cm)', yLabel: 'force (N)', series: [{ points: [[0, 0], [2, 4], [4, 8], [5, 9.2], [6, 9.8], [7, 10]] }], xMax: 8, yMax: 12 }, options: ['About 4 cm', 'About 7 cm', 'About 2 cm', 'It never obeys it'], answer: 0, explanation: 'Hooke’s law means a straight line through the origin. The line is straight up to 4 cm (8 N), then curves — that point is the limit of proportionality.', hint: 'Where does the straight line start to bend?' },
        { id: 's-hooke-q5', type: 'spot', errorClass: 'unit', prompt: 'A spring (k = 50 N/m) is stretched by 20 cm. A student calculates the force. Which line contains the mistake?', lines: ['F = k · x', 'x = 20 cm', 'F = 50 × 20', 'F = 1000 N'], answer: 2, explanation: 'The extension must be in metres: 20 cm = 0.20 m, so F = 50 × 0.20 = 10 N. Substituting 20 gives an answer 100 times too large.', hint: 'Check the units of k against the units used for x.' },
      ],
      review: ['Elastic deformation is reversible; plastic is permanent.', "Hooke's law F = kx holds up to the limit of proportionality.", 'Elastic energy stored: E = ½kx².'],
    },
  ],
};

export const wavesOscillationsLight: Unit = {
  id: 'waves-u3',
  title: 'Oscillations and Light',
  description: 'Simple harmonic motion, refraction and interference.',
  lessons: [
    {
      id: 'w-shm',
      title: 'Springs and Oscillations',
      tagline: 'The motion behind every clock, string and wave',
      concepts: [
        { heading: 'Oscillating about equilibrium', body: 'Pull a mass on a spring down and let go: it **oscillates** about its equilibrium position. A **restoring force** always pulls it back towards equilibrium. When that force is proportional to the displacement, the motion is called **simple harmonic motion (SHM)**.' },
        { heading: 'The period', body: 'For a mass on a spring, **T = 2π√(m/k)**. A heavier mass oscillates more slowly; a stiffer spring oscillates faster. Remarkably, the period does **not depend on the amplitude** — a bigger swing just moves faster.' },
        { heading: 'Energy sloshes back and forth', body: 'At the ends of the motion the mass stops for an instant: all the energy is **potential** and the acceleration is greatest. Passing through equilibrium it moves fastest: all the energy is **kinetic** and the resultant force is zero.' },
      ],
      formulas: [
        { name: 'Period of a mass on a spring', expr: 'T = 2π √(m / k)', vars: [{ sym: 'T', meaning: 'period of one oscillation', unit: 's' }, { sym: 'm', meaning: 'oscillating mass', unit: 'kg' }, { sym: 'k', meaning: 'spring constant', unit: 'N/m' }], note: 'Independent of amplitude, as long as the spring obeys Hooke’s law.' },
        { name: 'Frequency', expr: 'f = 1 / T', vars: [{ sym: 'f', meaning: 'oscillations per second', unit: 'Hz' }] },
      ],
      visual: { kind: 'spring', caption: 'Change the mass, stiffness and amplitude. Only two of them change the period.', params: { mode: 'oscillate' } },
      questions: [
        { id: 'w-shm-q1', type: 'mcq', predict: true, prompt: 'A mass bounces on a spring. You pull it twice as far before releasing it. What happens to the period?', options: ['It stays the same', 'It doubles', 'It halves', 'It becomes four times longer'], answer: 0, explanation: 'T = 2π√(m/k) contains no amplitude. The mass travels twice as far but also moves twice as fast, so each oscillation takes the same time.', hint: 'Look at what appears in the formula for T.', mistake: 'It feels as if a bigger swing should take longer, but the larger restoring force exactly compensates.' },
        { id: 'w-shm-q2', type: 'numeric', prompt: 'A 0.50 kg mass hangs on a spring with k = 200 N/m. What is the period of its oscillations?', answer: 0.314, unit: 's', steps: ['T = 2π√(m / k)', 'm / k = 0.50 / 200 = 0.0025 s²', '√0.0025 = 0.05 s', 'T = 2π × 0.05 ≈ 0.314 s'], explanation: 'T = 2π√(0.50/200) = 2π × 0.05 ≈ 0.31 s — about three oscillations each second.', hint: 'Divide m by k first, then take the square root.', mistake: '125.7 comes from using k/m — check that the units give seconds.' },
        { id: 'w-shm-q3', type: 'truefalse', prompt: 'At maximum displacement, an oscillating mass has zero speed and its greatest acceleration.', answer: true, explanation: 'At the turning points the mass is momentarily at rest, but the spring is stretched most, so the restoring force — and the acceleration — is at its maximum.', hint: 'Where is the spring force largest?' },
        { id: 'w-shm-q4', type: 'mcq', prompt: 'The mass on a spring is made four times larger. The period…', options: ['Doubles', 'Quadruples', 'Halves', 'Stays the same'], answer: 0, explanation: 'T ∝ √m. √4 = 2, so the period doubles.', hint: 'The mass sits under a square root.', mistake: 'Quadrupling would mean T ∝ m. The square root makes the effect weaker.' },
        { id: 'w-shm-q5', type: 'match', prompt: 'Match each term with its meaning.', pairs: [{ left: 'Equilibrium position', right: 'Where the resultant force is zero' }, { left: 'Amplitude', right: 'Maximum displacement from equilibrium' }, { left: 'Period', right: 'Time for one complete oscillation' }, { left: 'Restoring force', right: 'Always points towards equilibrium' }], explanation: 'These four ideas describe every oscillator, from a guitar string to atoms in a crystal.', hint: 'Two of them are about position, one about time, one about force.' },
      ],
      review: ['SHM: restoring force proportional to displacement.', 'Mass–spring period T = 2π√(m/k), independent of amplitude.', 'Energy alternates between kinetic and potential.'],
    },
    {
      id: 'w-refraction',
      title: 'Refraction of Light',
      tagline: 'Why a straw looks bent and fibre optics carry the internet',
      concepts: [
        { heading: 'Light changes speed', body: 'Light travels more slowly in water or glass than in air. When it crosses a boundary at an angle, the change of speed makes it change direction: this is **refraction**. Entering a denser medium it bends **towards the normal**; leaving, it bends away.' },
        { heading: "Snell's law", body: 'The **refractive index** n = c / v measures how much a medium slows light (air ≈ 1.00, water 1.33, glass ≈ 1.5). Angles measured from the normal obey **n₁ sin θ₁ = n₂ sin θ₂**.' },
        { heading: 'Total internal reflection', body: 'Going from a denser to a less dense medium, the refracted ray bends away from the normal. Beyond the **critical angle** there is no refracted ray at all: every bit of light is reflected. This **total internal reflection** traps light inside optical fibres.' },
      ],
      formulas: [
        { name: "Snell's law", expr: 'n₁ · sin θ₁ = n₂ · sin θ₂', vars: [{ sym: 'n₁, n₂', meaning: 'refractive indices of the two media', unit: 'no unit' }, { sym: 'θ₁', meaning: 'angle of incidence (from the normal)', unit: '°' }, { sym: 'θ₂', meaning: 'angle of refraction (from the normal)', unit: '°' }] },
        { name: 'Refractive index and critical angle', expr: 'n = c / v      sin θc = n₂ / n₁', vars: [{ sym: 'c', meaning: 'speed of light in a vacuum, 3.0 × 10⁸', unit: 'm/s' }, { sym: 'θc', meaning: 'critical angle (only when n₁ > n₂)', unit: '°' }] },
      ],
      visual: { kind: 'refraction', caption: 'Swing the incoming ray and swap the media. Watch for the moment the refracted ray disappears.' },
      questions: [
        { id: 'w-refr-q1', type: 'mcq', prompt: 'A ray of light passes from air into glass at an angle. Which way does it bend?', options: ['Towards the normal', 'Away from the normal', 'It does not bend', 'Back along its own path'], answer: 0, explanation: 'Glass is optically denser (n ≈ 1.5), so light slows down and bends towards the normal: the refraction angle is smaller than the incidence angle.', hint: 'Light slows down in glass.' },
        { id: 'w-refr-q2', type: 'numeric', prompt: 'Light travels from air (n = 1.00) into water (n = 1.33) with an angle of incidence of 40°. What is the angle of refraction?', answer: 28.9, unit: '°', tolerance: 0.015, steps: ['n₁ sin θ₁ = n₂ sin θ₂', 'sin θ₂ = (1.00 × sin 40°) / 1.33 = 0.6428 / 1.33 = 0.4833', 'θ₂ = sin⁻¹(0.4833) ≈ 28.9°'], explanation: 'sin θ₂ = sin 40° / 1.33 = 0.483, so θ₂ ≈ 28.9° — smaller than 40°, bent towards the normal.', hint: 'Find sin θ₂ first, then use inverse sine.', mistake: '30.1° comes from dividing the angle itself by 1.33. Snell’s law works with the sines of the angles.' },
        { id: 'w-refr-q3', type: 'fill', prompt: 'Light inside a glass block (n = 1.50) reaches the boundary with air (n = 1.00).', sentence: 'Critical angle = ___ °', answer: 41.8, unit: '°', tolerance: 0.015, explanation: 'sin θc = n₂ / n₁ = 1.00 / 1.50 = 0.667, so θc ≈ 41.8°. Any ray hitting the surface at a larger angle is totally reflected.', hint: 'sin θc = n₂ / n₁.' },
        { id: 'w-refr-q4', type: 'truefalse', prompt: 'Total internal reflection can happen when light travels from air into water.', answer: false, explanation: 'It only happens going from a denser medium to a less dense one (n₁ > n₂), for example from water into air. Going into a denser medium, there is always a refracted ray.', hint: 'Which way must the ray bend for it to "miss" the second medium?' },
        { id: 'w-refr-q5', type: 'fill', prompt: 'Glass has a refractive index of 1.5 (c = 3.0 × 10⁸ m/s). Type e.g. 2e8.', sentence: 'Speed of light in the glass = ___ m/s', answer: 2e8, unit: 'm/s', explanation: 'v = c / n = 3.0 × 10⁸ / 1.5 = 2.0 × 10⁸ m/s.', hint: 'n = c / v, so v = c / n.' },
      ],
      review: ['Refraction: light changes direction because its speed changes.', "Snell's law: n₁ sin θ₁ = n₂ sin θ₂.", 'Total internal reflection needs n₁ > n₂ and an angle above the critical angle.'],
    },
    {
      id: 'w-interference',
      title: 'Interference and Diffraction',
      tagline: 'When waves meet, they add',
      concepts: [
        { heading: 'Superposition', body: 'When two waves meet, their displacements **add**. In step (in phase), crest meets crest and they build a bigger wave: **constructive interference**. Exactly out of step, crest meets trough and they cancel: **destructive interference**.' },
        { heading: 'Path difference', body: 'Two sources in step produce a bright or loud spot wherever the **path difference** is a whole number of wavelengths (nλ), and a dark or quiet spot where it is a half-number ((n + ½)λ). Young’s double-slit fringes were the first proof that light is a wave.' },
        { heading: 'Diffraction', body: 'Waves **spread out** when they pass through a gap or round an obstacle. The spreading is strongest when the gap is about the **same size as the wavelength** — which is why you can hear round a doorway (sound: λ ≈ 1 m) but not see round it (light: λ ≈ 0.0005 mm).' },
      ],
      formulas: [
        { name: 'Conditions for interference', expr: 'bright: Δ = n·λ      dark: Δ = (n + ½)·λ', vars: [{ sym: 'Δ', meaning: 'path difference between the two waves', unit: 'm' }, { sym: 'n', meaning: 'a whole number: 0, 1, 2 …', unit: '—' }, { sym: 'λ', meaning: 'wavelength', unit: 'm' }] },
        { name: 'Double-slit fringe spacing', expr: 'w = λ · D / s', vars: [{ sym: 'w', meaning: 'distance between neighbouring bright fringes', unit: 'm' }, { sym: 'D', meaning: 'distance from slits to screen', unit: 'm' }, { sym: 's', meaning: 'separation of the two slits', unit: 'm' }], note: 'Valid when the screen is far away compared with the slit separation.' },
      ],
      visual: { kind: 'superposition', caption: 'Slide the phase difference from 0 to 180° and watch the resultant grow and vanish.' },
      questions: [
        { id: 'w-intf-q1', type: 'mcq', prompt: 'Two identical waves meet exactly out of phase (crest on trough). What is the result?', options: ['They cancel: zero displacement', 'A wave with double the amplitude', 'A wave with double the frequency', 'Nothing changes'], answer: 0, explanation: 'Displacements add: +A and −A give zero at every point. This is complete destructive interference.', hint: 'Add a crest of +A to a trough of −A.' },
        { id: 'w-intf-q2', type: 'numeric', prompt: 'Light of wavelength 600 nm passes through two slits 0.50 mm apart and reaches a screen 2.0 m away. What is the fringe spacing, in millimetres?', answer: 2.4, unit: 'mm', steps: ['w = λD / s', 'λ = 600 nm = 6.0 × 10⁻⁷ m,  s = 0.50 mm = 5.0 × 10⁻⁴ m', 'w = (6.0 × 10⁻⁷ × 2.0) / 5.0 × 10⁻⁴ = 2.4 × 10⁻³ m', 'w = 2.4 mm'], explanation: 'w = λD/s = 2.4 × 10⁻³ m = 2.4 mm. A tiny wavelength becomes a visible pattern because D/s is large.', hint: 'Convert nm and mm to metres before substituting.', mistake: 'Leaving λ in nm or s in mm gives answers wrong by factors of 10³ or more.' },
        { id: 'w-intf-q3', type: 'truefalse', prompt: 'Diffraction is most noticeable when the gap is much larger than the wavelength.', answer: false, explanation: 'Spreading is strongest when the gap is about one wavelength wide. A much wider gap lets the wave through almost undisturbed.', hint: 'Compare sound and light at a doorway.' },
        { id: 'w-intf-q4', type: 'mcq', prompt: 'At a point, the path difference between two in-step sources is 2.5 wavelengths. What is observed there?', options: ['Destructive interference (a minimum)', 'Constructive interference (a maximum)', 'No interference', 'A wave of double frequency'], answer: 0, explanation: '2.5λ = (2 + ½)λ. A half-wavelength shift puts crest on trough, so the waves cancel.', hint: 'Is 2.5 a whole number or a half-number of wavelengths?' },
        { id: 'w-intf-q5', type: 'mcq', prompt: 'You can hear someone talking round a doorway, but you cannot see them. Why?', options: ['Sound wavelengths are similar to the doorway width, so sound diffracts strongly; light’s are far smaller', 'Sound travels faster than light', 'Light cannot pass through air round corners because it is too bright', 'Sound waves are transverse'], answer: 0, explanation: 'Speech has wavelengths of about 0.3–3 m, comparable with a 0.8 m doorway. Visible light’s wavelength is about a millionth of that, so it barely spreads.', hint: 'Compare each wavelength with the size of the gap.' },
      ],
      review: ['Superposition: displacements add.', 'Path difference nλ → constructive; (n + ½)λ → destructive.', 'Diffraction is strongest when gap ≈ wavelength.', 'Double slit: w = λD / s.'],
    },
  ],
};

export const advancedThermal: Unit = {
  id: 'advanced-u4',
  title: 'Thermal Physics',
  description: 'How gases behave and how heat gets from place to place.',
  lessons: [
    {
      id: 'a-gas',
      title: 'Gas Laws',
      tagline: 'Pressure, volume and temperature are linked',
      concepts: [
        { heading: 'Where gas pressure comes from', body: 'Gas molecules fly around at hundreds of metres per second. Every collision with the container wall gives it a tiny push; billions of collisions per second add up to a steady **pressure**.' },
        { heading: 'Squeezing and heating', body: 'At constant temperature, halving the volume doubles the pressure: **pV = constant** (Boyle’s law) — molecules hit the walls twice as often. At constant volume, pressure is proportional to the **kelvin** temperature: hotter molecules hit harder and more often.' },
        { heading: 'The ideal gas equation', body: 'Both rules combine into **pV = nRT**, where n is the amount of gas in moles and R = 8.31 J/(mol·K). Temperatures must be in **kelvin** — a gas at 0 °C still has plenty of pressure. The model works well for real gases that are not too cold or too compressed.' },
      ],
      formulas: [
        { name: 'Combined gas law (fixed amount of gas)', expr: 'p₁V₁ / T₁ = p₂V₂ / T₂', vars: [{ sym: 'p', meaning: 'pressure', unit: 'Pa' }, { sym: 'V', meaning: 'volume', unit: 'm³' }, { sym: 'T', meaning: 'absolute temperature', unit: 'K' }], note: 'T must be in kelvin: T(K) = T(°C) + 273.' },
        { name: 'Ideal gas equation', expr: 'p · V = n · R · T', vars: [{ sym: 'n', meaning: 'amount of gas', unit: 'mol' }, { sym: 'R', meaning: 'molar gas constant, 8.31', unit: 'J/(mol·K)' }] },
      ],
      visual: { kind: 'gas-law', caption: 'Push the piston and heat the gas. The pressure follows pV = nRT.' },
      questions: [
        { id: 'a-gas-q1', type: 'mcq', predict: true, prompt: 'You slowly push a piston in until the gas has half its original volume, keeping the temperature constant. What happens to the pressure?', options: ['It doubles', 'It halves', 'It stays the same', 'It becomes four times larger'], answer: 0, explanation: 'pV is constant at fixed temperature. Halving V means the molecules hit the walls twice as often, so p doubles.', hint: 'pV = constant.' },
        { id: 'a-gas-q2', type: 'numeric', prompt: 'A gas occupies 2.0 L at 100 kPa. It is compressed to 0.50 L at constant temperature. What is the new pressure, in kPa?', answer: 400, unit: 'kPa', steps: ['p₁V₁ = p₂V₂', 'p₂ = p₁V₁ / V₂ = (100 × 2.0) / 0.50', 'p₂ = 400 kPa'], explanation: 'The volume is 4 times smaller, so the pressure is 4 times larger: 400 kPa.', hint: 'p₂ = p₁V₁ / V₂.', mistake: '25 kPa comes from scaling the wrong way — compressing a gas raises its pressure.' },
        { id: 'a-gas-q3', type: 'numeric', errorClass: 'unit', prompt: 'A sealed, rigid container of gas is heated from 27 °C to 327 °C. By what factor does the pressure increase?', answer: 2, unit: '× the original pressure', steps: ['Convert to kelvin: 27 °C = 300 K, 327 °C = 600 K', 'At constant volume, p ∝ T', 'p₂ / p₁ = 600 / 300 = 2'], explanation: 'In kelvin the temperature doubles (300 K → 600 K), so the pressure doubles.', hint: 'Convert both temperatures to kelvin first.', mistake: '327 / 27 ≈ 12 uses Celsius. Gas laws only work with absolute temperature.' },
        { id: 'a-gas-q4', type: 'truefalse', prompt: 'Doubling the Celsius temperature of a gas at constant volume doubles its pressure.', answer: false, explanation: 'Pressure is proportional to the kelvin temperature. Going from 20 °C to 40 °C is 293 K to 313 K — an increase of only 7%.', hint: 'What is 20 °C and 40 °C in kelvin?' },
        { id: 'a-gas-q5', type: 'fill', prompt: 'One mole of an ideal gas is at 300 K in a 0.025 m³ container (R = 8.31 J/mol·K).', sentence: 'Pressure = ___ Pa', answer: 99720, unit: 'Pa', explanation: 'p = nRT / V = 1 × 8.31 × 300 / 0.025 ≈ 99 700 Pa — almost exactly atmospheric pressure.', hint: 'Rearrange pV = nRT for p.' },
      ],
      review: ['Gas pressure comes from molecular collisions.', 'Constant T: pV = constant. Constant V: p ∝ T (kelvin).', 'Ideal gas: pV = nRT.'],
    },
    {
      id: 'a-heat',
      title: 'Heat Transfer',
      tagline: 'Conduction, convection and radiation',
      concepts: [
        { heading: 'Conduction', body: 'In a solid, energy passes from particle to neighbouring particle. **Metals** conduct well because their free electrons carry energy quickly; wood, plastic and trapped air conduct poorly — they are **insulators**. The rate of conduction grows with area and temperature difference, and falls with thickness.' },
        { heading: 'Convection', body: 'In liquids and gases, heated fluid expands, becomes less dense and **rises**; cooler fluid sinks to replace it. These **convection currents** heat a room from a radiator, drive sea breezes and stir a pan of soup.' },
        { heading: 'Radiation', body: 'Every object emits **infrared radiation** — electromagnetic waves that need **no medium**. This is how the Sun warms the Earth across empty space. Dark, matt surfaces are the best emitters and absorbers; shiny surfaces are the worst.' },
      ],
      formulas: [
        { name: 'Rate of heat conduction', expr: 'P = k · A · ΔT / d', vars: [{ sym: 'P', meaning: 'energy transferred per second', unit: 'W' }, { sym: 'k', meaning: 'thermal conductivity of the material', unit: 'W/(m·K)' }, { sym: 'A', meaning: 'area', unit: 'm²' }, { sym: 'ΔT', meaning: 'temperature difference across it', unit: 'K' }, { sym: 'd', meaning: 'thickness', unit: 'm' }], note: 'Steady conduction through a flat, uniform layer.' },
      ],
      visual: { kind: 'heat-transfer', caption: 'Change the material and thickness of the wall and see how fast energy leaks through.' },
      questions: [
        { id: 'a-heat-q1', type: 'match', prompt: 'Match each term with its description.', pairs: [{ left: 'Conduction', right: 'Energy passed between neighbouring particles' }, { left: 'Convection', right: 'Warm fluid rises, cool fluid sinks' }, { left: 'Radiation', right: 'Infrared waves; works through a vacuum' }, { left: 'Insulator', right: 'Material with low thermal conductivity' }], explanation: 'Conduction dominates in solids, convection in fluids, and radiation needs no material at all.', hint: 'Only one of them can cross empty space.' },
        { id: 'a-heat-q2', type: 'numeric', prompt: 'A single-glazed window (k = 0.80 W/m·K) has area 2.0 m² and thickness 4.0 mm. It is 15 K warmer inside than outside. At what rate does it conduct heat?', answer: 6000, unit: 'W', steps: ['P = kAΔT / d', 'd = 4.0 mm = 0.0040 m', 'P = (0.80 × 2.0 × 15) / 0.0040', 'P = 24 / 0.0040 = 6000 W'], explanation: 'P = 6000 W by this simple model — which is why real windows rely on air layers either side, and double glazing, to cut the loss dramatically.', hint: 'Convert the thickness to metres.', mistake: 'Using d = 4 gives 6 W — a factor of 1000 too small.' },
        { id: 'a-heat-q3', type: 'mcq', prompt: 'How does energy from the Sun reach the Earth?', options: ['Radiation', 'Conduction', 'Convection', 'All three equally'], answer: 0, explanation: 'Space is almost a perfect vacuum, so there are no particles to conduct or convect. Only electromagnetic radiation can cross it.', hint: 'What is between the Sun and the Earth?' },
        { id: 'a-heat-q4', type: 'truefalse', prompt: 'Double glazing reduces heat loss mainly because the trapped layer of gas is a poor conductor.', answer: true, explanation: 'Still air or argon conducts about 30 times worse than glass, and the narrow gap keeps convection small.', hint: 'Compare the conductivity of air with glass.' },
        { id: 'a-heat-q5', type: 'mcq', predict: true, prompt: 'You double the thickness of an insulating wall, keeping everything else the same. The rate of heat loss by conduction…', options: ['Halves', 'Doubles', 'Stays the same', 'Falls to a quarter'], answer: 0, explanation: 'P = kAΔT / d, so P is inversely proportional to d. Twice the thickness, half the rate.', hint: 'Where does d sit in the formula?' },
      ],
      review: ['Conduction: particle to particle; metals are good, air is poor.', 'Convection: density-driven currents in fluids.', 'Radiation: infrared waves, no medium needed.', 'Conduction rate P = kAΔT / d.'],
    },
  ],
};

export const advancedSpaceNuclear: Unit = {
  id: 'advanced-u5',
  title: 'Space and Nuclear Physics',
  description: 'Satellites, orbits and the physics of the nucleus.',
  lessons: [
    {
      id: 'a-orbits',
      title: 'Orbital Mechanics',
      tagline: 'How to fall around a planet and keep missing it',
      concepts: [
        { heading: 'An orbit is free fall', body: 'A satellite is always falling towards the Earth — but it moves sideways so fast that the ground curves away beneath it at the same rate. Gravity supplies exactly the **centripetal force** needed for the circular path.' },
        { heading: 'Circular orbit speed', body: 'Setting gravity equal to the centripetal force gives **v = √(GM/r)**. The satellite’s own mass cancels: a bolt and a space station at the same height orbit at the same speed. Higher orbits are **slower** and take longer: T² ∝ r³ (Kepler’s third law).' },
        { heading: 'Ellipses and escape', body: 'Launch faster than the circular speed and the orbit stretches into an **ellipse**. At **√2 times** the circular speed the satellite has just enough energy to **escape** and never return. Slower than circular, it falls onto a lower ellipse — or into the atmosphere.' },
      ],
      formulas: [
        { name: 'Circular orbit speed', expr: 'v = √(G · M / r)', vars: [{ sym: 'G', meaning: 'gravitational constant, 6.67 × 10⁻¹¹', unit: 'N·m²/kg²' }, { sym: 'M', meaning: 'mass of the central body', unit: 'kg' }, { sym: 'r', meaning: 'orbit radius, measured from the centre of the body', unit: 'm' }], note: 'Only for a circular orbit. r is height PLUS the planet’s radius.' },
        { name: 'Period and escape speed', expr: 'T = 2π √(r³ / GM)      v_esc = √(2GM / r)', vars: [{ sym: 'T', meaning: 'orbital period', unit: 's' }, { sym: 'v_esc', meaning: 'escape speed from distance r', unit: 'm/s' }] },
      ],
      visual: { kind: 'kepler', caption: 'Raise the orbit: the satellite slows down and the period grows faster than the radius.' },
      questions: [
        { id: 'a-orb-q1', type: 'mcq', predict: true, prompt: 'A satellite is moved to a higher circular orbit. What happens to its speed and period?', options: ['Slower speed, longer period', 'Faster speed, shorter period', 'Faster speed, longer period', 'Both stay the same'], answer: 0, explanation: 'v = √(GM/r) falls as r grows, and the path is also longer, so the period T = 2π√(r³/GM) rises sharply.', hint: 'Look at where r appears in each formula.' },
        { id: 'a-orb-q2', type: 'numeric', prompt: 'The ISS orbits at r = 6.77 × 10⁶ m from Earth’s centre. Taking GM = 3.99 × 10¹⁴ m³/s², what is its orbital speed?', answer: 7677, unit: 'm/s', tolerance: 0.02, steps: ['v = √(GM / r)', 'GM / r = 3.99 × 10¹⁴ / 6.77 × 10⁶ = 5.89 × 10⁷ m²/s²', 'v = √(5.89 × 10⁷) ≈ 7680 m/s'], explanation: 'v ≈ 7.7 km/s — about 27 600 km/h, circling the Earth every 92 minutes.', hint: 'Divide GM by r, then take the square root.' },
        { id: 'a-orb-q3', type: 'truefalse', prompt: 'A heavier satellite must travel faster than a lighter one to stay in the same circular orbit.', answer: false, explanation: 'The satellite’s mass cancels from GMm/r² = mv²/r. Orbital speed depends only on the central mass and the radius.', hint: 'Which mass survives in v = √(GM/r)?' },
        { id: 'a-orb-q4', type: 'fill', prompt: 'Close to the Earth’s surface, the circular orbital speed is 7.9 km/s.', sentence: 'Escape speed from the same distance ≈ ___ km/s', answer: 11.2, unit: 'km/s', tolerance: 0.015, explanation: 'v_esc = √2 × v_circular = 1.414 × 7.9 ≈ 11.2 km/s.', hint: 'Escape speed is √2 times the circular speed at the same radius.' },
        { id: 'a-orb-q5', type: 'order', prompt: 'Put the steps of the derivation of the circular orbit speed in order.', items: ['Gravity provides the centripetal force', 'G·M·m / r² = m·v² / r', 'Cancel m and one r:  G·M / r = v²', 'Take the square root:  v = √(GM / r)'], explanation: 'The physics is the first line; everything after it is algebra. The satellite mass m cancelling is the key result.', hint: 'Start with the physical idea, then write the equation.' },
      ],
      review: ['An orbit is continuous free fall.', 'Circular speed v = √(GM/r), independent of satellite mass.', 'Higher orbit → slower and longer period (T² ∝ r³).', 'Escape speed = √2 × circular speed.'],
    },
    {
      id: 'a-nuclear',
      title: 'Nuclear Physics',
      tagline: 'Inside the atom’s tiny, dense core',
      concepts: [
        { heading: 'The nucleus', body: 'Almost all of an atom’s mass sits in a nucleus about 100 000 times smaller than the atom. It contains **protons** (which set the element) and **neutrons**. **Isotopes** of an element have the same number of protons but different numbers of neutrons: carbon-12 and carbon-14.' },
        { heading: 'Radioactive decay', body: 'Unstable nuclei decay by emitting **alpha** particles (helium nuclei), **beta** particles (fast electrons) or **gamma** rays (high-energy electromagnetic waves). Decay is **random**: nobody can say when one nucleus will decay, and heating or squeezing it makes no difference.' },
        { heading: 'Half-life and nuclear energy', body: 'Although single decays are random, a large sample is predictable: after one **half-life**, half the nuclei have decayed. In **fission** (splitting heavy nuclei) and **fusion** (joining light ones) a little mass disappears and becomes a lot of energy: E = mc².' },
      ],
      formulas: [
        { name: 'Radioactive decay', expr: 'N = N₀ · (½)^(t / T½)', vars: [{ sym: 'N', meaning: 'undecayed nuclei (or activity) remaining', unit: '— (or Bq)' }, { sym: 'N₀', meaning: 'starting number (or activity)', unit: '— (or Bq)' }, { sym: 't', meaning: 'time elapsed', unit: 'same unit as T½' }, { sym: 'T½', meaning: 'half-life', unit: 's, h, years…' }], note: 'A statistical law: accurate for large numbers of nuclei.' },
        { name: 'Nucleon number', expr: 'A = Z + N', vars: [{ sym: 'A', meaning: 'nucleon (mass) number', unit: '—' }, { sym: 'Z', meaning: 'proton (atomic) number', unit: '—' }, { sym: 'N', meaning: 'neutron number', unit: '—' }] },
      ],
      visual: { kind: 'decay', caption: 'Step forward one half-life at a time. Each nucleus decays at random, but the total follows the curve.' },
      questions: [
        { id: 'a-nuc-q1', type: 'match', prompt: 'Match each term with its description.', pairs: [{ left: 'Alpha', right: 'Helium nucleus; stopped by paper' }, { left: 'Beta', right: 'Fast electron; stopped by a few mm of aluminium' }, { left: 'Gamma', right: 'Electromagnetic wave; reduced by thick lead' }, { left: 'Half-life', right: 'Time for half the nuclei to decay' }], explanation: 'Alpha is the most ionising and least penetrating; gamma is the opposite.', hint: 'The heaviest particle is the easiest to stop.' },
        { id: 'a-nuc-q2', type: 'numeric', prompt: 'A source has an activity of 800 Bq and a half-life of 6 hours. What is its activity after 18 hours?', answer: 100, unit: 'Bq', steps: ['Number of half-lives = 18 h / 6 h = 3', 'Halve three times: 800 → 400 → 200 → 100', 'Activity = 100 Bq'], explanation: 'Three half-lives leave (½)³ = 1/8 of the original: 800 / 8 = 100 Bq.', hint: 'How many half-lives fit into 18 hours?', mistake: '267 Bq comes from dividing by 3. Each half-life halves what is left — it does not subtract a fixed amount.' },
        { id: 'a-nuc-q3', type: 'mcq', prompt: 'Carbon has 6 protons. How many neutrons are in a nucleus of carbon-14?', options: ['8', '6', '14', '20'], answer: 0, explanation: 'The number 14 is the nucleon number A. N = A − Z = 14 − 6 = 8 neutrons.', hint: 'A = Z + N.' },
        { id: 'a-nuc-q4', type: 'truefalse', prompt: 'Heating a radioactive source makes it decay faster.', answer: false, explanation: 'Decay happens inside the nucleus and is unaffected by temperature, pressure or chemistry. That reliability is what makes radioactive dating possible.', hint: 'Heat affects how atoms move, not what happens inside a nucleus.' },
        { id: 'a-nuc-q5', type: 'fill', prompt: 'A sample is left for four half-lives.', sentence: 'Percentage of the original nuclei remaining = ___ %', answer: 6.25, unit: '%', explanation: '(½)⁴ = 1/16 = 0.0625 = 6.25%.', hint: 'Halve 100% four times.' },
      ],
      review: ['Nucleus = protons + neutrons; isotopes differ in neutron number.', 'Alpha, beta, gamma: decay is random and unaffected by conditions.', 'After n half-lives, (½)ⁿ remains.', 'Fission and fusion convert mass to energy.'],
    },
  ],
};
