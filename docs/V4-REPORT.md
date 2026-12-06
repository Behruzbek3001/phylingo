# PhyLingo v4 upgrade — report

Branch `upgrade-v4`. Nothing has been pushed or deployed; `main` (which deploys to production on
Vercel) is unchanged. Statuses use four labels: **Complete and tested**, **Implemented but not fully
tested**, **Partially implemented**, **Not implemented**.

## 1. Complete lessons in each course

| Course | Lessons |
|---|---|
| Foundations of Physics | 20 |
| Mechanics | 55 |
| Statics | 15 |
| Waves and Optics | 25 |
| Electricity and Magnetism | 30 |
| Advanced Physics | 30 |
| Aerospace and Space Physics | 25 |
| **Total** | **200** |

Every lesson has an explanation in concept cards, one key formula with a note, a visual, a worked
example, at least five questions with explanations and hints, objectives, a real-world link and review
points, in English and Uzbek. This is enforced by `tests/content.test.ts` and the translation tests
(same numbers, nothing left in English). **Complete and tested.**

## 2. Preserved lesson IDs and progress

- All 63 v3 lesson ids are unchanged, so completions, accuracy, mistakes, reviews, certificates and
  XP (all keyed by lesson id) carry over. No XP is paid twice.
- The saved state moves from version 3 to 4. `src/data/curriculumMigration.ts` adds every lesson that
  was open under the v3 order to `unlocked`, so no learner finds a lesson they could open last week
  locked behind new ones. It only adds, so it is safe to run again.
- The previous saved data is kept in `localStorage` as `phylingo:backup:<date>` before migrating;
  unreadable data is parked as `phylingo:corrupt:<date>` rather than discarded.
- The removed practice league's saved data is kept.
- Tested by unit tests and by the browser test (v1 data → v4, backup kept, resume point kept).
  **Complete and tested.**

## 3. The overlapping lesson card

The lesson details card on the course path was absolutely positioned (`position: absolute` under
the node), so it covered the next nodes and unit cards. It is now in the normal flow
(`position: relative; width: min(340px, 100%)`) and pushes the following nodes down. The zig-zag
offset moved from the whole row to the node only, so the details card is never pushed off-screen,
and node titles have a fixed 170 px width that wraps instead of spilling into neighbours.
**Complete and tested** (screenshots at desktop, tablet and phone widths; no sideways scrolling).

## 4. Formulas and subscripts

`src/components/MathText.tsx` turns the plain-text notation used in the content (`x_final`, `v_0`,
`F_net`, `x^2`, `^{…}`) into real subscripts and superscripts. Word subscripts (final, net, max) are
upright and single letters italic, as in printed physics. Formulas are set in STIX Two Text. Each
formula also has a spoken form for screen readers and narration ("F net equals m times a").
Explanations in the laboratory were reworded so they do not depend on notation in running text.
**Complete and tested.**

## 5. Onboarding

Led by Piko, one question per screen, with a back button and a progress bar: welcome → name, symbol
and colour → one learning goal → experience → daily time (5, 10, 15 or 20 minutes = 20 to 80 XP) →
optional four-minute placement check that never costs hearts → summary → the first lesson opens
directly. Nothing is saved until the last step. **Complete and tested** (browser test).

## 6. Text on the screens in the screenshots

Technical explanations were removed from learner-facing copy. Examples:

