import type { Unit } from '../../types';

/** Units added in v3, appended to the end of their courses (existing lesson order is unchanged). */

export const foundationsNumbers: Unit = {
  id: 'foundations-u3',
  title: 'Numbers in Physics',
  description: 'Scientific notation, significant figures, conversions and dimensions.',
  lessons: [
    {
      id: 'f-notation',
      title: 'Scientific Notation and Significant Figures',
      tagline: 'Writing very large and very small numbers honestly',
      level: 1,
      concepts: [
        { heading: 'Powers of ten', body: 'Physics deals with numbers from 0.000 000 000 1 m (an atom) to 150 000 000 000 m (Earth to Sun). **Scientific notation** writes them as **a × 10ⁿ** with 1 ≤ a < 10: 1 × 10⁻¹⁰ m and 1.5 × 10¹¹ m. To **multiply**, multiply the numbers and **add the powers**; to divide, subtract them.' },
        { heading: 'Significant figures', body: '**Significant figures** are the digits that carry real information. Leading zeros do not count: 0.0042 has **two**. Zeros after the decimal point do count: 2.50 has **three**, and tells you more than 2.5.' },
        { heading: 'Rounding answers', body: 'A calculated answer cannot be more precise than the data it came from. When you multiply or divide, give the answer to the **same number of significant figures as the least precise value**. A calculator showing 5.754 does not make your measurement that good.' },
      ],
      formulas: [
        { name: 'Multiplying in scientific notation', expr: '(a × 10ᵐ) × (b × 10ⁿ) = (a·b) × 10ᵐ⁺ⁿ', vars: [{ sym: 'a, b', meaning: 'numbers between 1 and 10', unit: '' }, { sym: 'm, n', meaning: 'powers of ten', unit: '' }], note: 'If a·b is 10 or more, move the decimal point and add one to the power.' },
      ],
      visual: { kind: 'prefix-scale', caption: 'Slide across the powers of ten. Each step multiplies the size by 10.' },
      worked: { title: 'Dividing in scientific notation', steps: ['(6.0 × 10²⁴) ÷ (3.0 × 10⁸)', 'Divide the numbers: 6.0 ÷ 3.0 = 2.0', 'Subtract the powers: 24 − 8 = 16', 'Answer: 2.0 × 10¹⁶'] },
      objectives: ['Write numbers in scientific notation', 'Multiply and divide powers of ten', 'Count significant figures and round answers sensibly'],
      realWorld: 'A calculator shows ten digits whether or not your ruler deserves them.',
      questions: [
        { id: 'f-not-q1', type: 'mcq', prompt: 'How is 0.00072 written in scientific notation?', options: ['7.2 × 10⁻⁴', '7.2 × 10⁴', '72 × 10⁻⁵', '0.72 × 10⁻³'], answer: 0, explanation: 'Move the decimal point four places to the right to get 7.2, so the power is −4. The number in front must be between 1 and 10.', hint: 'How many places must the decimal point move to give a number between 1 and 10?', mistake: '72 × 10⁻⁵ has the same value but is not standard form, because 72 is not between 1 and 10.' },
        { id: 'f-not-q2', type: 'numeric', prompt: 'Light travels at 3.0 × 10⁸ m/s. How far does it travel in 2.0 × 10³ s? (You can type 6e11 for 6 × 10¹¹.)', answer: 6e11, unit: 'm', steps: ['d = v × t', 'Multiply the numbers: 3.0 × 2.0 = 6.0', 'Add the powers: 8 + 3 = 11', 'd = 6.0 × 10¹¹ m'], explanation: '6.0 × 10¹¹ m — four times the distance from the Earth to the Sun, in about half an hour.', hint: 'Multiply the front numbers and add the powers of ten.' },
        { id: 'f-not-q3', type: 'mcq', prompt: 'How many significant figures are there in 0.04050?', options: ['4', '3', '5', '6'], answer: 0, explanation: 'The leading zeros only place the decimal point. The significant digits are 4, 0, 5 and the final 0: four in total.', hint: 'Leading zeros never count; trailing zeros after the decimal point do.' },
        { id: 'f-not-q4', type: 'truefalse', prompt: 'Writing a length as 2.5 m or as 2.50 m tells you exactly the same thing about the measurement.', answer: false, explanation: '2.50 m claims the length is known to the nearest centimetre; 2.5 m only to the nearest ten centimetres. The extra zero is information.', hint: 'How precise is each number claiming to be?' },
        { id: 'f-not-q5', type: 'fill', prompt: 'A rectangle measures 4.2 m by 1.37 m. A calculator gives 5.754 m².', sentence: 'Area to the correct number of significant figures = ___ m²', answer: 5.8, unit: 'm²', tolerance: 0.001, explanation: 'The least precise value, 4.2 m, has two significant figures, so the answer is given to two: 5.8 m².', hint: 'Which measurement has the fewest significant figures?', mistake: '5.754 m² claims far more precision than a length known only as 4.2 m can give.' },
      ],
      review: ['Scientific notation: a × 10ⁿ with 1 ≤ a < 10.', 'Multiply: add the powers. Divide: subtract them.', 'Leading zeros are not significant; trailing zeros after the point are.', 'Round to the least precise piece of data.'],
    },
    {
      id: 'f-dimensions',
      title: 'Unit Conversion and Dimensional Analysis',
      tagline: 'A way to catch wrong equations before you calculate',
      level: 2,
      concepts: [
        { heading: 'Chains of conversion factors', body: 'To convert, multiply by fractions **equal to 1** until the unwanted units cancel: 90 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 25 m/s. For areas and volumes the factor is **squared or cubed**: 1 m² = 10⁴ cm² and 1 m³ = 10⁶ cm³.' },
        { heading: 'Dimensions', body: 'Every mechanical quantity is built from **mass (M)**, **length (L)** and **time (T)**. Speed has dimensions L T⁻¹, force M L T⁻², energy M L² T⁻². The dimensions say what kind of quantity it is, whatever units you use.' },
        { heading: 'Checking equations', body: 'Both sides of a correct equation must have the **same dimensions**. The check cannot prove an equation right — numbers like ½ and 2π are invisible to it — but it can prove one **wrong** in seconds.' },
      ],
      formulas: [
        { name: 'Dimensions of common quantities', expr: '[v] = L T⁻¹   [F] = M L T⁻²   [E] = M L² T⁻²', vars: [{ sym: 'M', meaning: 'mass', unit: 'kg' }, { sym: 'L', meaning: 'length', unit: 'm' }, { sym: 'T', meaning: 'time', unit: 's' }], note: 'Square brackets mean "the dimensions of".' },
      ],
      visual: { kind: 'quantity-anatomy', caption: 'Pull a measurement apart into its value, its unit and the base units inside it.' },
      worked: { title: 'Checking v² = 2as', steps: ['Left side: [v²] = (L T⁻¹)² = L² T⁻²', 'Right side: [a·s] = (L T⁻²) × L = L² T⁻²', 'Both sides are L² T⁻², so the equation is dimensionally consistent', 'The number 2 has no dimensions and cannot be checked this way'] },
      objectives: ['Convert units, including areas and volumes', 'Write the dimensions of a quantity', 'Use dimensions to test an equation'],
      realWorld: 'Engineers check the dimensions of every formula before trusting a single number from it.',
      questions: [
        { id: 'f-dim-q1', type: 'mcq', prompt: 'Which combination has the same dimensions as energy?', options: ['Force × distance', 'Mass × velocity', 'Force ÷ area', 'Mass × acceleration'], answer: 0, explanation: 'Force × distance = (M L T⁻²) × L = M L² T⁻², the dimensions of energy. Mass × velocity is momentum, force ÷ area is pressure, and mass × acceleration is force.', hint: 'Work = force × distance.' },
        { id: 'f-dim-q2', type: 'numeric', prompt: 'The density of water is 1.0 g/cm³. What is this in kg/m³?', answer: 1000, unit: 'kg/m³', steps: ['1 g = 10⁻³ kg and 1 cm³ = 10⁻⁶ m³', '1.0 g/cm³ = 1.0 × 10⁻³ kg / 10⁻⁶ m³', '= 1.0 × 10³ kg/m³ = 1000 kg/m³'], explanation: 'A cubic metre holds a million cubic centimetres, so although each gram is only 10⁻³ kg, the density in kg/m³ is 1000 times the value in g/cm³.', hint: 'Convert the gram and the cubic centimetre separately.', mistake: '0.001 comes from converting grams but forgetting that the volume unit changes too.' },
        { id: 'f-dim-q3', type: 'fill', prompt: 'A table top has an area of 1.5 m².', sentence: 'Area = ___ cm²', answer: 15000, unit: 'cm²', explanation: '1 m = 100 cm, so 1 m² = 100² = 10 000 cm². 1.5 × 10 000 = 15 000 cm².', hint: 'The conversion factor for area is 100 squared.', mistake: '150 cm² uses 100 instead of 100².' },
        { id: 'f-dim-q4', type: 'truefalse', prompt: 'If the dimensions on both sides of an equation match, the equation must be correct.', answer: false, explanation: 'Matching dimensions are necessary but not sufficient. s = at² and s = ½at² both pass the test; only one is right.', hint: 'Can dimensions see a factor of ½?' },
        { id: 'f-dim-q5', type: 'mcq', prompt: 'A student proposes T = 2π√(g / L) for the period of a pendulum. What does dimensional analysis show?', options: ['It is wrong: √(g / L) has dimensions T⁻¹, not T', 'It is correct', 'It is wrong because of the 2π', 'Nothing: dimensions cannot be used on square roots'], answer: 0, explanation: '[g / L] = (L T⁻²) / L = T⁻², so its square root is T⁻¹ — a frequency, not a time. The correct formula has L / g inside the root.', hint: 'Find the dimensions of g / L, then take the square root.' },
      ],
      review: ['Convert by multiplying by factors equal to 1.', 'Area factors are squared, volume factors cubed.', 'Dimensions are built from M, L and T.', 'Mismatched dimensions prove an equation wrong.'],
    },
  ],
};

