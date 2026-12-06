# PhyLingo v8 — report

Branch `v8` (from v7, 831c873), fast-forwarded onto `main` and deployed to https://phylingo.vercel.app on 25 November 2026. After the deploy, `e2e-guide-v8`, `e2e-openings` and `e2e-v7-journey` were run against the live site, and all passed.

## Done in v8

### Visual fixes
- **Piko's orbit ring** now passes behind Piko, in the app and on the certificate mascot.
- **Certificate cards:** the text no longer runs together ("Course mastery / Every lesson and unit challenge…").
- **Certificate image:**
  - The certificate ID and the "leaderboard achievement on PhyLingo…" small print are removed.
  - The right-hand footer column is now your signature (cleaned up from your image: transparent background, steadier strokes) above **Founder: Nabijonov Behruzbek**.
- **Leaderboard certificate page:** the ID reads **"Certificate ID: …"**.

### Lessons
- **Going back:** students can step back through the stages of a lesson ("Looking back") and see their own earlier answers. Nothing is graded twice, and **Next** returns them to where they were.
- **Piko's tour of each opening picture:**
  - Piko walks between 2–3 details of the picture, pointing at each one, and says a line about each.
  - The tour follows Piko's voice, or advances by itself every few seconds.
  - Dots and arrows let the student move between details.
  - With reduced motion, Piko stays still.

### Hearts and limits
- **One heart back every 4 hours.**
- **No one-lesson-a-day limit:** students can keep learning until their hearts run out. A wrong answer still costs a heart.
- **Streak:** still needs at least one finished lesson a day. Home now marks it as met ("1 of 1 lesson") and says "Next lesson: open now while you have hearts".

### Plans and payment
- **One comparison table at the top** of the Plans page:
  - It gives real figures: 5 hearts and 1 back every 4 hours, or Unlimited; AI tutor 3 / 20 / 100 a day; 2 / 3 / 5 streak freezes.
  - It shows ✓ / ✗ for every feature.
- **Paid-plan perks:** Plus and Pro get unlimited hearts and more streak freezes.
- **Stripe Checkout** (test mode):
  - Students pay on Stripe's own card page (Visa, Mastercard, UnionPay, Discover), which asks for the card number, expiry date and CVC.
  - PhyLingo never sees card data.
  - The webhook is signature-checked.
  - Setup is in `docs/BILLING.md`. It needs `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_PLUS` and `STRIPE_PRICE_PRO` in Vercel.

### Accounts and social
- **Email or username + password** sign-up and sign-in, alongside Google and Apple:
  - Passwords are hashed with scrypt.
  - Sign-in is blocked after 8 failed attempts in 15 minutes.
- **Avatar upload** from the computer for everyone, signed in or not.
- **Profile:**
  - "Joined {date}" and a "Change avatar" link.
  - **Followers / Following** counts with lists, and Follow back / Unfollow.
  - A **Follow** button on the Friends page.

### Other features
- **Streak freeze for XP:**
  - A freeze costs 200 XP of spendable XP. Spending it never lowers your level or leaderboard XP.
  - The number of freezes you can hold depends on the plan: Free 2, Plus 3, Pro 5.
- **Guidebook** for every unit, reached from a button on each unit of the learning path:
  - It gives key ideas, key words, formulas and "Remember" for every lesson, locked ones included.
  - It can be printed or saved as PDF.
- **Formula library downloads as a real PDF:** all 246 formulas, or only the current search or filter, on A4 pages in English or Uzbek. It works offline.

### Ideas taken from Duolingo
I took ideas from Duolingo rather than copying its screens:
- unlimited hearts as a paid perk;
- a streak-freeze "shop" paid with XP;
- followers and following;
- the unit guidebook;
- labelled practical questions;
- stepping back through a lesson.

## Content expansion: every course at its target; older lessons still to extend