- Tutor: server and key messages ("The tutor server has no AI key set up…", "This copy of PhyLingo is
  not allowed to use the tutor server…") became "AI explanations are temporarily unavailable. Piko
  answers from PhyLingo's lessons and formulas." The page title says "Piko AI Tutor" or "Piko Study
  Helper" depending on what is actually available.
- Daily challenge: "Mixed from what you have learned, with your weaker topics first" became "Four
  questions from lessons you have finished", which is what it does.
- Monthly challenge: the XP badge reads from the real reward value instead of a fixed "+60 XP"; the
  paragraph about how it counts activities was removed.
- Live league: the generated "practice league" with invented rivals was removed; when the live
  service is not available the page says so plainly.

Setup instructions for keys live only in developer documentation (`docs/RUN-AND-TEST.md`,
`docs/BILLING.md`). **Complete and tested.**

## 7. Dashboard and course navigation

- Main lesson card: course, unit number, lesson title, short objective, estimated time, the real
  number of steps done ("6 of 13 steps done", counted from the lesson itself) and a Resume or
  Continue button.
- Course → unit → lessons. Each unit shows its title, description, lessons done, its laboratory
  experiments, and its review and challenge. Units now have Show/Hide lessons controls and only the
  current unit starts open, so a course is never one long column.
- Lesson states: Start, Continue, Completed, Mastered, Locked. A locked lesson names the lesson that
  unlocks it. Review is offered per unit (unit review and challenge), as scheduled reviews and as
  "Review my mistakes" in Practice, rather than as a separate state on each lesson node.
- Search (Ctrl+K) covers lesson titles, courses, units, concepts, formulas and experiments;
  "velocity" returns "Velocity and Direction", "Velocity–Time Graphs", "Speed and Velocity" and others,
  each with its course and unit.

**Complete and tested.**

## 8. Problem Solver and Piko Tutor

**Ask Piko** (`src/components/AskPiko.tsx`) is a side panel in every lesson, laboratory experiment
and Solver problem, offering: Explain this simply, Give me a hint (three levels), Show another
example, Help me understand my mistake, Show the full solution.

- With a tutor server configured, Piko's AI answers using only the question or experiment on screen.
  No learner data is sent, and the panel says so. If the AI fails, or none is configured, the help
  comes from the lesson's own concepts, formulas, worked example and explanations, and the panel says
  that instead. No AI answer is ever invented.
- Hints fit the question: a formula for calculations; the matching concept and key point for
  questions about ideas.
- The full solution is available on request. Before an answer is checked, Piko asks first; if the
  learner goes ahead, that question does not count towards the score, costs no heart, records no
  mistake, and comes back once at the end of the lesson to try unaided. In the laboratory the worked
  analysis opens after the guided run is finished.

**Problem Solver** (one solver; no duplicate added):

- Guided mode: unknown → knowns → formula → rearrange → **substitute** (new) → calculate → unit →
  check. Finished steps can be opened again without losing the current step or what was typed.
- Specific feedback for wrong numbers, worked out from each problem's own wrong rearrangements:
  "0.4 is what a = m / F gives. Rearrange for a instead: a = F / m". Also a forgotten ½, a missing
  square or square root, and a sign slip.
- Answers may be typed with their unit ("4 m/s²"). A right number with a wrong unit gets "The number
  is correct. Acceleration is measured in m/s²." Independent mode states exactly what is checked:
  the number within 2 % and the unit, separately.
- "Need the theory?" opens the lesson's formulas, concepts and worked example in a side panel without
  leaving the problem.
- A small formula evaluator (no `eval`) is tested against every template: each template's own formula
  reproduces its stated answer over 25 random variants.

The existing Tutor page is kept. **Complete and tested** with the built-in material. The AI path is
**tested against a local stand-in for the model API**: what is sent (the question only, no learner
data), the labelling of AI answers, and the fallback when the AI fails. It has **not been tested with
a real model**, because no model key is configured here.

## 9. Narration and sound effects

Narration uses the browser's built-in speech synthesis (Listen, Pause, Stop), reads formulas in
words, and has on/off, volume and speed settings. Sound effects (correct, wrong, lesson complete, XP,
level up, battle start, win and lose, measurement, tap) are synthesised with the Web Audio API; there
are no recorded or copyrighted sound files. Both follow the sound and narration settings. **Implemented and tested in code**; voice quality depends on the voices
installed on the learner's device.

## 10. Weekly, monthly and yearly leaderboards

- Periods use one server-side time zone, Asia/Tashkent (UTC+5): week Monday 00:00 to Monday 00:00,
  month from the 1st, year from 1 January.
- Period XP is the sum of XP events the server accepted during that period. Each event has an id, so
  a retry never counts twice, and lifetime XP never leaks into a period. The server accepts only known
  reward types, caps each event and limits how fast XP can arrive.
- Ties go to the learner who reached the total first, then to a stable id.
- Only learners signed in with Google appear. The server stores a pseudonymous id, the chosen display
  name and avatar, and XP events, never the e-mail address.
- The server needs `KV_REST_API_URL`/`KV_REST_API_TOKEN` (or Upstash) and `VITE_GOOGLE_CLIENT_ID`.
  Without them the page says the live league is unavailable instead of showing invented players.

**Implemented and tested** with unit tests and a fake Redis (`scripts/e2e-live.cjs`). It has not
been run against the production database.

## 11. Top-three certificates

When a period ends, `finalizeEnded` (run lazily and by a daily Vercel cron) archives the standings
and issues a certificate to each of the top three learners with XP in that period. Each certificate
has a number such as `PLB-W20261116-1-3F9A0C21`, derived from the period, rank and learner, and
anyone can check it at `/api/certificate?id=…`. The learner sees it in the app and can download it as
PDF or PNG, drawn in the browser. Certificates describe a PhyLingo leaderboard place only; they are
not presented as accredited qualifications. **Implemented and tested** (unit tests, fake Redis).

## 12. Physics Battle

A battle against Piko as a computer opponent, clearly labelled as such. You choose topic, difficulty,
length, and timed or untimed. Points include a speed bonus. Piko's answers are fixed when the battle
starts, so they never depend on what the learner picks. After the battle there is an answer review and
a history. **Complete and tested.**

## 13. Free, Plus and Pro

Limits live in `lib/plans.json`: AI requests per day (Free 3, Plus 20, Pro 100, counted only for
answers the AI actually gave), plus which features each plan includes. Entitlements are checked on
the server, and a signed, idempotent billing webhook is ready (`docs/BILLING.md`).

**Billing is not configured.** No payment provider is connected, nobody can be charged, every learner
is on Free, and the Plans page says pricing is being prepared. While billing is inactive, nothing
learners can use today is locked. Plans never affect XP or leaderboards. **Implemented; payments not
connected.**

## 14. The 30 laboratory experiments

Every experiment has a guided flow: objective and "Where is this used?" → prediction → experiment
(at least three different values of the independent variable) → analysis built from the learner's own
data → comparison of prediction and result → assessment → completion. It also has free exploration,
related lessons both ways, Ask Piko and Uzbek text. Every number shown comes from the inputs and the
model. Instrument resolution is modelled where it matters (balance 0.01 g, thermometer 0.1 °C,
manometer 1 mm, calipers 0.1 mm, sensors 0.1 kPa and 0.1 pF).

"Visual assets" are drawn apparatus (SVG in the source code). No photographs are used.

| # | Experiment | Existing or new | Visual assets | Controls and calculations tested | Status |
|---|---|---|---|---|---|
| 1 | Speed, Distance and Time | New | Track, toy car, two light gates, timer | Gate distance, motor setting; d / t from timer | Complete and tested |
| 2 | Constant Acceleration | New | Cart on track, live v–t graph | u, a, run time; v = u + at, s = ut + ½at² | Complete and tested |
| 3 | Free Fall | Existing, improved | Two objects falling side by side, timer | Height, air on/off; t = √(2h/g) | Complete and tested |
| 4 | Projectile Motion | Existing, improved | Launch and trajectory | Angle, speed, height; range, flight time | Complete and tested |
| 5 | Newton's Second Law | Existing, improved | Cart and track | Force, mass, friction; a = F/m | Complete and tested |
| 6 | Friction | Existing, improved | Block on surface | Push, mass, surface; static and kinetic friction | Complete and tested |
| 7 | Conservation of Energy on a Ramp | Existing, improved | Ramp, block, energy bars | Height, friction; ½mv² = mgh − losses | Complete and tested |
| 8 | Momentum and Collisions | Existing, improved | Two carts | Masses, speeds, restitution; momentum and KE | Complete and tested |
| 9 | Hooke's Law | New | Clamp stand, spring, slotted masses, ruler | Mass, spring; F = kx, elastic limit | Complete and tested |
| 10 | Mechanical Power | New | Electric winch, crate, height marker | Mass, height, time; W = mgh, P = W/t | Complete and tested |
| 11 | Moments and Levers | New | Beam on pivot, hanging weights | Weights, distances; balance when moments are equal | Complete and tested |
| 12 | Centre of Mass and Stability | New | Block on tilting platform, weight line | Base width, CoM height, tilt; tan θ = (b/2)/h | Complete and tested |
| 13 | Circular Motion | Existing, improved | Object on a circle with velocity and acceleration vectors | Radius, speed, mass; v²/r | Complete and tested |
| 14 | Pendulum | Existing, improved | Swinging pendulum | Length, angle, g; T = 2π√(L/g) | Complete and tested |
| 15 | Mass–Spring Oscillation | New | Clamp stand, spring, masses, marker, stopwatch | Mass, spring, amplitude; 10 oscillations, k from T | Complete and tested |
| 16 | Wave Properties (ripple tank) | New | Ripple tank, vibrating bar, strobe, ruler | Frequency, depth; λ over whole waves, v = fλ | Complete and tested |
| 17 | Wave Interference | Existing, improved | Two wave trains | Amplitudes, phase | Complete and tested |
| 18 | Ohm's Law | Existing, improved | Circuit with ammeter and voltmeter, I–V graph | Voltage, resistor or lamp | Complete and tested |
| 19 | Series and Parallel Circuits | New | Battery, ammeter, voltmeter, resistors | Arrangement, number of resistors; R and I | Complete and tested |
| 20 | Electric Charges and Forces | New | Charged spheres, force sensor, bench ruler | Charges, sign, distance; Coulomb's law, F × r² | Complete and tested |
| 21 | Magnetic Force on a Wire | New | Current balance: magnet on digital balance, wire, supply | Current, length, direction; F = Δm g, B = F/(IL) | Complete and tested |
| 22 | Reflection from a Plane Mirror | New | Ray box, mirror, protractor, rough paper | Angle of incidence, surface; r = i | Complete and tested |
| 23 | Refraction of Light | Existing, improved | Ray through boundary, TIR | Media, angle; Snell's law, critical angle | Complete and tested |
| 24 | Orbital Mechanics | Existing, improved | Satellite orbiting a central body | Launch speed; bound and escape orbits | Complete and tested |
| 25 | Liquid Pressure and Depth | New | Tank, funnel probe, U-tube manometer | Depth, liquid, probe direction; p = ρgh | Complete and tested |
| 26 | Young's Double Slit | New | Laser, slits, screen, magnified fringes, scale | Laser, d, D; w = λD/d, λ from 10 fringes | Complete and tested |
| 27 | Specific Heat Capacity | New | Boiling bath, calorimeter, thermometer, balance | Metal, masses, insulation; method of mixtures with stated heat loss | Complete and tested |
| 28 | Gas Laws | New | Sealed syringe, pressure gauge, water bath | Volume (constant T), temperature (constant V); pV and p/T graphs | Complete and tested |
| 29 | Electromagnetic Induction | New | Bar magnet, coil, centre-zero meter, logger trace | Speed, turns, leading pole; peak emf ∝ Nv, sign | Complete and tested |
| 30 | Parallel-Plate Capacitor | New | Plates, dielectric, capacitance meter | Separation, dielectric; C = ε₀εrA/d | Complete and tested |

The catalogue shows a preview, name, topic, level, time, objective and status (Not started, In
progress or Completed), with filters for topic, level and status, search, a suggested experiment based
on the learner's weak topics, and the empty state "No experiments match these filters. [Clear
filters]". Opening an experiment does not complete it; only a finished guided run does.