export const mechanicsTwoD: Unit = {
  id: 'mechanics-u4',
  title: 'Projectiles and Rotation',
  description: 'Motion in two dimensions and the physics of turning.',
  lessons: [
    {
      id: 'm-projectile',
      title: 'Projectile Motion',
      tagline: 'Two simple motions happening at once',
      level: 2,
      concepts: [
        { heading: 'Two independent motions', body: 'Once thrown, a projectile has only gravity acting on it (ignoring air resistance). **Horizontally** nothing pushes it, so its horizontal velocity stays **constant**. **Vertically** it accelerates downwards at g. The two motions do not affect each other.' },
        { heading: 'Components', body: 'A launch at speed v and angle θ splits into **vₓ = v cos θ** and **vᵧ = v sin θ**. The vertical motion alone sets the time in the air; on level ground t = 2v sin θ / g. The horizontal motion then gives the distance: x = vₓ t.' },
        { heading: 'Range', body: 'On level ground the **range** is R = v² sin 2θ / g. It is greatest at **45°**, and pairs of angles that add up to 90° (such as 30° and 60°) give the same range. Real projectiles fall short because of air resistance.' },
      ],
      formulas: [
        { name: 'Position of a projectile', expr: 'x = v cos θ · t      y = v sin θ · t − ½ g t²', vars: [{ sym: 'v', meaning: 'launch speed', unit: 'm/s' }, { sym: 'θ', meaning: 'launch angle above the horizontal', unit: '°' }, { sym: 't', meaning: 'time since launch', unit: 's' }], note: 'No air resistance; g constant.' },
        { name: 'Range on level ground', expr: 'R = v² · sin 2θ / g', vars: [{ sym: 'R', meaning: 'horizontal distance to the landing point', unit: 'm' }], note: 'Only when the launch and landing heights are equal.' },
      ],
      visual: { kind: 'trajectory', caption: 'Change the launch angle and speed. The horizontal spacing of the dots stays even; the vertical spacing does not.' },
      worked: { title: 'Range of a kick', steps: ['A ball leaves the ground at 20 m/s and 30°', 'R = v² sin 2θ / g = 20² × sin 60° / 9.8', 'R = 400 × 0.866 / 9.8', 'R ≈ 35.3 m'] },
      objectives: ['Treat horizontal and vertical motion separately', 'Resolve a launch velocity into components', 'Calculate time of flight and range'],
      realWorld: 'A basketball player and a long-jumper are both solving the same projectile problem by feel.',
      questions: [
        { id: 'm-proj-q1', type: 'mcq', predict: true, prompt: 'One ball is dropped and another is thrown horizontally from the same height at the same instant. Ignoring air resistance, which lands first?', options: ['They land at the same time', 'The dropped ball', 'The thrown ball', 'It depends on how hard the ball is thrown'], answer: 0, explanation: 'Both start with zero vertical velocity and both accelerate downwards at g. The horizontal speed of the thrown ball does not change its vertical motion.', hint: 'Compare only the vertical motions.', mistake: 'The thrown ball travels a longer path, but it also moves faster. Vertically the two are identical.' },
        { id: 'm-proj-q2', type: 'numeric', prompt: 'A ball is thrown horizontally at 12 m/s from the top of a 20 m cliff (g = 9.8 m/s²). How far from the base of the cliff does it land?', answer: 24.2, unit: 'm', tolerance: 0.02, steps: ['Vertical: h = ½gt², so t = √(2h / g) = √(40 / 9.8)', 't ≈ 2.02 s', 'Horizontal: x = vₓ · t = 12 × 2.02', 'x ≈ 24.2 m'], explanation: 'The fall takes 2.02 s whatever the horizontal speed. In that time the ball moves 12 × 2.02 ≈ 24.2 m sideways.', hint: 'Find the time to fall 20 m first.', mistake: '240 m comes from multiplying 12 by 20 — a speed times a height, which is not a distance.' },
        { id: 'm-proj-q3', type: 'fill', prompt: 'A ball is kicked from level ground at 20 m/s, 30° above the horizontal (sin 30° = 0.5, g = 9.8 m/s²).', sentence: 'Time in the air = ___ s', answer: 2.04, unit: 's', explanation: 't = 2v sin θ / g = 2 × 20 × 0.5 / 9.8 = 2.04 s.', hint: 'The vertical component is v sin θ. The ball spends equal times going up and coming down.' },
        { id: 'm-proj-q4', type: 'truefalse', prompt: 'At the highest point of its path, the velocity of a projectile is zero.', answer: false, explanation: 'Only the vertical component is zero at the top. The horizontal component v cos θ is unchanged throughout the flight.', hint: 'What happens to the horizontal velocity during the flight?' },
        { id: 'm-proj-q5', type: 'mcq', prompt: 'A ball launched at 25° lands a certain distance away. Which other launch angle, at the same speed, gives the same range on level ground?', options: ['65°', '50°', '45°', '75°'], answer: 0, explanation: 'R depends on sin 2θ, and sin 50° = sin 130°. Angles that add up to 90° — here 25° and 65° — give equal ranges.', hint: 'Look for the angle that adds to 25° to make 90°.' },
      ],
      review: ['Horizontal velocity is constant; vertical motion has acceleration g.', 'vₓ = v cos θ, vᵧ = v sin θ.', 'Time of flight comes from the vertical motion alone.', 'Range R = v² sin 2θ / g, greatest at 45°.'],
    },
    {
      id: 'm-rotation',
      title: 'Rotational Motion and Torque',
      tagline: 'The physics of wheels, skaters and spinning planets',
      level: 3,
      concepts: [
        { heading: 'Angular quantities', body: 'Rotation is described by the angle turned, in **radians**, and the **angular velocity** ω = Δθ / Δt in rad/s. Every point on a wheel shares the same ω, but a point further out moves faster: **v = ωr**.' },
        { heading: 'Torque and moment of inertia', body: 'A **torque** τ makes an object spin faster or slower: **τ = Iα**, the rotational version of F = ma. The **moment of inertia** I plays the role of mass, but it depends on **how far the mass is from the axis**: I = Σmr². A hoop is harder to spin up than a disc of the same mass.' },
        { heading: 'Angular momentum', body: '**Angular momentum** L = Iω is conserved when no external torque acts. A skater who pulls her arms in reduces I, so ω must **increase**. The same law keeps a bicycle upright and the Earth spinning.' },
      ],
      formulas: [
        { name: 'Linear and angular speed', expr: 'v = ω · r', vars: [{ sym: 'v', meaning: 'speed of a point on the rotating object', unit: 'm/s' }, { sym: 'ω', meaning: 'angular velocity', unit: 'rad/s' }, { sym: 'r', meaning: 'distance from the axis', unit: 'm' }], note: 'ω must be in radians per second.' },
        { name: 'Newton’s second law for rotation', expr: 'τ = I · α', vars: [{ sym: 'τ', meaning: 'resultant torque', unit: 'N·m' }, { sym: 'I', meaning: 'moment of inertia', unit: 'kg·m²' }, { sym: 'α', meaning: 'angular acceleration', unit: 'rad/s²' }], note: 'Rotation about a fixed axis.' },
      ],
      visual: { kind: 'lever', caption: 'Torque is the turning effect you met as a moment: the same force gives more torque further from the pivot.' },
      worked: { title: 'A fan getting up to speed', steps: ['A fan has I = 0.50 kg·m²; its motor supplies a torque of 2.0 N·m', 'α = τ / I = 2.0 / 0.50 = 4.0 rad/s²', 'After 5 s: ω = α t = 4.0 × 5 = 20 rad/s', '20 rad/s is about 191 revolutions per minute'] },
      objectives: ['Relate linear and angular speed', 'Apply τ = Iα', 'Explain conservation of angular momentum'],
      realWorld: 'A diver tucks to spin fast and opens out to slow the spin before entering the water.',
      questions: [
        { id: 'm-rot-q1', type: 'mcq', predict: true, prompt: 'A spinning ice skater pulls her arms in close to her body. What happens to her spin?', options: ['She spins faster', 'She spins more slowly', 'Her spin does not change', 'She stops spinning'], answer: 0, explanation: 'Pulling the arms in reduces her moment of inertia. With no external torque, L = Iω is conserved, so ω must increase.', hint: 'Angular momentum L = Iω stays the same.' },
        { id: 'm-rot-q2', type: 'numeric', prompt: 'A wheel of radius 0.30 m spins at 20 rad/s. How fast is a point on its rim moving?', answer: 6, unit: 'm/s', steps: ['v = ω · r', 'v = 20 rad/s × 0.30 m', 'v = 6.0 m/s'], explanation: 'Each radian of rotation moves the rim through one radius of arc, so v = ωr = 6.0 m/s.', hint: 'Multiply the angular velocity by the radius.' },
        { id: 'm-rot-q3', type: 'fill', prompt: 'A torque of 12 N·m acts on a flywheel with a moment of inertia of 4.0 kg·m².', sentence: 'Angular acceleration = ___ rad/s²', answer: 3, unit: 'rad/s²', explanation: 'α = τ / I = 12 / 4.0 = 3.0 rad/s².', hint: 'Rearrange τ = Iα.' },
        { id: 'm-rot-q4', type: 'truefalse', prompt: 'Two wheels with the same mass and the same radius always have the same moment of inertia.', answer: false, explanation: 'Moment of inertia depends on where the mass is. A hoop, with all its mass at the rim, has twice the moment of inertia of a uniform disc of the same mass and radius.', hint: 'Does it matter whether the mass is near the axis or at the rim?' },
        { id: 'm-rot-q5', type: 'match', prompt: 'Match each rotational quantity with its unit.', pairs: [{ left: 'Angular velocity', right: 'rad/s' }, { left: 'Torque', right: 'N·m' }, { left: 'Moment of inertia', right: 'kg·m²' }, { left: 'Angular momentum', right: 'kg·m²/s' }], explanation: 'Each has a linear counterpart: velocity, force, mass and momentum.', hint: 'Angular momentum is moment of inertia × angular velocity.' },
      ],
      review: ['v = ωr links linear and angular speed.', 'τ = Iα: torque causes angular acceleration.', 'Moment of inertia depends on how mass is spread about the axis.', 'Angular momentum L = Iω is conserved without external torque.'],
    },
  ],
};