| Target | Now | Status |
| --- | --- | --- |
| Foundations 30 lessons | **30** | **Done.** 10 new lessons: Proportional Relationships; Models in Physics; Laws, Theories and Evidence; Density; Estimation and Orders of Magnitude; Percentages and Percentage Difference; Trigonometry for Physics; Change in Velocity; Lines of Best Fit; Area Under a Graph. Each has 25 questions (2 practical), a core lab, an opening question and a full Uzbek version. |
| Statics 50 lessons | **50** | **Done.** 35 new lessons: free-body diagrams at rest, the triangle of forces, a load on two strings, resting on a slope, limiting friction, pulley systems, equilibrium in motion; the perpendicular distance, forces at a pivot, gears, the wheel and axle, cranes, balances and steelyards; lever classes, levers in the body, finding and calculating the centre of mass, types of equilibrium, toppling and stable design, tipping or sliding; beams on two supports, ladders, a hinged rod and cable, cantilevers, bridges and moving loads, trusses, arches; and a new unit, Materials and Elasticity (stress, strain, Young modulus, the stress–strain graph, elastic and plastic deformation, elastic energy, springs in series and parallel, choosing materials) with its own unit challenge. Each has 25 questions (2 practical), a core lab, an opening question and a full Uzbek version. |
| Waves 50 lessons | **50** | **Done.** 25 new lessons. Oscillations: energy in SHM, damping, resonance, SHM graphs, maximum speed and acceleration. Wave Basics: transverse and longitudinal waves, the two kinds of wave graph, water waves and the ripple tank, seismic waves, intensity and the inverse-square law, wavefronts and rays. Superposition and Sound: ultrasound and sonar, the Doppler effect, beats, decibels, sound in pipes, vibrating strings, the speed of sound. Light and Optics: dispersion, colour and filters, the eye, optical fibres, polarisation, diffraction gratings, telescopes. Each has 26 questions (2 practical), a core lab, an opening question and a full Uzbek version. |
| Electricity 50 lessons | **50** | **Done.** 20 new lessons. Electric Charge: uses of static, dangers of static, the gold-leaf electroscope. Current, Voltage and Resistance: drift velocity, internal resistance, thermistors and LDRs, diodes and LEDs. Fields, Potential and Capacitors: uniform electric fields, charging and discharging capacitors, capacitors in series and parallel, dielectrics. Circuits: combining cells, mains electricity at home, AC and rms values, power transmission. Magnetism and Induction: solenoids and electromagnets, electric motors, Lenz’s law and eddy currents, charged particles in magnetic fields, magnetic flux and flux linkage. Each has 26 questions (2 practical), a core lab, an opening question and a full Uzbek version. |
| Advanced 50 lessons | **50** | **Done.** 20 new lessons. Temperature and Heat: thermal expansion, insulation and U-values, the method of mixtures. Gases and Thermodynamics: Boyle’s law, kinetic theory and molecular speeds, heat pumps and refrigerators. Fluids: viscosity and terminal velocity, hydraulics and Pascal’s principle, atmospheric pressure. Atoms and Quanta: X-rays, lasers, the hydrogen atom. Nuclear Physics: alpha, beta and gamma; decay equations; radiation safety; nuclear power; radioactive dating. Relativity and Modern Models: relativistic energy, quarks and leptons, antimatter. Each has 26 questions (2 practical), a core lab, an opening question and a full Uzbek version. |
| Aerospace 50 lessons | **50** | **Done.** 25 new lessons. Flight: the standard atmosphere, aerofoils, stalling and load factor, take-off performance, landing, gliding, the Mach number. Rocket Propulsion: rocket engines, propellants and specific impulse, thrust curves and total impulse, model rocket flight, electric propulsion. Orbits: Kepler’s laws, weighing planets, geostationary orbit, low Earth orbit, gravity assists. Space Missions: the space environment, life support, spacesuits, artificial gravity, landing on Mars, space telescopes, solar sails, space debris. Each has 26 questions (2 practical), a core lab, an opening question and a full Uzbek version. |
| Mechanics stays 55 | 55 | — |
| ≥ 25 questions per lesson, ≥ 1 practical | 142 of 335 lessons | The 10 new lessons, plus 7 older Foundations lessons extended to 25 questions (Introduction to Physics; Observations, Questions and Predictions; Scientific Hypotheses; Physical Quantities; SI Units; Derived Units; Measuring Instruments). |
| ≥ 15 minutes per lesson | the same 117 lessons (about 25 min each) | follows from 25 questions |
| A lab section in every lesson | 320 of 335 | Every new lesson has one. 15 older lessons still have no core lab (atoms and quanta, relativity, lift and wind tunnel, re-entry, spacecraft design). See `docs/LAB-COVERAGE.md`. |