## 15. Tests run

All run on this branch, against the dev server (or the production build for the offline test).

| Test | What it covers | Result |
|---|---|---|
| Type check (`npm run typecheck`) | Whole code base | No errors |
| Unit tests (`npm test`) | Physics, game rules, content of all 200 lessons and 30 experiments, translations (same numbers, nothing left in English), analysis built from sample data, lesson–lab links, migration, leaderboard periods, certificates, the formula evaluator and every Solver template | **165 passed** (10 files) |
| Production build (`npm run build`) | Build and service-worker manifest | Succeeds |
| Single-file build (`npm run build:single`) | `PhyLingo.html` | Succeeds (3,027 KB) |
| Main browser test (`npm run test:e2e`) | Onboarding with placement, lessons, hearts, replay XP, resume, unit review and challenge, practice, **a full guided run of all 30 experiments**, formulas, Solver (guided and independent), search, Uzbek, themes, export/reset/import, phone and tablet layouts (no sideways scrolling), keyboard use, migration of v1 data, corrupt-data recovery | **88/88 checks passed, 0 console or page errors** |
| v3 browser test (`npm run test:e2e:v3`) | Certificates (PDF, PNG, print), daily and weekly challenges, Piko battle, projects, tutor helper, course finals, placement retake, Uzbek | **25/25 checks passed** |
| New-experiments test (`scripts/e2e-lab-v4.cjs`) | The 18 new experiments, guided from prediction to results | **18/18 completed** |
| Live leaderboards (`npm run test:live`) | Weekly, monthly and yearly boards with the real server code against an in-memory database, no double counting, leaving and rejoining, certificates for last week's winners and checking them | **All 19 checks passed** |
| Offline (`npm run test:pwa`) | Precache, installable manifest, starting and deep links with no network, lazy chunks, local data | **All 7 checks passed** |
| Sign-in (`npm run test:auth`) | Google and Apple with stand-in providers, guest progress kept, separate profiles | **All 15 checks passed** |
| Tutor server (`cd server && npm test`) | Request checks, prompts, the exact request to the model API, errors, allowed sites, rate limits | **7/7 passed** |
| Tutor page and Ask Piko (`npm run test:tutor`) | Study helper without a server; with the real tutor server and a stand-in model: answers, hints, diagnosis, context panel, network error, Uzbek; Ask Piko sends only the question, labels AI answers and falls back to the lesson when the AI fails | **19/19 passed** |

