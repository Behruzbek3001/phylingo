import type { Lesson } from '../../../types';

/** Foundations of Physics, map numbers 2, 3, 6, 7, 9, 10, 12. */
export const lessons: Lesson[] = [
  {
    id: 'f-observe',
    title: 'Observations, Questions, and Predictions',
    tagline: 'Science starts with noticing something and asking why',
    level: 1,
    concepts: [
      { heading: 'Observing carefully', body: 'An **observation** is something you notice with your senses or an instrument: "the ice melted in 6 minutes". A **qualitative** observation describes ("it got warmer"); a **quantitative** one measures ("it rose by 4 °C"). Physics prefers numbers, because numbers can be compared.' },
      { heading: 'Asking a testable question', body: 'A good scientific question can be answered by measuring something. "Does a heavier ball roll faster down a ramp?" is **testable**: you can time it. "Is this ramp beautiful?" is not. Testable questions name what you will **change** and what you will **measure**.' },
      { heading: 'Making a prediction', body: 'A **prediction** says what you expect to measure **before** you measure it, and why: "If friction is small, both balls will take about 1.2 s." Writing it first matters: afterwards it is too easy to believe you "expected" whatever happened.' },
    ],
    formulas: [
      {
        name: 'Comparing a prediction with a measurement',
        expr: 'percentage difference = |measured − predicted| / predicted × 100%',
        vars: [
          { sym: 'measured', meaning: 'the value you actually recorded', unit: 'any' },
          { sym: 'predicted', meaning: 'the reference value: the one you expected beforehand, which you compare against and divide by (it must not be zero)', unit: 'same unit as measured' },
        ],
        note: 'The predicted value is the reference: divide by it, so it must not be zero, and use the same unit for both values. A small percentage difference supports the idea behind the prediction; a large one means something in the idea or the experiment needs a closer look.',
      },
    ],
    visual: { kind: 'scientific-method', caption: 'Tap each stage of the cycle. Observing and predicting come before any experiment.' },
    worked: {
      title: 'Checking a prediction',
      steps: ['Prediction: the ball takes 1.20 s to roll down the ramp', 'Measurement: 1.26 s', 'Difference: |1.26 − 1.20| = 0.06 s', 'Percentage: 0.06 / 1.20 × 100% = 5%', 'Close agreement: the prediction is supported, though not proved'],
    },
    objectives: ['Tell qualitative observations from quantitative ones', 'Turn a vague question into a testable one', 'Compare a prediction with a measurement'],
    realWorld: 'Weather forecasters publish a prediction every day, then check it against what happened to improve their models.',
    questions: [
      { id: 'f-observe-q1', type: 'mcq', prompt: 'Which observation is quantitative?', options: ['The water reached 72 °C after 3 minutes.', 'The water felt hot.', 'The water started to steam.', 'The kettle sounded louder.'], answer: 0, explanation: 'Only the first gives measured numbers (a temperature and a time). The others describe what happened without measuring it.', hint: 'Look for an observation with a number and a unit.', mistake: 'Steam and loudness are real observations, but without a measurement they are qualitative.' },
      { id: 'f-observe-q2', type: 'numeric', prompt: 'You predicted that a toy car would travel 2.50 m. It travelled 2.30 m. What is the percentage difference from the prediction?', answer: 8, unit: '%', steps: ['Difference: |2.30 − 2.50| = 0.20 m', 'Divide by the prediction: 0.20 / 2.50 = 0.08', 'Multiply by 100%: 8%'], explanation: 'The car fell 0.20 m short of a 2.50 m prediction, which is 8% of the predicted value.', hint: 'Divide the difference by the predicted value, then multiply by 100.', mistake: 'Dividing by the measured value (2.30 m) gives about 8.7%; the comparison is made with the prediction.' },
      { id: 'f-observe-q3', type: 'mcq', prompt: 'Which question can be tested by experiment?', options: ['Does the length of a pendulum change how long one swing takes?', 'Why does the universe exist?', 'Which colour of pendulum is prettiest?', 'Do pendulums enjoy swinging?'], answer: 0, explanation: 'You can change the length and time the swings. The others cannot be answered by measuring anything.', hint: 'Can you name something to change and something to measure?' },
      { id: 'f-observe-q4', type: 'truefalse', prompt: 'It is fine to write down your prediction after the experiment, as long as you are honest.', answer: false, explanation: 'Once you have seen the result, it is almost impossible not to be influenced by it. A prediction only tests an idea if it is fixed beforehand.', hint: 'Could the result change what you think you "would have predicted"?' },
      { id: 'f-observe-q5', type: 'order', prompt: 'Put these steps of a small investigation in order.', items: ['Notice that ice melts faster on a metal tray', 'Ask: does the tray material change the melting time?', 'Predict: metal will be fastest because it conducts heat well', 'Time ice cubes on metal, plastic and wood trays', 'Compare the times with the prediction'], explanation: 'Observation leads to a question, the question to a prediction, and only then do you measure and compare.', hint: 'You cannot predict before you have a question.' },
    ],
    review: ['Quantitative observations have numbers and units.', 'A testable question names what you change and what you measure.', 'Write the prediction before the experiment.', 'Percentage difference = |measured − predicted| / predicted × 100%.'],
  },
  {
    id: 'f-hypothesis',
    title: 'Scientific Hypotheses and Experiments',
    tagline: 'Change one thing, measure another, keep the rest the same',
    level: 1,
    concepts: [
      { heading: 'Hypothesis', body: 'A **hypothesis** is a possible explanation that leads to a testable prediction: "Heavier pendulums swing more slowly, so doubling the mass will lengthen the period." It must be possible for an experiment to show it **wrong**.' },
      { heading: 'Variables', body: 'The **independent variable** is what you deliberately change (the mass). The **dependent variable** is what you measure (the period). **Control variables** are everything you keep the same (length, release angle), so that only one thing can be causing any change.' },
      { heading: 'Fair tests and repeats', body: 'Changing two things at once makes a test unfair: you cannot tell which one mattered. Repeating each measurement and taking the **mean** reduces the effect of random scatter, and lets you see whether a difference is real or just noise.' },
    ],
    formulas: [
      {
        name: 'The mean of repeated readings',
        expr: 'mean = (x₁ + x₂ + … + xₙ) / n',
        vars: [
          { sym: 'x₁ … xₙ', meaning: 'the repeated readings', unit: 'same unit' },
          { sym: 'n', meaning: 'how many readings', unit: '' },
        ],
        note: 'Use the mean of readings taken under the same conditions; leave out a reading only if you know it was a mistake.',
      },
    ],
    visual: { kind: 'scientific-method', caption: 'Tap each stage. The hypothesis is what turns a question into a prediction you can test.' },
    worked: {
      title: 'Testing "heavier pendulums swing more slowly"',
      steps: ['Independent variable: bob mass (50 g, 100 g, 200 g)', 'Dependent variable: time for 10 swings', 'Controls: same string length (0.50 m) and same small release angle', 'Results: 14.2 s, 14.1 s, 14.2 s — the mass made no difference', 'Conclusion: the hypothesis is wrong; the period does not depend on mass'],
    },
    objectives: ['Write a hypothesis that leads to a testable prediction', 'Identify independent, dependent and control variables', 'Explain why repeats and fair tests matter'],
    realWorld: 'New medicines are tested the same way: one group gets the drug, one does not, and everything else is kept as similar as possible.',
    questions: [
      { id: 'f-hypothesis-q1', type: 'match', prompt: 'A student tests how the height of a ramp affects how far a car rolls. Match each item to its role.', pairs: [{ left: 'Height of the ramp', right: 'Independent variable' }, { left: 'Distance the car rolls', right: 'Dependent variable' }, { left: 'The same car every time', right: 'Control variable' }], explanation: 'The height is changed on purpose, the distance is measured, and the car is kept the same so it cannot cause any differences.', hint: 'Which one does the student choose, and which one do they record?' },
      { id: 'f-hypothesis-q2', type: 'numeric', prompt: 'Three timings of 10 swings are 14.2 s, 14.0 s and 14.3 s. What is the mean time?', answer: 14.17, unit: 's', tolerance: 0.005, steps: ['Add the readings: 14.2 + 14.0 + 14.3 = 42.5 s', 'Divide by the number of readings: 42.5 / 3', 'Mean ≈ 14.17 s'], explanation: 'The mean is the total divided by the number of readings: 42.5 s / 3 ≈ 14.17 s.', hint: 'Add all three and divide by 3.' },
      { id: 'f-hypothesis-q3', type: 'mcq', prompt: 'A student changes both the length and the mass of a pendulum between trials. What is wrong?', options: ['It is not a fair test: any change could be caused by either variable', 'Nothing, as long as the times are recorded', 'They should have changed the release angle as well', 'They needed more decimal places'], answer: 0, explanation: 'With two variables changing, there is no way to tell which one changed the period. Change one, control the rest.', hint: 'How many things should change at once?' },
      { id: 'f-hypothesis-q4', type: 'truefalse', prompt: 'A hypothesis that no possible experiment could show to be wrong is a strong scientific hypothesis.', answer: false, explanation: 'If nothing could ever show it wrong, it makes no real prediction and cannot be tested. Scientific hypotheses must be falsifiable.', hint: 'What would a test of it look like?' },
      { id: 'f-hypothesis-q5', type: 'spot', prompt: 'A student plans an experiment. Which line is the problem?', lines: ['Hypothesis: a bigger push makes a trolley speed up more', 'Change: the push, using 1 N, 2 N and 3 N', 'Measure: the acceleration with a light gate', 'Use a lighter trolley for the 3 N push'], answer: 3, explanation: 'Changing the trolley changes the mass as well as the push, so the test is no longer fair. The trolley must be a control variable.', hint: 'Which line changes a second variable?' },
    ],
    review: ['A hypothesis must lead to a prediction that could prove it wrong.', 'Change one independent variable, measure the dependent variable, control the rest.', 'Repeat readings and use the mean.'],
  },
  {
    id: 'f-derived',
    title: 'Derived Units',
    tagline: 'Every unit is built from seven base units',
    level: 1,
    concepts: [
      { heading: 'Built from base units', body: 'A **derived unit** is made by multiplying or dividing **base units**. Speed is metres ÷ seconds, so its unit is **m/s** (also written m s⁻¹). Area is m × m = **m²**. Density is kg ÷ m³ = **kg/m³**.' },
      { heading: 'Units with their own names', body: 'Some derived units are used so often they get a name. The **newton** (N) is the force that gives 1 kg an acceleration of 1 m/s², so **1 N = 1 kg·m/s²**. The **joule** is 1 N·m = 1 kg·m²/s², and the **watt** is 1 J/s.' },
      { heading: 'Units follow the formula', body: 'To find the unit of a quantity, put the units into its defining formula. Pressure = force ÷ area, so its unit is N/m², named the **pascal** (Pa). Working this way also checks your algebra: wrong units mean a wrong formula.' },
    ],
    formulas: [
      {
        name: 'The newton in base units',
        expr: '1 N = 1 kg · m/s²',
        vars: [
          { sym: 'N', meaning: 'newton, the unit of force', unit: '' },
          { sym: 'kg · m/s²', meaning: 'mass × acceleration', unit: '' },
        ],
        note: 'Because F = m·a, the unit of force must be the unit of mass times the unit of acceleration.',
      },
    ],
    visual: { kind: 'quantity-anatomy', caption: 'Pull a measurement apart: its derived unit is made of base units.' },
    worked: {
      title: 'The unit of kinetic energy',
      steps: ['KE = ½ m v²', 'Units: kg × (m/s)²', '= kg · m²/s²', 'That is 1 N·m = 1 joule'],
    },
    objectives: ['Build a derived unit from base units', 'Express the newton, joule and pascal in base units', 'Use units to check a formula'],
    realWorld: 'Electricity bills charge in kilowatt-hours — a derived unit of energy equal to 3.6 million joules.',
    questions: [
      { id: 'f-derived-q1', type: 'match', prompt: 'Match each quantity to its SI unit.', pairs: [{ left: 'Speed', right: 'm/s' }, { left: 'Acceleration', right: 'm/s²' }, { left: 'Density', right: 'kg/m³' }, { left: 'Force', right: 'kg · m/s²' }], explanation: 'Each unit follows from the definition: speed = distance/time, acceleration = change in speed/time, density = mass/volume, force = mass × acceleration.', hint: 'Write the formula that defines each quantity.' },
      { id: 'f-derived-q2', type: 'numeric', prompt: 'A 4.0 kg trolley accelerates at 2.5 m/s². What is the resultant force in newtons?', answer: 10, unit: 'N', steps: ['F = m × a', 'F = 4.0 kg × 2.5 m/s²', 'F = 10 kg·m/s² = 10 N'], explanation: 'kg × m/s² is exactly a newton, so 4.0 × 2.5 = 10 N.', hint: 'Multiply mass by acceleration; the units combine into newtons.' },
      { id: 'f-derived-q3', type: 'mcq', prompt: 'Pressure is force ÷ area. Which is its unit in base units?', options: ['kg/(m·s²)', 'kg·m/s²', 'kg·m²/s²', 'kg/m³'], answer: 0, explanation: 'N/m² = (kg·m/s²) / m² = kg/(m·s²). The other options are the units of force, energy and density.', hint: 'Divide kg·m/s² by m².' },
      { id: 'f-derived-q4', type: 'truefalse', prompt: 'The joule can be written as kg·m²/s².', answer: true, explanation: 'Work = force × distance, so 1 J = 1 N × 1 m = (kg·m/s²) × m = kg·m²/s².', hint: 'A joule is a newton times a metre.' },
      { id: 'f-derived-q5', type: 'fill', prompt: 'A pump does 600 J of work in 4.0 s. Power is work ÷ time.', sentence: 'Power = ___ W', answer: 150, unit: 'W', explanation: '600 J / 4.0 s = 150 J/s, and one joule per second is one watt.', hint: 'Divide the work by the time.' },
    ],
    review: ['Derived units are products and quotients of base units.', '1 N = 1 kg·m/s², 1 J = 1 N·m, 1 W = 1 J/s, 1 Pa = 1 N/m².', 'Put units into a formula to find — and check — the unit of the result.'],
  },
  {
    id: 'f-measuring',
    title: 'Measuring Length, Time, and Mass',
    tagline: 'Choosing the right instrument and reading it properly',
    level: 1,
    concepts: [
      { heading: 'Length', body: 'A metre rule reads to the nearest **millimetre**; vernier calipers to about **0.1 mm**; a micrometer to **0.01 mm**. Choose an instrument whose smallest division is small compared with what you measure. Read scales **at eye level** to avoid **parallax** error.' },
      { heading: 'Time', body: 'A stopwatch shows hundredths of a second, but your **reaction time** (about 0.2 s) is far larger. To time something short, time **many** repeats and divide: 20 swings taking 28.4 s gives 1.42 s per swing, and the reaction error is shared out over all 20.' },
      { heading: 'Mass', body: 'A **balance** measures mass in grams or kilograms. **Zero** (tare) it first, so the reading starts from nothing. Mass is not weight: weight is the gravitational force on a mass, measured in newtons.' },
    ],
    formulas: [
      {
        name: 'Timing one of many repeats',
        expr: 'T = t_total / N',
        vars: [
          { sym: 'T', meaning: 'time for one repeat (e.g. one swing)', unit: 's' },
          { sym: 't_total', meaning: 'time for all the repeats', unit: 's' },
          { sym: 'N', meaning: 'number of repeats timed', unit: '' },
        ],
        note: 'The reaction-time error stays about the same, so dividing by N makes it N times smaller per repeat.',
      },
    ],
    visual: { kind: 'precision-target', caption: 'Four ways measurements can land. A better instrument or method moves you towards the centre.' },
    worked: {
      title: 'Thickness of one sheet of paper',
      steps: ['One sheet is too thin for a ruler', 'Measure a stack of 200 sheets: 2.0 cm', 'Divide: 2.0 cm / 200 = 0.010 cm', 'One sheet ≈ 0.10 mm thick'],
    },
    objectives: ['Choose a suitable instrument for a measurement', 'Reduce timing error by timing many repeats', 'Avoid parallax and zero errors'],
    realWorld: 'Olympic sprints are timed electronically, because a human with a stopwatch adds about 0.2 s of reaction time.',
    questions: [
      { id: 'f-measuring-q1', type: 'mcq', prompt: 'Which instrument is best for measuring the diameter of a wire (about 0.5 mm)?', options: ['Micrometer', 'Metre rule', 'Tape measure', 'Stopwatch'], answer: 0, explanation: 'A micrometer reads to 0.01 mm, small compared with 0.5 mm. A metre rule only reads to 1 mm — larger than the wire itself.', hint: 'The smallest division should be much smaller than the thing measured.' },
      { id: 'f-measuring-q2', type: 'numeric', prompt: 'A student times 20 swings of a pendulum as 28.4 s. What is the time for one swing?', answer: 1.42, unit: 's', steps: ['Time for one swing: T = t_total / N', 'T = 28.4 s / 20', 'T = 1.42 s'], explanation: 'Timing 20 swings and dividing shares the reaction-time error across all of them.', hint: 'Divide the total time by the number of swings.' },
      { id: 'f-measuring-q3', type: 'truefalse', prompt: 'Reading a scale from above or below eye level can make the reading wrong.', answer: true, explanation: 'This is parallax error: the pointer or liquid level lines up with a different mark when viewed at an angle.', hint: 'Think about reading a measuring cylinder from above.' },
      { id: 'f-measuring-q4', type: 'mcq', prompt: 'A balance shows 3 g with nothing on it. A sample then reads 125 g. What is its mass?', options: ['122 g', '125 g', '128 g', '3 g'], answer: 0, explanation: 'The balance has a zero error of +3 g, so every reading is 3 g too high: 125 − 3 = 122 g. Zeroing the balance first avoids this.', hint: 'The empty balance should read 0.', mistake: 'Adding the 3 g makes the error twice as large.' },
      { id: 'f-measuring-q5', type: 'fill', prompt: 'A stack of 200 identical coins is 30 cm tall.', sentence: 'Thickness of one coin = ___ mm', answer: 1.5, unit: 'mm', explanation: '30 cm = 300 mm, and 300 mm / 200 = 1.5 mm per coin.', hint: 'Convert to millimetres, then divide by 200.' },
    ],
    review: ['Pick an instrument whose smallest division is small compared with the measurement.', 'Time many repeats and divide to beat reaction time.', 'Read at eye level; zero balances before use.'],
  },
  {
    id: 'f-uncertainty',
    title: 'Measurement Uncertainty',
    tagline: 'Every measurement comes with a ± range',
    level: 2,
    concepts: [
      { heading: 'The ± range', body: 'No measurement is exact. Writing **25.0 ± 0.5 cm** says the true value is very likely between 24.5 and 25.5 cm. The **uncertainty** is at least half the smallest scale division, and often larger if the readings scatter.' },
      { heading: 'From repeated readings', body: 'When repeats scatter, a simple estimate of the uncertainty is **half the range**: (largest − smallest) / 2. Readings of 2.31, 2.35 and 2.27 s give a mean of 2.31 s and an uncertainty of (2.35 − 2.27)/2 = **0.04 s**.' },
      { heading: 'Percentage uncertainty', body: '**Percentage uncertainty** = uncertainty ÷ value × 100%. It tells you how good a measurement is relative to its size: ±1 mm on a 1 m rod is 0.1%, but ±1 mm on a 10 mm bolt is 10%.' },
    ],
    formulas: [
      {
        name: 'Percentage uncertainty',
        expr: '%U = (Δx / x) × 100%',
        vars: [
          { sym: 'Δx', meaning: 'absolute uncertainty', unit: 'same unit as x' },
          { sym: 'x', meaning: 'measured value', unit: 'any' },
        ],
        note: 'Here Δ means "uncertainty in", not "change in".',
      },
    ],
    visual: { kind: 'precision-target', caption: 'Tap the targets. A tight cluster means small uncertainty; it can still be off-centre.' },
    worked: {
      title: 'Uncertainty of a timing',
      steps: ['Readings: 2.31 s, 2.35 s, 2.27 s', 'Mean: (2.31 + 2.35 + 2.27) / 3 = 2.31 s', 'Half the range: (2.35 − 2.27) / 2 = 0.04 s', 'Result: 2.31 ± 0.04 s', 'Percentage: 0.04 / 2.31 × 100% ≈ 1.7%'],
    },
    objectives: ['Write a measurement with its uncertainty', 'Estimate uncertainty from repeated readings', 'Calculate a percentage uncertainty'],
    realWorld: 'Medical test results come with reference ranges, because every measurement of blood chemistry has an uncertainty.',
    questions: [
      { id: 'f-uncertainty-q1', type: 'mcq', prompt: 'A length is recorded as 48.0 ± 0.5 cm. Which true value is consistent with the measurement?', options: ['48.3 cm', '48.6 cm', '47.4 cm', '49.0 cm'], answer: 0, explanation: 'The range is 47.5 to 48.5 cm. Only 48.3 cm lies inside it.', hint: 'Add and subtract 0.5 cm from 48.0 cm.' },
      { id: 'f-uncertainty-q2', type: 'numeric', prompt: 'Repeated readings are 5.2 s, 5.6 s and 5.4 s. Using half the range, what is the uncertainty?', answer: 0.2, unit: 's', steps: ['Range = largest − smallest = 5.6 − 5.2 = 0.4 s', 'Uncertainty = range / 2', 'Uncertainty = 0.2 s'], explanation: 'Half the range is 0.4 s / 2 = 0.2 s, so the result is 5.4 ± 0.2 s.', hint: 'Find the spread of the readings, then halve it.' },
      { id: 'f-uncertainty-q3', type: 'numeric', prompt: 'A rod is measured as 250 ± 2 mm. What is the percentage uncertainty?', answer: 0.8, unit: '%', steps: ['%U = Δx / x × 100%', '%U = 2 / 250 × 100%', '%U = 0.8%'], explanation: '2 mm is 0.8% of 250 mm.', hint: 'Divide the uncertainty by the value.' },
      { id: 'f-uncertainty-q4', type: 'truefalse', prompt: 'The same absolute uncertainty is a bigger problem for a small measurement than for a large one.', answer: true, explanation: '±1 mm is 10% of 10 mm but only 0.1% of 1000 mm. The percentage uncertainty shows this.', hint: 'Compare the percentage uncertainties.' },
      { id: 'f-uncertainty-q5', type: 'mcq', prompt: 'A ruler is marked in millimetres. What is the smallest sensible uncertainty for one reading?', options: ['± 0.5 mm', '± 0.05 mm', '± 1 cm', '± 0 mm'], answer: 0, explanation: 'You can judge a reading to about half the smallest division, 0.5 mm. Claiming ±0.05 mm is beyond what the scale can show.', hint: 'Half of the smallest division.' },
    ],
    review: ['Every measurement is value ± uncertainty.', 'From repeats: uncertainty ≈ half the range.', 'Percentage uncertainty = uncertainty / value × 100%.'],
  },
  {
    id: 'f-sigfigs',
    title: 'Significant Figures',
    tagline: 'How many digits does your answer deserve?',
    level: 1,
    concepts: [
      { heading: 'Which digits count', body: '**Significant figures** are the digits that carry information about the measurement. All **non-zero** digits count. Zeros **between** digits count (2.05 has three). **Leading** zeros never count (0.0031 has two). **Trailing** zeros after a decimal point count (4.50 has three).' },
      { heading: 'Rounding', body: 'To round to n significant figures, keep n digits from the first non-zero one and look at the next digit: 5 or more rounds up. 0.004768 to two significant figures is **0.0048**; 26 471 to three is **26 500**.' },
      { heading: 'Answers from data', body: 'In a multiplication or division, give the result to the **fewest significant figures** of the data. 3.4 m × 2.156 m = 7.3304 m², which is written as **7.3 m²** because 3.4 has only two.' },
    ],
    formulas: [
      {
        name: 'Rule for products and quotients',
        expr: 'sig. figs (answer) = fewest sig. figs (data)',
        vars: [{ sym: 'sig. figs', meaning: 'number of significant figures', unit: '' }],
        note: 'Round only at the end of a calculation, so rounding errors do not pile up.',
      },
    ],
    visual: { kind: 'prefix-scale', caption: 'Slide across the powers of ten. Changing the unit moves the decimal point but never changes the significant figures.' },
    worked: {
      title: 'Speed to the right precision',
      steps: ['Distance 125.0 m (4 s.f.), time 9.7 s (2 s.f.)', 'v = 125.0 / 9.7 = 12.886… m/s', 'Fewest significant figures in the data: 2', 'v = 13 m/s'],
    },
    objectives: ['Count significant figures in any number', 'Round to a given number of significant figures', 'Give calculated answers to a sensible precision'],
    realWorld: 'A lab report claiming a speed of 12.886 m/s from a hand-held stopwatch tells the reader you did not think about precision.',
    questions: [
      { id: 'f-sigfigs-q1', type: 'match', prompt: 'Match each number to its number of significant figures.', pairs: [{ left: '0.0052', right: '2' }, { left: '3.040', right: '4' }, { left: '7.08', right: '3' }, { left: '9', right: '1' }], explanation: 'Leading zeros do not count; zeros between digits and trailing zeros after the decimal point do.', hint: 'Start counting at the first non-zero digit.' },
      { id: 'f-sigfigs-q2', type: 'numeric', prompt: 'Round 0.004768 to two significant figures.', answer: 0.0048, unit: '', tolerance: 0.001, steps: ['First non-zero digit: 4', 'Keep two digits: 4 and 7', 'The next digit is 6, so round 7 up to 8', '0.0048'], explanation: 'Keeping two significant figures gives 0.0047|68, and the 6 rounds the 7 up: 0.0048.', hint: 'Count from the first non-zero digit.' },
      { id: 'f-sigfigs-q3', type: 'mcq', prompt: 'A plate measures 3.4 m by 2.156 m. How should its area be written?', options: ['7.3 m²', '7.3304 m²', '7.33 m²', '7 m²'], answer: 0, explanation: '3.4 m has two significant figures, the fewest in the data, so the area is given to two: 7.3 m².', hint: 'Which measurement is less precise?' },
      { id: 'f-sigfigs-q4', type: 'truefalse', prompt: '2.50 and 2.5 have the same number of significant figures.', answer: false, explanation: '2.50 has three significant figures and 2.5 has two. The trailing zero says the value is known to the hundredths place.', hint: 'Do trailing zeros after the decimal point count?' },
      { id: 'f-sigfigs-q5', type: 'fill', prompt: 'A car travels 125.0 m in 9.7 s.', sentence: 'Average speed to the correct significant figures = ___ m/s', answer: 13, unit: 'm/s', tolerance: 0.001, explanation: '125.0 / 9.7 = 12.89 m/s, rounded to two significant figures (from 9.7 s) gives 13 m/s.', hint: 'The time has only two significant figures.', mistake: '12.9 m/s keeps three figures, more than the 9.7 s timing supports.' },
    ],
    review: ['Non-zero digits and zeros between them count; leading zeros do not.', 'Trailing zeros after a decimal point count.', 'Products and quotients: round to the fewest significant figures in the data, at the end.'],
  },
  {
    id: 'f-prefixes',
    title: 'SI Prefixes',
    tagline: 'From nanometres to gigawatts with one set of words',
    level: 1,
    concepts: [
      { heading: 'Prefixes are powers of ten', body: 'A **prefix** multiplies a unit by a power of ten. **kilo (k) = 10³**, **mega (M) = 10⁶**, **giga (G) = 10⁹**; **milli (m) = 10⁻³**, **micro (μ) = 10⁻⁶**, **nano (n) = 10⁻⁹**. So 5 km = 5 × 10³ m and 3 μs = 3 × 10⁻⁶ s.' },
      { heading: 'Converting', body: 'To remove a prefix, **replace it with its power of ten**: 450 nm = 450 × 10⁻⁹ m = 4.5 × 10⁻⁷ m. To add one, divide by its power: 2 500 000 W = 2.5 × 10⁶ W = **2.5 MW**.' },
      { heading: 'Careful with capitals', body: 'Capital and small letters mean different things: **M** is mega (10⁶) but **m** is milli (10⁻³). A 1 Mm road is a thousand kilometres long; a 1 mm screw is very small. Always write prefixes exactly.' },
    ],
    formulas: [
      {
        name: 'Removing a prefix',
        expr: 'value with prefix × (power of ten) = value in base unit',
        vars: [{ sym: 'power of ten', meaning: 'k = 10³, M = 10⁶, G = 10⁹, m = 10⁻³, μ = 10⁻⁶, n = 10⁻⁹', unit: '' }],
        note: 'For squared or cubed units the factor is squared or cubed too: 1 km² = 10⁶ m².',
      },
    ],
    visual: { kind: 'prefix-scale', caption: 'Slide through the powers of ten from nanometres to gigametres. Each prefix is a step of 10³.' },
    worked: {
      title: 'Wavelength of green light',
      steps: ['λ = 530 nm', 'n = 10⁻⁹', 'λ = 530 × 10⁻⁹ m', 'λ = 5.3 × 10⁻⁷ m'],
    },
    objectives: ['Recall the common SI prefixes and their powers of ten', 'Convert between prefixed and base units', 'Avoid confusing M and m'],
    realWorld: 'Phone storage is sold in gigabytes, computer chips are built in nanometres, and power stations are rated in megawatts.',
    questions: [
      { id: 'f-prefixes-q1', type: 'match', prompt: 'Match each prefix to its power of ten.', pairs: [{ left: 'kilo (k)', right: '10³' }, { left: 'mega (M)', right: '10⁶' }, { left: 'milli (m)', right: '10⁻³' }, { left: 'micro (μ)', right: '10⁻⁶' }], explanation: 'Each common prefix is a step of a thousand: milli, micro and nano go down; kilo, mega and giga go up.', hint: 'Kilo is a thousand; milli is a thousandth.' },
      { id: 'f-prefixes-q2', type: 'numeric', prompt: 'A power station produces 2.5 GW. How many watts is that? (You can type 2.5e9.)', answer: 2.5e9, unit: 'W', steps: ['G = 10⁹', '2.5 GW = 2.5 × 10⁹ W'], explanation: 'Giga means 10⁹, so 2.5 GW = 2.5 × 10⁹ W = 2 500 000 000 W.', hint: 'Replace G with 10⁹.' },
      { id: 'f-prefixes-q3', type: 'mcq', prompt: 'Which length is the largest?', options: ['3 km', '2 000 000 mm', '30 000 cm', '5 × 10⁸ μm'], answer: 0, explanation: 'In metres: 3 km = 3000 m, 2 000 000 mm = 2000 m, 30 000 cm = 300 m and 5 × 10⁸ μm = 500 m. The largest is 3 km.', hint: 'Convert every option to metres.' },
      { id: 'f-prefixes-q4', type: 'truefalse', prompt: '5 Mm and 5 mm are the same length.', answer: false, explanation: '5 Mm = 5 × 10⁶ m (5000 km), while 5 mm = 5 × 10⁻³ m. Capital M is mega; small m is milli.', hint: 'Capital or small letter?' },
      { id: 'f-prefixes-q5', type: 'fill', prompt: 'A signal takes 450 μs to cross a circuit board.', sentence: '450 μs = ___ s', answer: 0.00045, unit: 's', tolerance: 0.001, explanation: 'μ = 10⁻⁶, so 450 μs = 450 × 10⁻⁶ s = 4.5 × 10⁻⁴ s = 0.00045 s.', hint: 'Replace μ with 10⁻⁶.' },
    ],
    review: ['k = 10³, M = 10⁶, G = 10⁹; m = 10⁻³, μ = 10⁻⁶, n = 10⁻⁹.', 'Remove a prefix by replacing it with its power of ten.', 'M (mega) and m (milli) differ by a factor of 10⁹.'],
  },
];
