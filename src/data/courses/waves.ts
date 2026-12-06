import type { Course } from '../../types';

/** Samples y = A·sin(2πx/λ) for graph questions. */
function sine(amplitude: number, wavelength: number, xMax: number): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i <= 80; i++) {
    const x = (xMax * i) / 80;
    pts.push([x, +(amplitude * Math.sin((2 * Math.PI * x) / wavelength)).toFixed(3)]);
  }
  return pts;
}

export const waves: Course = {
  id: 'waves',
  title: 'Waves and Sound',
  short: 'Waves',
  description: 'How energy travels as waves — from ocean swells to the notes you hear.',
  color: '#7c3aed',
  icon: 'Waves',
  units: [
    {
      id: 'waves-u1',
      title: 'Wave Basics',
      description: 'The anatomy of a wave and the wave equation.',
      lessons: [
        {
          id: 'w-properties',
          title: 'Wave Properties',
          tagline: 'Energy on the move, matter staying put',
          concepts: [
            {
              heading: 'Waves carry energy, not matter',
              body: 'A **wave** transfers **energy** from one place to another without transferring matter. A seagull on the sea bobs up and down as waves pass — it is not carried to the shore.',
            },
            {
              heading: 'Transverse and longitudinal',
              body: 'In a **transverse** wave the particles oscillate **perpendicular** to the direction of travel (light, ripples on water, a shaken rope). In a **longitudinal** wave they oscillate **parallel** to it (sound, a pushed slinky).',
            },
            {
              heading: 'Describing a wave',
              body: '**Amplitude** A: maximum displacement from the rest position. **Wavelength** λ: distance between two neighbouring crests. **Period** T: time for one full oscillation. **Frequency** f: oscillations per second.',
            },
          ],
          formulas: [
            {
              name: 'Frequency and period',
              expr: 'f = 1 / T',
              vars: [
                { sym: 'f', meaning: 'frequency', unit: 'Hz' },
                { sym: 'T', meaning: 'period', unit: 's' },
              ],
              note: '1 hertz = 1 oscillation per second.',
            },
          ],
          visual: { kind: 'wave', caption: 'Adjust amplitude and wavelength. Watch the marked particle: it moves up and down, not along.' },
          questions: [
            {
              id: 'w-prop-q1',
              type: 'mcq',
              prompt: 'What does a wave transfer from one place to another?',
              options: ['Energy, but not matter', 'Matter, but not energy', 'Both matter and energy', 'Neither'],
              answer: 0,
              explanation: 'Particles of the medium oscillate around fixed positions; only the energy (and information) travels onward.',
              hint: 'Think about the seagull on the waves.',
            },
            {
              id: 'w-prop-q2',
              type: 'numeric',
              prompt: 'A wave has a period of 0.02 s. What is its frequency?',
              answer: 50,
              unit: 'Hz',
              steps: ['f = 1 / T', 'f = 1 / 0.02 s', 'f = 50 Hz'],
              explanation: 'f = 1 / 0.02 = 50 Hz — the frequency of mains electricity in Europe.',
              hint: 'Frequency is the reciprocal of period.',
            },
            {
              id: 'w-prop-q3',
              type: 'match',
              prompt: 'Match each wave property with its definition.',
              pairs: [
                { left: 'Amplitude', right: 'Maximum displacement from rest position' },
                { left: 'Wavelength', right: 'Distance between neighbouring crests' },
                { left: 'Period', right: 'Time for one complete oscillation' },
                { left: 'Frequency', right: 'Number of oscillations per second' },
              ],
              explanation: 'Amplitude and wavelength are distances (m); period is a time (s); frequency is a rate (Hz).',
              hint: 'Two are measured in metres, one in seconds, one in hertz.',
            },
            {
              id: 'w-prop-q4',
              type: 'truefalse',
              prompt: 'Light is a longitudinal wave.',
              answer: false,
              explanation: 'Light is a transverse electromagnetic wave: its electric and magnetic fields oscillate perpendicular to its direction of travel. That is why light can be polarised.',
              hint: 'Polarising sunglasses only work on transverse waves.',
            },
            {
              id: 'w-prop-q5',
              type: 'mcq',
              prompt: 'Which type of wave is sound in air?',
              options: ['Longitudinal', 'Transverse', 'Electromagnetic', 'Neither — it is not a wave'],
              answer: 0,
              explanation: 'Air molecules oscillate back and forth along the direction the sound travels, forming compressions and rarefactions.',
              hint: 'Think of a slinky being pushed and pulled along its length.',
            },
          ],
          review: [
            'Waves transfer energy without transferring matter.',
            'Transverse: perpendicular oscillation. Longitudinal: parallel.',
            'Amplitude, wavelength, period, frequency; f = 1 / T.',
          ],
        },
        {
          id: 'w-frequency',
          title: 'Frequency and Wavelength',
          tagline: 'The wave equation v = fλ',
          concepts: [
            {
              heading: 'Frequency',
              body: '**Frequency** is how many complete waves pass a point each second, in hertz (Hz). It is set by the **source** — how fast the guitar string or speaker cone vibrates.',
            },
            {
              heading: 'The wave equation',
              body: 'Each second, f waves each of length λ pass by, so the wave travels **v = f λ** metres per second. This equation works for every kind of wave: sound, water, light.',
            },
            {
              heading: 'Trade-off',
              body: 'In a given medium the wave speed is fixed. So if you **double the frequency**, the wavelength must **halve**. High notes have short wavelengths; low notes have long ones.',
            },
          ],
          formulas: [
            {
              name: 'The wave equation',
              expr: 'v = f · λ',
              vars: [
                { sym: 'v', meaning: 'wave speed', unit: 'm/s' },
                { sym: 'f', meaning: 'frequency', unit: 'Hz' },
                { sym: 'λ', meaning: 'wavelength (Greek "lambda")', unit: 'm' },
              ],
            },
          ],
          visual: { kind: 'wave', caption: 'Change the frequency. With speed fixed, the wavelength responds automatically.', params: { lockSpeed: 1 } },
          questions: [
            {
              id: 'w-freq-q1',
              type: 'mcq',
              prompt: 'A wave’s speed stays the same, but its frequency doubles. What happens to the wavelength?',
              options: ['It halves', 'It doubles', 'It stays the same', 'It quadruples'],
              answer: 0,
              explanation: 'v = fλ is constant, so λ = v / f. Doubling f halves λ.',
              hint: 'Rearrange v = fλ for λ.',
            },
            {
              id: 'w-freq-q2',
              type: 'numeric',
              prompt: 'A sound wave travels at 340 m/s with a frequency of 170 Hz. What is its wavelength?',
              answer: 2,
              unit: 'm',
              steps: ['λ = v / f', 'λ = 340 / 170', 'λ = 2 m'],
              explanation: 'λ = v / f = 340 / 170 = 2 m: 170 complete waves, each 2 m long, pass every second.',
              hint: 'λ = v / f.',
              mistake: '57 800 comes from multiplying v × f — that has units of m/s², not metres.',
            },
            {
              id: 'w-freq-q3',
              type: 'graph',
              prompt: 'This graph shows a snapshot of a wave. What is its wavelength?',
              graph: { xLabel: 'distance (m)', yLabel: 'displacement (cm)', series: [{ points: sine(3, 4, 12) }], xMax: 12, yMax: 4, yMin: -4 },
              options: ['4 m', '2 m', '8 m', '3 m'],
              answer: 0,
              explanation: 'The pattern repeats every 4 m: from one crest (x = 1 m) to the next (x = 5 m). 3 is the amplitude in cm, not the wavelength.',
              hint: 'Measure from one crest to the next crest.',
              mistake: '2 m is crest-to-trough — only half a wavelength.',
            },
            {
              id: 'w-freq-q4',
              type: 'fill',
              prompt: 'An FM radio station broadcasts at 100 MHz. Radio waves travel at 3.0 × 10⁸ m/s.',
              sentence: 'Wavelength = ___ m',
              answer: 3,
              unit: 'm',
              explanation: 'λ = v / f = 3.0 × 10⁸ / 1.0 × 10⁸ = 3 m. (100 MHz = 100 × 10⁶ Hz = 10⁸ Hz.)',
              hint: 'Convert MHz to Hz first: mega = 10⁶.',
            },
            {
              id: 'w-freq-q5',
              type: 'truefalse',
              prompt: 'Frequency is measured in hertz, which means oscillations per second.',
              answer: true,
              explanation: '1 Hz = 1 complete oscillation per second (1/s). Your heart beats at roughly 1.2 Hz.',
              hint: 'Named after Heinrich Hertz, who first produced radio waves.',
            },
          ],
          review: [
            'Frequency is set by the source; measured in hertz.',
            'v = f λ for every type of wave.',
            'At fixed speed, higher frequency means shorter wavelength.',
          ],
        },
      ],
    },
    {
      id: 'waves-u2',
      title: 'Sound',
      description: 'Sound waves, echoes, and how media change wave speed.',
      lessons: [
        {
          id: 'w-sound',
          title: 'Sound Waves',
          tagline: 'Vibrations you can hear',
          concepts: [
            {
              heading: 'Compressions and rarefactions',
              body: 'Sound is a **longitudinal** wave. A vibrating source pushes air molecules together (**compressions**) and lets them spread out (**rarefactions**). These pressure variations travel to your ear.',
            },
            {
              heading: 'Sound needs a medium',
              body: 'Sound travels through solids, liquids and gases, but **not through a vacuum** — there are no particles to pass the vibration on. In space, explosions are silent.',
            },
            {
              heading: 'Pitch and loudness',
              body: '**Pitch** depends on **frequency**: higher frequency → higher note. **Loudness** depends on **amplitude**. Humans hear roughly **20 Hz to 20 000 Hz**; above that is **ultrasound**, used in medical imaging.',
            },
          ],
          formulas: [
            {
              name: 'Echo distance',
              expr: 'd = v · t / 2',
              vars: [
                { sym: 'd', meaning: 'distance to reflecting surface', unit: 'm' },
                { sym: 'v', meaning: 'speed of sound', unit: 'm/s' },
                { sym: 't', meaning: 'time for echo to return', unit: 's' },
              ],
              note: 'Divide by 2 because the sound travels there AND back.',
            },
          ],
          visual: { kind: 'sound-wave', caption: 'Each dot is an air molecule. Compressions travel; molecules only jiggle.' },
          questions: [
            {
              id: 'w-sound-q1',
              type: 'mcq',
              prompt: 'Why can astronauts on a spacewalk not hear each other directly?',
              options: [
                'Sound needs a medium, and space is (almost) a vacuum',
                'Sound travels too fast in space',
                'Their helmets reflect all sound',
                'Sound frequency is too high in space',
              ],
              answer: 0,
              explanation: 'Sound is a mechanical wave: it needs particles to pass on vibrations. Astronauts use radios — electromagnetic waves can cross a vacuum.',
              hint: 'What does sound travel through?',
            },
            {
              id: 'w-sound-q2',
              type: 'numeric',
              prompt: 'You shout towards a cliff and hear the echo 1.2 s later. The speed of sound is 340 m/s. How far away is the cliff?',
              answer: 204,
              unit: 'm',
              steps: ['Total path = v × t = 340 × 1.2 = 408 m', 'Sound goes there and back, so halve it', 'd = 408 / 2 = 204 m'],
              explanation: 'd = vt / 2 = 340 × 1.2 / 2 = 204 m.',
              hint: 'The sound travels to the cliff and back.',
              mistake: '408 m is the round trip. The cliff is half that distance away.',
            },
            {
              id: 'w-sound-q3',
              type: 'match',
              prompt: 'Match each term with its meaning.',
              pairs: [
                { left: 'Pitch', right: 'Determined by frequency' },
                { left: 'Loudness', right: 'Determined by amplitude' },
                { left: 'Ultrasound', right: 'Frequency above 20 kHz' },
                { left: 'Echo', right: 'Reflected sound' },
              ],
              explanation: 'High pitch = high frequency; loud = large amplitude. Bats and medical scanners use ultrasound echoes.',
              hint: 'Pitch is about how high or low a note is.',
            },
            {
              id: 'w-sound-q4',
              type: 'truefalse',
              prompt: 'Sound travels faster in steel than in air.',
              answer: true,
              explanation: 'About 5900 m/s in steel versus 343 m/s in air. Tightly bonded, stiff materials pass vibrations on much faster.',
              hint: 'Put your ear to a railway track…',
            },
            {
              id: 'w-sound-q5',
              type: 'mcq',
              prompt: 'A violinist plays a higher-pitched note. What has changed about the sound wave?',
              options: ['Higher frequency', 'Larger amplitude', 'Faster speed in air', 'Longer wavelength'],
              answer: 0,
              explanation: 'Pitch is set by frequency. The speed in air is unchanged, so a higher frequency actually means a SHORTER wavelength.',
              hint: 'Which property is linked to pitch?',
            },
          ],
          review: [
            'Sound: longitudinal compressions and rarefactions.',
            'Needs a medium — no sound in a vacuum.',
            'Pitch ↔ frequency, loudness ↔ amplitude; human range 20 Hz–20 kHz.',
            'Echo: d = vt / 2.',
          ],
        },
        {
          id: 'w-speed',
          title: 'Wave Speed',
          tagline: 'The medium sets the pace',
          concepts: [
            {
              heading: 'The medium decides',
              body: 'Wave speed depends on the **medium**, not on the source. Sound: ~343 m/s in air, ~1480 m/s in water, ~5900 m/s in steel. Light: 3.0 × 10⁸ m/s in a vacuum, slower in glass.',
            },
            {
              heading: 'Crossing a boundary',
              body: 'When a wave enters a new medium, its **frequency stays the same** (set by the source), but its **speed changes** — so its **wavelength changes** too (λ = v / f). This causes refraction.',
            },
            {
              heading: 'Measuring speed',
              body: 'Speed can be found from **v = d / t** (time a pulse over a distance) or from **v = f λ**. Lightning and thunder: light arrives almost instantly, sound takes about 3 s per kilometre.',
            },
          ],
          formulas: [
            {
              name: 'Two routes to wave speed',
              expr: 'v = d / t      v = f · λ',
              vars: [
                { sym: 'd', meaning: 'distance travelled', unit: 'm' },
                { sym: 't', meaning: 'time taken', unit: 's' },
                { sym: 'f', meaning: 'frequency', unit: 'Hz' },
                { sym: 'λ', meaning: 'wavelength', unit: 'm' },
              ],
            },
          ],
          visual: { kind: 'wave', caption: 'Pick a medium. The frequency stays fixed; speed and wavelength change together.', params: { media: 1 } },
          questions: [
            {
              id: 'w-speed-q1',
              type: 'truefalse',
              prompt: 'When a wave passes into a new medium, its frequency changes.',
              answer: false,
              explanation: 'Frequency is set by the source and stays constant. Speed and wavelength change together so that v = fλ still holds.',
              hint: 'What sets the frequency of a wave?',
            },
            {
              id: 'w-speed-q2',
              type: 'numeric',
              prompt: 'You hear thunder 3.0 s after seeing the lightning. The speed of sound is 343 m/s. How far away was the strike?',
              answer: 1029,
              unit: 'm',
              steps: ['Light arrives almost instantly, so t ≈ the sound’s travel time.', 'd = v × t = 343 × 3.0', 'd ≈ 1029 m (about 1 km)'],
              explanation: 'd = 343 × 3.0 ≈ 1029 m. Rule of thumb: 3 seconds per kilometre.',
              hint: 'Distance = speed × time. No echo, so do not halve it.',
            },
            {
              id: 'w-speed-q3',
              type: 'mcq',
              prompt: 'A sound wave passes from air into water, where it travels faster. Its wavelength…',
              options: ['Increases', 'Decreases', 'Stays the same', 'Becomes zero'],
              answer: 0,
              explanation: 'f is unchanged and v increases, so λ = v / f increases (about 4.3 times longer in water).',
              hint: 'λ = v / f, with f fixed.',
            },
            {
              id: 'w-speed-q4',
              type: 'fill',
              prompt: 'Ocean waves arrive every 2 s (f = 0.5 Hz) with crests 4 m apart.',
              sentence: 'Wave speed = ___ m/s',
              answer: 2,
              unit: 'm/s',
              explanation: 'v = fλ = 0.5 × 4 = 2 m/s.',
              hint: 'v = f × λ.',
            },
            {
              id: 'w-speed-q5',
              type: 'graph',
              prompt: 'The graph shows how far a pulse has travelled in two different ropes. In which rope is the wave fastest?',
              graph: {
                xLabel: 'time (s)',
                yLabel: 'distance travelled (m)',
                series: [
                  { label: 'Rope P', points: [[0, 0], [2, 8]] },
                  { label: 'Rope Q', points: [[0, 0], [2, 3]] },
                ],
              },
              options: ['Rope P — 4 m/s', 'Rope Q — 1.5 m/s', 'Same speed', 'Rope P — 8 m/s'],
              answer: 0,
              explanation: 'Speed = slope. Rope P: 8 m in 2 s = 4 m/s. Rope Q: 3 m in 2 s = 1.5 m/s.',
              hint: 'Speed = distance ÷ time = slope.',
              mistake: '8 m/s reads the distance without dividing by the 2 s.',
            },
          ],
          review: [
            'Wave speed is set by the medium.',
            'Crossing a boundary: f constant; v and λ change.',
            'v = d / t and v = fλ.',
          ],
        },
      ],
    },
  ],
};