**Where the new Foundations lessons sit** (each at the end of its unit, so nobody's progress moves):
- Unit 1, The Physicist's Toolkit: Models in Physics; Laws, Theories and Evidence.
- Unit 2, Measuring the World: Density.
- Unit 3, Numbers in Physics: Estimation and Orders of Magnitude; Percentages and Percentage Difference.
- Unit 4, Vectors: Trigonometry for Physics; Change in Velocity.
- Unit 5, Graphs and Equations: Proportional Relationships; Lines of Best Fit; Area Under a Graph.

**How the remaining batches will plug in**
- **New questions:** each lesson gets a bilingual bank (`src/data/courses/v8/`), with English and Uzbek written side by side.
- **New lessons:** each comes with its Uzbek pack, opening prediction and core lab.
- **Tests:**
  - `tests/contentV8.test.ts` checks every banked or new lesson: at least 25 questions, a practical one, at least 15 minutes, a lab, an opening and a complete Uzbek version.
  - The Uzbek content test checks that nothing is left in English.
  - A numeric question's worked steps must end on its stored answer. This check caught one wrong answer key while I wrote batch 2, and it was fixed.

**Scale still to write**
- About 3,700 more questions to bring the 193 older lessons still below 25 up to 25, All seven courses have reached their lesson targets (335 lessons).
- That is many more sessions at this quality (hand-written, both languages, every answer checked).

## Tests
- **Unit tests:** `vitest`, 314 tests, all passing; the type check passes.
- **New unit suites:** Stripe signature and event mapping; password accounts; follows; plan perks; the freeze shop; the PDF writer; content banks.
- **Browser runs passed** (Playwright, Chromium, phone and desktop, EN and UZ):
  - `e2e-openings` (Piko tour, Back);
  - `e2e-guide-v8` (Guidebook and PDF);
  - `e2e.cjs` (88/88: the full student journey, now through 25-question lessons), `e2e-lesson-v5`, `e2e-v7-journey`, `e2e-v3` (25/25), `e2e-layout`;
  - all 7 extended Foundations lessons played through in the browser with every answer accepted and no hearts lost.
  - all 9 lessons from the second Foundations batch played start to finish in English and Uzbek (390 px phone): 25 questions each, every answer accepted, the practical badge shown, no page errors.
  - all 35 new Statics lessons played start to finish in English and Uzbek (390 px phone) the same way; the main journey test (88/88), the openings test and the guide test pass.
  - all 25 new Waves lessons played start to finish in English and Uzbek (390 px phone) the same way; the main journey test (88/88), the openings test and the guide test pass, and the production build succeeds.
  - all 20 new Electricity lessons played start to finish in English and Uzbek (390 px phone) the same way; the main journey test (88/88), the openings test and the guide test pass, and the production build succeeds.
  - all 20 new Advanced lessons played start to finish in English and Uzbek (390 px phone) the same way; the main journey test (88/88), the openings test and the guide test pass, and the production build succeeds.
  - all 25 new Aerospace lessons played start to finish in English and Uzbek (390 px phone) the same way; the main journey test (88/88), the openings test and the guide test pass, and the production build succeeds.
  - “Next time” lines checked course by course: where a new lesson ends a unit, its closing line now names the lesson that actually comes next (13 lines corrected in Waves, Electricity, Advanced and Aerospace, in both languages).
  - `e2e-social` (no daily limit, hearts at zero, follows), `e2e-accounts-v8`, `e2e-labs-v7`, `e2e-support`.
- **Regression found and fixed:** after a finished lesson, Home showed the streak requirement as "0 of 1".
- **Test-helper fix:** the shared e2e answer helper now tells apart questions that share a prompt ("Complete the sentence."), and ignores spacing in match items.

## Needs you
- **Stripe:** add the live keys and price IDs in Vercel, and point the webhook at `/api/stripe/webhook`.
- **Opening pictures:** these are still one picture per unit, so a new lesson inherits its unit's picture (the Proportional Relationships opening shows the caliper photo).
- **Deploy:** approve pushing `v8` and deploying.