export const wavesOptics: Unit = {
  id: 'waves-u4',
  title: 'Mirrors, Lenses and Standing Waves',
  description: 'How images form, and how instruments make their notes.',
  lessons: [
    {
      id: 'w-mirrors',
      title: 'Reflection and Mirrors',
      tagline: 'Where the image is, and why it looks the way it does',
      level: 2,
      concepts: [
        { heading: 'The law of reflection', body: 'When light reflects, the **angle of incidence equals the angle of reflection**, both measured from the **normal** (the line at right angles to the surface). Smooth surfaces give clear images; rough ones scatter light in all directions.' },
        { heading: 'Plane mirrors', body: 'The image in a flat mirror is **virtual** (no light actually reaches it), **upright**, the **same size** as the object and **as far behind the mirror as the object is in front**. It is also reversed left to right.' },
        { heading: 'Curved mirrors', body: 'A **concave** mirror brings parallel rays to a **focus**; its focal length is half its radius of curvature, f = R / 2. It can form real images and is used in telescopes. A **convex** mirror spreads light out and gives a small, upright image with a **wide field of view**.' },
      ],
      formulas: [
        { name: 'Mirror equation', expr: '1 / f = 1 / u + 1 / v', vars: [{ sym: 'f', meaning: 'focal length', unit: 'm' }, { sym: 'u', meaning: 'distance from the object to the mirror', unit: 'm' }, { sym: 'v', meaning: 'distance from the image to the mirror', unit: 'm' }], note: 'A negative v means a virtual image behind the mirror.' },
        { name: 'Focal length of a spherical mirror', expr: 'f = R / 2', vars: [{ sym: 'R', meaning: 'radius of curvature', unit: 'm' }], note: 'For rays close to the axis.' },
      ],
      visual: { kind: 'lens', caption: 'Move the object towards the concave mirror and watch the image move, flip and grow.', params: { mode: 'mirror' } },
      worked: { title: 'How big is the image?', steps: ['An object is 30 cm from a concave mirror with f = 10 cm', '1/v = 1/f − 1/u = 1/10 − 1/30 = 2/30, so v = 15 cm', 'Magnification = v / u = 15 / 30 = 0.5', 'The image is real, inverted and half the size of the object'] },
      objectives: ['Apply the law of reflection', 'Describe the image in a plane mirror', 'Use the mirror equation'],
      realWorld: 'Car wing mirrors are convex: they show more of the road, at the price of making other cars look further away.',
      questions: [
        { id: 'w-mir-q1', type: 'mcq', predict: true, prompt: 'You stand 2 m in front of a flat mirror. How far away from you does your image appear to be?', options: ['4 m', '2 m', '1 m', '8 m'], answer: 0, explanation: 'The image is as far behind the mirror as you are in front: 2 m. So it is 2 + 2 = 4 m from you.', hint: 'Add your distance to the mirror and the image’s distance behind it.' },
        { id: 'w-mir-q2', type: 'numeric', prompt: 'An object is placed 30 cm from a concave mirror of focal length 10 cm. How far from the mirror is the image?', answer: 15, unit: 'cm', steps: ['1/f = 1/u + 1/v, so 1/v = 1/f − 1/u', '1/v = 1/10 − 1/30 = 3/30 − 1/30 = 2/30', 'v = 30 / 2 = 15 cm'], explanation: '1/v = 2/30, so v = 15 cm. It is positive, so the image is real and in front of the mirror.', hint: 'Subtract the reciprocals, then turn the result upside down.', mistake: '20 cm comes from subtracting the distances instead of their reciprocals.' },
        { id: 'w-mir-q3', type: 'fill', prompt: 'A concave mirror has a radius of curvature of 40 cm.', sentence: 'Focal length = ___ cm', answer: 20, unit: 'cm', explanation: 'f = R / 2 = 40 / 2 = 20 cm.', hint: 'The focus is halfway between the mirror and its centre of curvature.' },
        { id: 'w-mir-q4', type: 'truefalse', prompt: 'The image in a flat mirror is a real image that could be caught on a screen.', answer: false, explanation: 'The rays only appear to come from behind the mirror; no light actually goes there. Such an image is virtual and cannot be projected onto a screen.', hint: 'Does any light really pass through the place where the image seems to be?' },
        { id: 'w-mir-q5', type: 'mcq', prompt: 'Why are convex mirrors used as car wing mirrors?', options: ['They give a wider field of view', 'They make other cars look larger', 'They form real images', 'They reflect more light than flat mirrors'], answer: 0, explanation: 'A convex mirror gathers light from a wide angle into a small upright image. The cost is that objects look smaller and therefore further away than they are.', hint: 'What does a driver need to see?' },
      ],
      review: ['Angle of incidence = angle of reflection, measured from the normal.', 'Plane mirror: virtual, upright, same size, same distance behind.', 'Concave mirrors focus light; f = R / 2.', '1/f = 1/u + 1/v.'],
    },
    {
      id: 'w-lenses',
      title: 'Lenses and Optical Instruments',
      tagline: 'From a magnifying glass to a telescope',
      level: 3,
      concepts: [
        { heading: 'Converging and diverging lenses', body: 'A **converging** (convex) lens bends parallel rays to a **focal point**; a **diverging** (concave) lens spreads them as if they came from one. The **power** of a lens is P = 1 / f, in **dioptres** when f is in metres: a short focal length means a strong lens.' },
        { heading: 'The lens equation', body: 'Object distance u, image distance v and focal length f obey **1/f = 1/u + 1/v**, and the **magnification** is m = v / u. An object beyond the focal point gives a **real, inverted** image. Inside the focal point the image is **virtual, upright and magnified** — a magnifying glass.' },
        { heading: 'Optical instruments', body: 'The **eye** and a **camera** form a real image on the retina or sensor. Short sight is corrected with a diverging lens. A **telescope** uses a long-focus objective and a short-focus eyepiece: its magnification is f_objective / f_eyepiece.' },
      ],
      formulas: [
        { name: 'Thin lens equation', expr: '1 / f = 1 / u + 1 / v', vars: [{ sym: 'f', meaning: 'focal length (positive for a converging lens)', unit: 'm' }, { sym: 'u', meaning: 'object distance', unit: 'm' }, { sym: 'v', meaning: 'image distance (negative for a virtual image)', unit: 'm' }], note: 'Thin lens, rays close to the axis.' },
        { name: 'Magnification and power', expr: 'm = v / u      P = 1 / f', vars: [{ sym: 'm', meaning: 'magnification', unit: '' }, { sym: 'P', meaning: 'power of the lens', unit: 'D' }], note: 'For P in dioptres, f must be in metres.' },
      ],
      visual: { kind: 'lens', caption: 'Slide the object through the focal point. The image jumps from real and inverted to virtual and magnified.', params: { mode: 'lens' } },
      worked: { title: 'A magnifying glass', steps: ['A lens with f = 10 cm is held 6 cm from a stamp', '1/v = 1/f − 1/u = 1/10 − 1/6 = −1/15, so v = −15 cm', 'The negative sign means a virtual image on the same side as the stamp', 'Magnification = 15 / 6 = 2.5: upright and two and a half times larger'] },
      objectives: ['Use the thin lens equation', 'Calculate magnification and power', 'Explain how a telescope magnifies'],
      realWorld: 'A phone camera lens is only a few millimetres from its sensor, so its focal length must be just as short.',
      questions: [
        { id: 'w-lens-q1', type: 'mcq', predict: true, prompt: 'An object is placed closer to a converging lens than its focal length. The image is…', options: ['Virtual, upright and magnified', 'Real, inverted and smaller', 'Real, inverted and magnified', 'Not formed at all'], answer: 0, explanation: 'Inside the focal point the rays leaving the lens still spread out, so they appear to come from a larger, upright image on the same side as the object. This is how a magnifying glass works.', hint: 'Think of how you hold a magnifying glass.' },
        { id: 'w-lens-q2', type: 'numeric', prompt: 'An object is 30 cm from a converging lens of focal length 20 cm. How far from the lens is the image?', answer: 60, unit: 'cm', steps: ['1/v = 1/f − 1/u', '1/v = 1/20 − 1/30 = 3/60 − 2/60 = 1/60', 'v = 60 cm'], explanation: '1/v = 1/60, so the image is 60 cm from the lens, real and inverted.', hint: 'Use a common denominator of 60.', mistake: '10 cm comes from subtracting the distances rather than their reciprocals.' },
        { id: 'w-lens-q3', type: 'fill', prompt: 'For that lens the object distance is 30 cm and the image distance is 60 cm.', sentence: 'Magnification = ___', answer: 2, explanation: 'm = v / u = 60 / 30 = 2. The image is twice as tall as the object.', hint: 'Divide the image distance by the object distance.' },
        { id: 'w-lens-q4', type: 'truefalse', prompt: 'A lens with a shorter focal length is more powerful.', answer: true, explanation: 'P = 1 / f. A lens with f = 0.10 m has a power of 10 D; one with f = 0.50 m has only 2 D.', hint: 'Power is the reciprocal of focal length.' },
        { id: 'w-lens-q5', type: 'mcq', prompt: 'A telescope has an objective of focal length 900 mm and an eyepiece of focal length 25 mm. What is its magnification?', options: ['36×', '925×', '22 500×', '0.028×'], answer: 0, explanation: 'Magnification = f_objective / f_eyepiece = 900 / 25 = 36.', hint: 'Divide the objective’s focal length by the eyepiece’s.' },
      ],
      review: ['Converging lenses focus light; diverging lenses spread it.', '1/f = 1/u + 1/v and m = v / u.', 'Inside the focal point the image is virtual, upright and magnified.', 'Telescope magnification = f_objective / f_eyepiece.'],
    },
    {
      id: 'w-standing',
      title: 'Standing Waves',
      tagline: 'Why a string plays only certain notes',
      level: 3,
      concepts: [
        { heading: 'A wave that stays put', body: 'When two identical waves travel in **opposite directions** — for example a wave and its reflection — they combine into a **standing wave**. Some points, the **nodes**, never move. Halfway between them, the **antinodes** swing with the largest amplitude. No energy travels along the pattern.' },
        { heading: 'Strings and harmonics', body: 'A string fixed at both ends must have a node at each end, so a whole number of **half-wavelengths** fits: L = nλ / 2. The allowed frequencies are **fₙ = nv / 2L**: the fundamental f₁ and its **harmonics** 2f₁, 3f₁…' },
        { heading: 'Musical instruments', body: 'The wave speed on a string rises with its tension, so **tightening a string raises the pitch**; pressing it against a fret shortens L and raises the pitch too. In pipes the same idea applies, with an antinode at each open end.' },
      ],
      formulas: [
        { name: 'Allowed wavelengths on a string', expr: 'λₙ = 2L / n', vars: [{ sym: 'L', meaning: 'length of the string', unit: 'm' }, { sym: 'n', meaning: 'harmonic number: 1, 2, 3…', unit: '' }], note: 'String fixed at both ends.' },
        { name: 'Harmonic frequencies', expr: 'fₙ = n · v / (2L)', vars: [{ sym: 'v', meaning: 'speed of waves on the string', unit: 'm/s' }], note: 'n = 1 gives the fundamental.' },
      ],
      visual: { kind: 'standing-wave', caption: 'Step through the harmonics. Count the antinodes: there is one for each half-wavelength.' },
      worked: { title: 'Harmonics of a guitar string', steps: ['A 0.65 m string carries waves at 286 m/s', 'f₁ = v / 2L = 286 / 1.30 = 220 Hz', 'f₂ = 2 × 220 = 440 Hz', 'f₃ = 3 × 220 = 660 Hz'] },
      objectives: ['Describe nodes and antinodes', 'Calculate the harmonics of a string', 'Explain how instruments change pitch'],
      realWorld: 'A microwave oven has hot and cold spots because it is filled with standing waves — which is why the plate turns.',
      questions: [
        { id: 'w-stand-q1', type: 'mcq', predict: true, prompt: 'A guitarist presses a string at its midpoint, halving the length that vibrates. What happens to the frequency of the note?', options: ['It doubles', 'It halves', 'It stays the same', 'It becomes four times higher'], answer: 0, explanation: 'f₁ = v / 2L. The wave speed is unchanged, so halving L doubles the frequency: the note rises by one octave.', hint: 'Where does L appear in f = v / 2L?' },
        { id: 'w-stand-q2', type: 'numeric', prompt: 'Waves travel at 286 m/s along a guitar string 0.65 m long. What is its fundamental frequency?', answer: 220, unit: 'Hz', steps: ['f₁ = v / (2L)', 'f₁ = 286 / (2 × 0.65) = 286 / 1.30', 'f₁ = 220 Hz'], explanation: 'The fundamental has half a wavelength on the string, so λ = 1.30 m and f = 286 / 1.30 = 220 Hz.', hint: 'The wavelength of the fundamental is twice the length of the string.', mistake: '440 Hz comes from using λ = L instead of λ = 2L.' },
        { id: 'w-stand-q3', type: 'fill', prompt: 'In a standing wave the distance between neighbouring nodes is 0.40 m.', sentence: 'Wavelength = ___ m', answer: 0.8, unit: 'm', explanation: 'Neighbouring nodes are half a wavelength apart, so λ = 2 × 0.40 = 0.80 m.', hint: 'Node to node is half a wavelength.' },
        { id: 'w-stand-q4', type: 'truefalse', prompt: 'At a node of a standing wave, the string moves with its greatest amplitude.', answer: false, explanation: 'Nodes are the points that do not move at all. The greatest amplitude is at the antinodes, halfway between nodes.', hint: 'Which word means "no motion"?' },
        { id: 'w-stand-q5', type: 'mcq', prompt: 'A string fixed at both ends vibrates in its third harmonic. How many antinodes does it have?', options: ['3', '2', '4', '6'], answer: 0, explanation: 'The nth harmonic fits n half-wavelengths on the string, and each half-wavelength has one antinode.', hint: 'One antinode per half-wavelength.' },
      ],
      review: ['Standing waves form from two waves travelling in opposite directions.', 'Nodes do not move; antinodes move most.', 'String: λₙ = 2L / n, fₙ = nv / 2L.', 'Shorter or tighter strings give higher notes.'],
    },
  ],
};
