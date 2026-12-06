import type { Lesson, Question } from '../../../types';

/** Foundations of Physics, map numbers 14, 16, 17, 18, 19, 20. */
export const lessons: Lesson[] = [
  {
    id: 'f-dimanalysis',
    title: 'Dimensional Analysis',
    tagline: 'Use dimensions to find the units of constants and the shape of formulas',
    level: 2,
    concepts: [
      { heading: 'Units of a constant', body: 'Constants in formulas have units too. In Hooke’s law **F = k x**, k = F / x, so its unit is **N/m**. In F = G m₁m₂ / r², G = F r² / (m₁ m₂), so its unit is **N·m²/kg²**. Rearrange for the constant, then put in the units.' },
      { heading: 'Predicting how a formula looks', body: 'If you know which quantities matter, dimensions can tell you how they combine. A pendulum’s period depends on its length **L** (dimension L) and on **g** (L T⁻²). The only combination with the dimension of time is **√(L / g)**, so **T ∝ √(L / g)**.' },
      { heading: 'What it cannot tell you', body: 'Dimensional analysis finds powers, not pure numbers. It shows T ∝ √(L / g) but cannot find the factor **2π**; experiment or full theory supplies that. It also cannot handle quantities that add with different dimensions.' },
    ],
    formulas: [
      {
        name: 'Pendulum period from dimensions',
        expr: 'T ∝ √(L / g)',
        vars: [
          { sym: 'T', meaning: 'period', unit: 's' },
          { sym: 'L', meaning: 'length of the pendulum', unit: 'm' },
          { sym: 'g', meaning: 'gravitational field strength', unit: 'm/s²' },
        ],
        note: 'Full theory gives T = 2π √(L / g) for small swings.',
      },
    ],
    visual: { kind: 'quantity-anatomy', caption: 'Pull a measurement apart into base units. Matching base units on both sides is what dimensional analysis checks.' },
    worked: {
      title: 'The unit of the spring constant',
      steps: ['F = k x, so k = F / x', 'Units: N / m', 'In base units: (kg·m/s²) / m', 'k is measured in kg/s², the same as N/m'],
    },
    objectives: ['Find the unit of a constant by rearranging its formula', 'Predict how quantities combine using dimensions', 'State the limits of dimensional analysis'],
    realWorld: 'Engineers testing scale models of ships and aircraft use dimensional analysis to know how results scale up to the real thing.',
    questions: [
      { id: 'f-dimanalysis-q1', type: 'mcq', prompt: 'In F = k x, F is in newtons and x in metres. What is the unit of k?', options: ['N/m', 'N·m', 'm/N', 'N'], answer: 0, explanation: 'Rearranging gives k = F / x, so k has units of newtons per metre.', hint: 'Make k the subject first.' },
      { id: 'f-dimanalysis-q2', type: 'mcq', prompt: 'A wave’s speed v depends on the tension T (newtons) and the mass per metre μ (kg/m) of a string. Which combination has the dimensions of speed?', options: ['√(T / μ)', 'T / μ', 'T × μ', '√(T × μ)'], answer: 0, explanation: '[T / μ] = (kg·m/s²) / (kg/m) = m²/s², so its square root has units m/s.', hint: 'Find the units of T / μ, then see what makes m/s.' },
      { id: 'f-dimanalysis-q3', type: 'truefalse', prompt: 'Dimensional analysis can show that the factor in T = 2π √(L / g) is 2π.', answer: false, explanation: 'Pure numbers have no dimensions, so dimensional analysis cannot find them. It only shows that T is proportional to √(L / g).', hint: 'Does 2π have a unit?' },
      { id: 'f-dimanalysis-q4', type: 'numeric', prompt: 'Since T ∝ √L, by what factor does the period change if a pendulum is made 4 times longer?', answer: 2, unit: '', steps: ['T ∝ √L', 'New period / old period = √(4L / L)', '= √4 = 2'], explanation: 'Quadrupling the length doubles the period, because the period depends on the square root of the length.', hint: 'Take the square root of the factor.' },
      { id: 'f-dimanalysis-q5', type: 'mcq', prompt: 'In F = G m₁ m₂ / r², what is the unit of G?', options: ['N·m²/kg²', 'N/kg²', 'N·kg²/m²', 'm²/kg²'], answer: 0, explanation: 'G = F r² / (m₁ m₂), so its unit is N × m² / (kg × kg) = N·m²/kg².', hint: 'Rearrange for G and substitute the units.' },
    ],
    review: ['Rearrange for a constant, then substitute units to find its unit.', 'Dimensions can predict how quantities combine (T ∝ √(L/g)).', 'They cannot find pure numbers such as 2π.'],
  },
  {
    id: 'f-arrows',
    title: 'Representing Vectors with Arrows',
    tagline: 'Length shows size, direction shows direction',
    level: 1,
    concepts: [
      { heading: 'Drawing to scale', body: 'A vector is drawn as an **arrow**. Its **length** is proportional to the magnitude, using a **scale** such as 1 cm = 10 N; its **direction** is the direction of the quantity. A 30 N force at that scale is a 3 cm arrow.' },
      { heading: 'Stating a direction', body: 'Directions can be given as an angle from a reference line (30° above the horizontal), as a **compass bearing** measured clockwise from north (a bearing of 090° is east), or as a sign along a line (+ for right, − for left).' },
      { heading: 'Equal and opposite vectors', body: 'Two vectors are **equal** only if they have the same magnitude **and** the same direction, wherever they are drawn. The **negative** of a vector has the same length but points the opposite way: if **v** is 5 m/s east, **−v** is 5 m/s west.' },
    ],
    formulas: [
      {
        name: 'Scale drawing',
        expr: 'arrow length = magnitude × scale',
        vars: [
          { sym: 'magnitude', meaning: 'size of the vector', unit: 'e.g. N' },
          { sym: 'scale', meaning: 'length of arrow per unit of the quantity', unit: 'e.g. cm/N' },
        ],
        note: 'Use the same scale for every vector in one drawing, and state it.',
      },
    ],
    visual: { kind: 'vector-add', caption: 'Change the size and direction of vector A. The arrow’s length and angle follow exactly.' },
    worked: {
      title: 'Drawing a velocity',
      steps: ['Velocity: 40 m/s on a bearing of 060°', 'Scale: 1 cm = 10 m/s, so the arrow is 4 cm long', 'Direction: 60° clockwise from north', 'Draw the arrow from a point, with the head at the end'],
    },
    objectives: ['Draw a vector to scale', 'Describe a direction with an angle or a bearing', 'Recognise equal and negative vectors'],
    realWorld: 'Weather maps draw wind as arrows: the direction shows where the wind blows to, and longer arrows or more barbs mean stronger wind.',
    questions: [
      { id: 'f-arrows-q1', type: 'numeric', prompt: 'With a scale of 1 cm = 5 N, how long should the arrow for a 35 N force be?', answer: 7, unit: 'cm', steps: ['Each centimetre stands for 5 N', '35 N / 5 N per cm', '= 7 cm'], explanation: 'Divide the force by the newtons each centimetre represents: 35 / 5 = 7 cm.', hint: 'How many 5 N steps are in 35 N?' },
      { id: 'f-arrows-q2', type: 'mcq', prompt: 'Which compass bearing points due west?', options: ['270°', '090°', '180°', '360°'], answer: 0, explanation: 'Bearings are measured clockwise from north: east is 090°, south 180° and west 270°.', hint: 'Go clockwise from north three quarters of the way round.' },
      { id: 'f-arrows-q3', type: 'truefalse', prompt: 'Two arrows of the same length drawn in different places on the page always represent equal vectors.', answer: false, explanation: 'Equal vectors need the same magnitude and the same direction. Position on the page does not matter, but direction does.', hint: 'What else besides length must match?' },
      { id: 'f-arrows-q4', type: 'mcq', prompt: 'A velocity v is 12 m/s north. What is −v?', options: ['12 m/s south', '24 m/s north', '12 m/s north', '0 m/s'], answer: 0, explanation: 'The negative of a vector has the same magnitude and the opposite direction: 12 m/s south.', hint: 'Same length, opposite way.' },
      { id: 'f-arrows-q5', type: 'fill', prompt: 'An arrow is 6.5 cm long on a drawing with a scale of 1 cm = 20 m/s.', sentence: 'The velocity it represents = ___ m/s', answer: 130, unit: 'm/s', explanation: '6.5 cm × 20 m/s per cm = 130 m/s.', hint: 'Multiply the length by the scale.' },
    ],
    review: ['Arrow length ∝ magnitude, using a stated scale.', 'Directions: angles, bearings (clockwise from north) or signs.', 'Equal vectors match in size and direction; −v points the opposite way.'],
  },
  {
    id: 'f-vector-add',
    title: 'Adding Vectors in One Dimension',
    tagline: 'Along a straight line, direction is just a sign',
    level: 1,
    concepts: [
      { heading: 'Choose a positive direction', body: 'For vectors along one line, pick a **positive direction** (say, right). Vectors pointing that way are positive; the other way, **negative**. A 5 N push right is +5 N; a 3 N pull left is −3 N.' },
      { heading: 'Add with signs', body: 'The **resultant** is the sum of the signed values: +5 N + (−3 N) = **+2 N**, which means 2 N to the right. Forces in the same direction add up; opposite forces partly cancel.' },
      { heading: 'Reading the sign', body: 'A negative resultant points the negative way: −4 m/s means 4 m/s to the left. When the resultant is **zero**, the vectors cancel completely — for forces, that means no change in motion.' },
    ],
    formulas: [
      {
        name: 'Resultant along a line',
        expr: 'R = F₁ + F₂ + F₃ + …   (with signs)',
        vars: [
          { sym: 'R', meaning: 'resultant (signed)', unit: 'e.g. N' },
          { sym: 'F₁, F₂, …', meaning: 'the vectors, + one way and − the other', unit: 'e.g. N' },
        ],
        note: 'Only for vectors along one straight line; vectors at an angle need components.',
      },
    ],
    visual: { kind: 'vector-add', caption: 'Set A to 0° and B to 0°, then B to 180°. Along one line, the resultant is a sum or a difference.' },
    worked: {
      title: 'Tug of war',
      steps: ['Team A pulls 450 N left; team B pulls 520 N right', 'Positive direction: right', 'R = +520 N + (−450 N)', 'R = +70 N: 70 N towards team B'],
    },
    objectives: ['Represent one-dimensional vectors with signs', 'Add vectors along a line', 'Interpret the sign of a resultant'],
    realWorld: 'A plane flying into a 50 km/h headwind at 800 km/h airspeed covers ground at 750 km/h: the velocities add with signs.',
    questions: [
      { id: 'f-vector-add-q1', type: 'numeric', prompt: 'Forces of 12 N right, 7 N left and 3 N right act on a box. Taking right as positive, what is the resultant?', answer: 8, unit: 'N', steps: ['Signed values: +12, −7, +3', 'R = 12 − 7 + 3', 'R = +8 N (8 N to the right)'], explanation: 'Adding the signed forces gives +8 N: the box is pushed 8 N to the right.', hint: 'Give leftward forces a minus sign.' },
      { id: 'f-vector-add-q2', type: 'mcq', prompt: 'Two forces act on an object: 6 N east and 6 N west. What is the resultant?', options: ['0 N', '12 N east', '12 N west', '6 N east'], answer: 0, explanation: '+6 N + (−6 N) = 0: equal and opposite forces cancel.', hint: 'Give one of them a negative sign.' },
      { id: 'f-vector-add-q3', type: 'numeric', prompt: 'A boat moves at 4.0 m/s relative to the water, straight upstream, against a current of 1.5 m/s. What is its velocity relative to the bank, taking upstream as positive?', answer: 2.5, unit: 'm/s', steps: ['Boat: +4.0 m/s', 'Current: −1.5 m/s', 'v = 4.0 − 1.5 = 2.5 m/s upstream'], explanation: 'The current pushes the opposite way, so the velocities subtract: 2.5 m/s upstream.', hint: 'The current points downstream.' },
      { id: 'f-vector-add-q4', type: 'truefalse', prompt: 'A resultant of −5 N means the force is smaller than zero.', answer: false, explanation: 'The minus sign gives the direction, not the size. −5 N is a 5 N force in the negative direction.', hint: 'What does the sign of a vector component describe?' },
      { id: 'f-vector-add-q5', type: 'fill', prompt: 'A lift cable pulls up with 9800 N; the lift’s weight is 9000 N down. Up is positive.', sentence: 'Resultant force = ___ N', answer: 800, unit: 'N', explanation: '+9800 N + (−9000 N) = +800 N, so there is an 800 N resultant force upwards.', hint: 'Up positive, down negative.' },
    ],
    review: ['Choose a positive direction; opposite vectors are negative.', 'The resultant is the signed sum.', 'The sign gives the direction; zero means the vectors cancel.'],
  },
  {
    id: 'f-components',
    title: 'Components of a Vector',
    tagline: 'Split one arrow into two easy ones',
    level: 2,
    concepts: [
      { heading: 'Resolving', body: 'Any vector in a plane can be replaced by two **perpendicular components**, usually horizontal and vertical. A force F at angle θ above the horizontal has **F_x = F cos θ** and **F_y = F sin θ**. Together they have exactly the same effect as F.' },
      { heading: 'Why bother?', body: 'Perpendicular components act **independently**: a horizontal force cannot change vertical motion. So a two-dimensional problem becomes two one-dimensional ones, each solved with signs as before.' },
      { heading: 'Putting it back together', body: 'From components, the magnitude is **F = √(F_x² + F_y²)** (Pythagoras) and the angle is **θ = tan⁻¹(F_y / F_x)**. To add several vectors, add all the x components, add all the y components, then recombine.' },
    ],
    formulas: [
      {
        name: 'Components of a vector',
        expr: 'F_x = F cos θ   F_y = F sin θ',
        vars: [
          { sym: 'F', meaning: 'magnitude of the vector', unit: 'N' },
          { sym: 'θ', meaning: 'angle from the horizontal (x) axis', unit: '°' },
          { sym: 'F_x', meaning: 'horizontal component', unit: 'N' },
          { sym: 'F_y', meaning: 'vertical component', unit: 'N' },
        ],
        note: 'cos goes with the angle you measured from; sin with the other axis.',
      },
    ],
    visual: { kind: 'vector-add', caption: 'Set B to zero and turn A. The dashed lines show its horizontal and vertical components.' },
    worked: {
      title: 'Pulling a sledge',
      steps: ['A rope pulls with 50 N at 30° above the horizontal', 'F_x = 50 cos 30° = 43.3 N (pulls the sledge along)', 'F_y = 50 sin 30° = 25 N (lifts it slightly)', 'Check: √(43.3² + 25²) = 50 N'],
    },
    objectives: ['Resolve a vector into perpendicular components', 'Recombine components into a magnitude and angle', 'Explain why perpendicular components are independent'],
    realWorld: 'A crosswind landing is planned by splitting the wind into a headwind component and a crosswind component.',
    questions: [
      { id: 'f-components-q1', type: 'numeric', prompt: 'A 20 N force acts at 60° above the horizontal. What is its horizontal component?', answer: 10, unit: 'N', steps: ['F_x = F cos θ', 'F_x = 20 × cos 60°', 'F_x = 20 × 0.5 = 10 N'], explanation: 'cos 60° = 0.5, so the horizontal component is 10 N.', hint: 'Use cos with the angle from the horizontal.', mistake: '17.3 N is 20 sin 60°, the vertical component.' },
      { id: 'f-components-q2', type: 'numeric', prompt: 'A velocity has components 6.0 m/s east and 8.0 m/s north. What is its magnitude?', answer: 10, unit: 'm/s', steps: ['v = √(v_x² + v_y²)', 'v = √(6.0² + 8.0²) = √100', 'v = 10 m/s'], explanation: 'The components are perpendicular, so Pythagoras gives √(36 + 64) = 10 m/s.', hint: 'Square, add, square-root.' },
      { id: 'f-components-q3', type: 'mcq', prompt: 'A ball is kicked at 15 m/s at 40° above the ground. Which expression gives its initial vertical velocity?', options: ['15 sin 40°', '15 cos 40°', '15 tan 40°', '15 / sin 40°'], answer: 0, explanation: 'The vertical side is opposite the 40° angle, so it uses sine: 15 sin 40° ≈ 9.6 m/s.', hint: 'The angle is measured from the horizontal.' },
      { id: 'f-components-q4', type: 'truefalse', prompt: 'A horizontal force on a ball can change how fast it falls.', answer: false, explanation: 'Perpendicular components are independent. A horizontal force changes horizontal motion only; the vertical motion depends only on vertical forces.', hint: 'Do horizontal and vertical components affect each other?' },
      { id: 'f-components-q5', type: 'mcq', prompt: 'Components are 5 N in x and 5 N in y. At what angle is the resultant to the x axis?', options: ['45°', '30°', '60°', '90°'], answer: 0, explanation: 'θ = tan⁻¹(5/5) = tan⁻¹(1) = 45°.', hint: 'θ = tan⁻¹(F_y / F_x).' },
    ],
    review: ['F_x = F cos θ and F_y = F sin θ (θ from the x axis).', 'Perpendicular components act independently.', 'Recombine with Pythagoras and tan⁻¹.'],
  },
  {
    id: 'f-graphs',
    title: 'Reading Physics Graphs',
    tagline: 'Axes, gradients and what a straight line really tells you',
    level: 1,
    concepts: [
      { heading: 'Read the axes first', body: 'Before anything else, check **what each axis shows and in which unit**. The same straight line means constant speed on a distance–time graph but constant acceleration on a velocity–time graph.' },
      { heading: 'Gradient', body: 'The **gradient** (slope) of a straight line is **rise ÷ run**: (change in y) / (change in x). It has units too: on a distance–time graph, metres ÷ seconds gives **m/s**, a speed. Use a large triangle to read it accurately.' },
      { heading: 'Proportional or just linear?', body: 'A straight line **through the origin** means y is **directly proportional** to x: double x, double y. A straight line that misses the origin is **linear** but not proportional: it has an **intercept**. A curve means the gradient is changing.' },
    ],
    formulas: [
      {
        name: 'Gradient of a straight line',
        expr: 'gradient = Δy / Δx',
        vars: [
          { sym: 'Δy', meaning: 'change in the quantity on the vertical axis', unit: 'y unit' },
          { sym: 'Δx', meaning: 'change in the quantity on the horizontal axis', unit: 'x unit' },
        ],
        note: 'The unit of the gradient is the y unit divided by the x unit.',
      },
    ],
    visual: { kind: 'motion-graph', caption: 'Change the velocity: the position–time line gets steeper. Its gradient is the velocity.', params: { a: 0, v0: 3 } },
    worked: {
      title: 'Gradient of a spring graph',
      steps: ['Force (N) on y, extension (m) on x; the line passes through the origin', 'Two points: (0, 0) and (0.20 m, 5.0 N)', 'Gradient = 5.0 N / 0.20 m = 25 N/m', 'The spring constant is 25 N/m'],
    },
    objectives: ['Identify what a graph shows from its axes', 'Calculate a gradient with its unit', 'Tell proportional from linear relationships'],
    realWorld: 'A doctor reads a growth chart the same way: what is on each axis, and how steep is the line?',
    questions: [
      {
        id: 'f-graphs-q1',
        type: 'graph',
        prompt: 'What is the gradient of this distance–time graph?',
        graph: { xLabel: 'time (s)', yLabel: 'distance (m)', series: [{ points: [[0, 0], [5, 20], [10, 40]] }], xMax: 10, yMax: 40 },
        options: ['4 m/s', '40 m/s', '0.25 m/s', '10 m/s'],
        answer: 0,
        explanation: 'Gradient = 40 m / 10 s = 4 m/s, which is the speed.',
        hint: 'Rise over run, using the whole line.',
        mistake: '0.25 m/s is run over rise — the gradient is Δy / Δx.',
      },
      {
        id: 'f-graphs-q2',
        type: 'graph',
        prompt: 'Which statement describes the relationship shown?',
        graph: { xLabel: 'temperature (°C)', yLabel: 'length (mm)', series: [{ points: [[0, 500], [50, 501], [100, 502]] }], xMax: 100, yMin: 499, yMax: 503 },
        options: ['Linear, but not proportional: it does not start at the origin', 'Directly proportional', 'Inversely proportional', 'There is no relationship'],
        answer: 0,
        explanation: 'It is a straight line, so it is linear, but at 0 °C the length is 500 mm, not zero. Proportional lines pass through the origin.',
        hint: 'Where does the line cross the vertical axis?',
      },
      { id: 'f-graphs-q3', type: 'numeric', prompt: 'A force–extension line passes through (0 m, 0 N) and (0.40 m, 12 N). What is its gradient?', answer: 30, unit: 'N/m', steps: ['Gradient = Δy / Δx', '= (12 − 0) N / (0.40 − 0) m', '= 30 N/m'], explanation: '12 N / 0.40 m = 30 N/m, the spring constant.', hint: 'Divide the change in force by the change in extension.' },
      { id: 'f-graphs-q4', type: 'truefalse', prompt: 'A straight-line graph always means that one quantity is directly proportional to the other.', answer: false, explanation: 'Only a straight line through the origin shows direct proportion. A line with an intercept is linear but not proportional.', hint: 'Think about the origin.' },
      { id: 'f-graphs-q5', type: 'mcq', prompt: 'A velocity–time graph is a horizontal line at 6 m/s. What does it show?', options: ['Constant velocity of 6 m/s', 'An object at rest', 'Constant acceleration of 6 m/s²', 'An object slowing down'], answer: 0, explanation: 'The velocity stays at 6 m/s, so the motion is steady. A horizontal line has zero gradient: zero acceleration.', hint: 'Read the axis: this is velocity, not position.' },
    ],
    review: ['Read the axes and units first.', 'Gradient = Δy / Δx, with units of y ÷ x.', 'Through the origin = proportional; with an intercept = linear only.'],
  },
  {
    id: 'f-rearrange',
    title: 'Rearranging Physics Equations',
    tagline: 'Make any quantity the subject in a few clean steps',
    level: 2,
    concepts: [
      { heading: 'Do the same to both sides', body: 'An equation stays true if you do the **same operation to both sides**. To make a the subject of F = m a, divide both sides by m: **a = F / m**. Each step undoes one operation around the quantity you want.' },
      { heading: 'Undo in reverse order', body: 'Undo operations in the **reverse** of the order they were applied. In v = u + a t, t is multiplied by a and then u is added. So subtract u first, then divide by a: **t = (v − u) / a**.' },
      { heading: 'Powers and roots', body: 'A square is undone by a square root. From E = ½ m v²: multiply by 2 (2E = m v²), divide by m (v² = 2E/m), then take the root: **v = √(2E / m)**. Rearrange first, substitute numbers last.' },
    ],
    formulas: [
      {
        name: 'Example: time from the velocity equation',
        expr: 'v = u + a t  ⇒  t = (v − u) / a',
        vars: [
          { sym: 'v', meaning: 'final velocity', unit: 'm/s' },
          { sym: 'u', meaning: 'initial velocity', unit: 'm/s' },
          { sym: 'a', meaning: 'acceleration', unit: 'm/s²' },
          { sym: 't', meaning: 'time', unit: 's' },
        ],
        note: 'Rearranging never changes when a formula is valid: this one still needs constant acceleration.',
      },
    ],
    visual: { kind: 'quantity-anatomy', caption: 'Pull a measurement apart. After rearranging, the units on both sides must still match.' },
    worked: {
      title: 'Speed from kinetic energy',
      steps: ['KE = ½ m v²; find v when KE = 900 J and m = 2.0 kg', 'Multiply by 2: 2 KE = m v²', 'Divide by m: v² = 2 KE / m', 'Square-root: v = √(2 × 900 / 2.0) = √900 = 30 m/s'],
    },
    objectives: ['Rearrange an equation by doing the same to both sides', 'Undo operations in reverse order', 'Rearrange equations containing squares and roots'],
    realWorld: 'Engineers and doctors rearrange the same few formulas daily — the dose for a body mass, the time to reach a speed.',
    questions: [
      { id: 'f-rearrange-q1', type: 'mcq', prompt: 'Rearrange v = d / t to make t the subject.', options: ['t = d / v', 't = v / d', 't = d × v', 't = v − d'], answer: 0, explanation: 'Multiply both sides by t (v t = d), then divide by v: t = d / v.', hint: 'First get t out of the denominator.' },
      { id: 'f-rearrange-q2', type: 'numeric', prompt: 'Using P = V I, find the current I when P = 60 W and V = 230 V.', answer: 0.26, unit: 'A', tolerance: 0.02, steps: ['I = P / V', 'I = 60 W / 230 V', 'I ≈ 0.26 A'], explanation: 'Dividing both sides by V gives I = P / V = 60 / 230 ≈ 0.26 A.', hint: 'Divide both sides by V.' },
      { id: 'f-rearrange-q3', type: 'mcq', prompt: 'Make s the subject of v² = u² + 2 a s.', options: ['s = (v² − u²) / (2a)', 's = (v² + u²) / (2a)', 's = v² − u² / 2a', 's = 2a / (v² − u²)'], answer: 0, explanation: 'Subtract u² from both sides (v² − u² = 2as), then divide by 2a.', hint: 'Undo the + u² before the × 2a.' },
      { id: 'f-rearrange-q4', type: 'spot', prompt: 'A student makes r the subject of A = π r². Which line is wrong?', lines: ['A = π r²', 'A / π = r²', 'r = (A / π)²', 'r = √(A / π)'], answer: 2, explanation: 'A square is undone by a square root, not by squaring again. Line 3 should be r = √(A / π), as in the last line.', hint: 'What undoes a square?' },
      { id: 'f-rearrange-q5', type: 'fill', prompt: 'A 2.0 kg ball has 900 J of kinetic energy. Use v = √(2 KE / m).', sentence: 'v = ___ m/s', answer: 30, unit: 'm/s', explanation: 'v = √(2 × 900 / 2.0) = √900 = 30 m/s.', hint: 'Work out 2 × 900 / 2.0 first.' },
    ],
    review: ['Do the same operation to both sides.', 'Undo operations in reverse order.', 'Undo a square with a root; rearrange before substituting.'],
  },
];