Fixed while testing: the lesson step's slide-in made the page briefly 7–10 px wider than phones and
tablets; the onboarding welcome screen had no heading for screen readers; units opened from search
started collapsed; switching course left the new course's units collapsed.

## 16. Unfinished work, assumptions and configuration

- **Photographs in the laboratory: not implemented.** All apparatus is drawn. Adding photographs
  needs a licence entry for each one in `ASSETS.md`.
- **AI tutor and Ask Piko with a real model:** tested only against a local stand-in model. A real
  deployment needs the tutor server (`server/`) with a model key set as a Sensitive environment
  variable, and `VITE_TUTOR_ENDPOINT`. Answer quality from a real model has not been checked.
- **Payments: not configured.** Needs a provider adapter and `BILLING_*` variables
  (`docs/BILLING.md`). Until then nothing is sold or locked.
- **Live leaderboards and certificates in production** need the KV/Upstash and Google sign-in
  variables. Tested only against a fake Redis here.
- **Bundle size:** the English course content (200 lessons, 30 experiments) is one 1.07 MB chunk
  (331 kB compressed) loaded at start; the Uzbek content loads only when chosen. The service worker
  caches it after the first visit. Splitting it by course would need the curriculum index to load
  lazily; not done.
- **Model assumptions** are stated in each experiment: for example wave speed depends only on depth
  in the ripple tank, the method-of-mixtures losses (3 % with a lid, 20 % open), ideal gas, point
  charges, a uniform 0.10 T field, typical permittivities.
- **Interactive activity types:** multiple choice, true/false, numeric with unit and tolerance,
  fill-in, matching, ordering, graph reading, formula choice, finding an error, predictions and
  simulation controls are implemented. Drag-and-drop labelling and drawing your own graph are not.
- Nothing has been merged or deployed. Pushing the `upgrade-v4` branch was blocked by this session's permissions, so the commits are local until it is pushed.