/** Unit-challenge method questions for the new foundations units. */
export const challenges: { lessonId: string; question: Question }[] = [
  {
    lessonId: 'f-components',
    question: { id: 'ch-f4-order', type: 'order', prompt: 'Put the steps for adding two vectors at an angle in order.', items: ['Resolve each vector into x and y components', 'Add all the x components', 'Add all the y components', 'Combine with Pythagoras: R = √(R_x² + R_y²)', 'Find the angle: θ = tan⁻¹(R_y / R_x)'], explanation: 'Components turn the problem into two one-dimensional sums; only then can the resultant be rebuilt.', hint: 'You cannot add components you have not found yet.' },
  },
  {
    lessonId: 'f-rearrange',
    question: { id: 'ch-f5-spot', type: 'spot', prompt: 'A student finds the time for a car to go from 5 m/s to 25 m/s at 4 m/s². Which line is wrong?', errorClass: 'algebra', lines: ['v = u + a t', 't = v − u / a', 't = 25 − 5 / 4', 't = 23.75 s'], answer: 1, explanation: 'The whole of (v − u) must be divided by a: t = (v − u) / a = 20 / 4 = 5 s. Without brackets only u is divided, which gives the wrong 23.75 s.', hint: 'Which quantity should the 4 divide?' },
  },
];
