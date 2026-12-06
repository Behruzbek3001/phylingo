# PHY LINGO — Learn Physics. Think Like an Engineer. (v3)

**Live app: [phylingo.vercel.app](https://phylingo.vercel.app)** · Free and open source under the [MIT License](LICENSE) · Made in Uzbekistan

A physics learning platform built around five pillars:

| Pillar | What it is |
| --- | --- |
| **Learn** | 7 courses · 26 units · 63 lessons, from units and measurement to rockets and relativity, with an adaptive placement test and a personal learning path |
| **Understand** | The tutor: explanations, step-by-step solutions, hints, mistake checks, practice problems and study plans (AI when a tutor server is connected; a labelled study helper otherwise) |
| **Experiment** | A laboratory of 12 tested simulations with a full experiment workflow, plus 38 interactive models inside lessons |
| **Compete** | Daily and weekly challenges, timed battles against Piko, course final assessments, quests and a weekly league |
| **Create** | Six engineering projects that combine lessons, lab work and design calculations |

Piko, a small scientific robot, guides students through it. Everything is in **English and Uzbek**,
lessons included. Progress, achievements and certificates are stored on the device.

- What changed in v3 (and v2) and why: [`docs/AUDIT.md`](docs/AUDIT.md)
- Previous versions: [`backups/`](backups) (v1 source, v2 source and its single-file build)

## Run it

**Step-by-step guide for Windows, macOS and Linux, including every test: [`docs/RUN-AND-TEST.md`](docs/RUN-AND-TEST.md).**

Needs Node 20.19 or newer (developed and tested on Node 22).

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-check, production build into `dist/`, generate the offline file list |
| `npm run preview` | Serve `dist/` on http://localhost:4173 (where the offline mode can be tried) |
| `npm run build:single` | Build `PhyLingo.html`: one self-contained file that opens by double-click |
| `npm test` | 129 unit tests (physics, game rules, certificates, content, translations, PDF writer) |
| `npm run test:e2e` | 68 browser checks of the main journeys against the dev server |
| `npm run test:e2e:v3` | 25 browser checks of the v3 features against the dev server |
| `npm run test:tutor` | 16 checks of the Tutor page, with and without a tutor server (setup in the script's header) |
| `npm run dev:auth` / `npm run dev:tutor` / `npm run mock:model` | The extra servers the sign-in and tutor tests need (see the guide) |
| `npm run test:pwa` | 7 offline checks against `npm run preview` |
| `npm run test:auth` | 15 sign-in checks with stand-in provider scripts |
| `cd server && npm test` | 7 tests of the tutor server against a local mock of the model API |

To publish, upload `dist/` to any static host and make unknown paths fall back to `index.html`.
`PhyLingo.html` needs no host at all, but cannot be installed, work offline as a PWA, offer sign-in
or reach a tutor server (browsers do not allow those from a file on disk).

## What is inside

### Courses (7 courses · 26 units · 63 lessons · 315 lesson questions · 27 unit-challenge questions)

All 41 v2 lessons and their IDs are unchanged; v3 units are appended to the end of each course so
nothing a student unlocked becomes locked. *(v3)* marks new units.

| Course | Units |
| --- | --- |
| **Foundations of Physics** | The Physicist's Toolkit · Measuring the World · Numbers in Physics *(v3: scientific notation and significant figures, unit conversion and dimensional analysis)* |
| **Mechanics** | Describing Motion · Forces and Motion · Conservation Laws · Projectiles and Rotation *(v3)* |
| **Statics** | Forces in Balance · Stable Structures · Fluids and Materials |
| **Waves and Sound** | Wave Basics · Sound · Oscillations and Light · Mirrors, Lenses and Standing Waves *(v3)* |
| **Electricity** | Charge and Current · Circuits · Fields, Capacitors and Induction *(v3: electric fields, capacitors, Kirchhoff's laws, induction and transformers)* |
| **Advanced Physics** | Gravity and Orbits · Heat and Fields · Beyond Classical Physics · Thermal Physics · Space and Nuclear Physics · Engines, Quanta and Relativity *(v3)* |
| **Aerospace and Engineering** *(v3)* | Rocket Propulsion (thrust, the rocket equation) · Spaceflight (escape velocity and satellites, spacecraft systems) · Aerodynamics and Flight (fluids in motion, lift and drag, flight mechanics, stability and control) |

Each lesson: objectives, a real-life example and key terms (with Piko) → concept cards → formulas with
every symbol explained → an interactive model → a worked example *(v3 lessons)* → questions (9 types)
with hints and explanations → review. Each lesson has a level: Beginner, Intermediate, Advanced or
Challenge. Each unit ends with a review and a challenge (80 % to pass); each course ends with a
15-question final assessment (80 % to pass).

### Onboarding and placement

Name and avatar → goals (several) → self-assessment → daily goal in minutes, preferred difficulty and
interests → an adaptive placement test: six skill areas (concepts, maths, applying formulas, units,
graphs, problem solving), a core question in each, then a harder or an easier follow-up depending on
the answer. "I don't know" is always offered. The result is a level (Foundation → Advanced), a start
lesson, the lessons the student may skip (opened, **never marked complete**), lessons that repair weak
areas, and a learning map. It can be retaken from Settings or the account menu, or reset so lessons
unlock in order again.

### Tutor

Six modes: explain a concept · solve step by step (knowns, unknown, formula, substitution,
calculation, units, check) · hints only (three, each stronger, then the full solution on request) ·
check my mistake (names the error type: concept, formula, algebra, calculation, units, sign, graph,
vector) · practice problems at the student's level · what to study next.

With each question the tutor receives a short learning summary — level, current course and lesson,
weak topics, goals and up to three recent mistakes — which the student can see and switch off.
Never their name, e-mail or account. See [AI tutor](#ai-tutor) for setting up the server.

### Laboratory (12 simulations)

Projectile motion · free fall with air resistance · Newton's second law · friction · conservation of
energy · momentum and collisions · pendulum · wave interference · Ohm's law · refraction · circular
motion · orbital mechanics. Each can be used freely or as a guided experiment: hypothesis → recorded
trials → analysis questions built from the student's own table → conclusion → assessment.

### Compete, Create and rewards

- **Daily challenge**: five questions, the same all day, weaker topics first. **Weekly challenges**
  (including a mixed-topic challenge). XP is paid once per day or week; repeats are allowed but unpaid.
- **Physics battle**: five questions, 20 seconds each, against Piko — a computer opponent that answers
  correctly with a stated probability (55 / 70 / 85 %). XP for the first three battles a day.
- **Weekly league**: the other learners are generated on the device and labelled as samples.
- **Projects**: brief → background reading → lab work → three design tasks → assessment (80 %).
- **Long-term stages**: Foundation Student → Physics Explorer → Problem Solver → Young Engineer →
  Physics Researcher, computed from stored progress.
- **Certificates** (Achievements → Certificates): streak certificates at 10, 30, 50, 100, 180 and 365
  consecutive learning days; a certificate for each course (all lessons and unit challenges plus
  the final at 80 % or more); Problem Solver (100 problems), Simulation Explorer (10 experiments),
  Perfect Week, Young Engineer (3 projects). Preview, PDF, PNG, print and share. Each carries the
  student's name, the date, a serial and the statement that it is a platform achievement certificate,
  not an accredited qualification, and that it cannot be verified online.
- 29 achievements, daily quests, a monthly challenge, streak freezes, hearts, levels.

### Also included

Personalised practice (mistakes with what was answered, spaced review at 1/3/7/14/30 days ordered by
forgetting risk, topic mastery) · Formula Library (109 formulas, each with meaning, validity and a
worked example) · Problem Solver (18 problem families) · search (Ctrl/⌘+K) · progress analytics ·
sign in with Google or Apple · installable, works offline · light and dark themes.

## Architecture

```
src/
  physics/     pure physics functions, including engineering.ts (rockets, flight, optics, …)
  data/        curriculum (courses/), formulas, problems, placement, projects, achievements
  lab/         experiment definitions, analysis helpers, the shared workspace
  sims/        the 12 simulation components
  visuals/     38 interactive lesson models (v3.tsx holds the ten new ones)
  lesson/      lesson player, question views, grading, practice / challenge / battle builders
  state/       config.ts       every tunable number (XP, intervals, pass marks, certificate rules)
               engine.ts       pure game rules: state in → new state + notifications out
               certificates.ts certificate rules, learning-day runs, course requirements
               selectors.ts    analytics, recommendations, stages
               storage.ts      ProgressRepository + localStorage implementation
               store.ts        the observable store and the actions the UI calls
  services/    auth.ts · tutor.ts (talks to the tutor server) · studyHelper.ts (offline helper)
               certificate.ts (canvas renderer, PDF and PNG export)
  i18n/        lang.ts (translate, T tag) · uz/*.ts (interface) · content/ (lesson content packs)
  components/  shared UI, including Piko.tsx
  pages/       one file per route
server/        the tutor API: provider-independent core, Anthropic provider, Node server, serverless entry
tests/         physics · engine · content · i18n · i18n-content · certificate PDF
scripts/       e2e suites and helpers, PWA file list, icon generator, translation key scanner
```

Rules the code follows:

- Screens never compute physics or game rules; they call `src/physics` and `src/state`.
- `engine.ts` has no side effects, so the rules can move to a server later without rewriting them.
- All persistence goes through `ProgressRepository`.
- No API key is ever in the front end. The browser only knows the tutor server's address.
- Front-end runtime dependencies: `react`, `react-dom`, `react-router-dom`, `lucide-react`. The API
  function (and the standalone tutor server) also uses `@anthropic-ai/sdk`; the browser never loads it.

## Live league

The Compete page's **Live league** is a weekly leaderboard shared by real students. It runs on
Vercel: `api/index.js` (one function for all `/api/*` routes) with the logic in
`lib/leaderboard.mjs`, and an **Upstash for Redis** database added through the Vercel Marketplace
(Vercel → project → Storage → Upstash for Redis → connect; it sets `KV_REST_API_URL` and
`KV_REST_API_TOKEN`). The server also needs `VITE_GOOGLE_CLIENT_ID`.

- **Who appears:** students who signed in with Google. The server verifies the Google sign-in
  itself and gives the browser a signed session, so nobody can post scores in someone else's name.
  Guests can watch.
- **What is stored:** the display name chosen in PhyLingo, avatar symbol and colour, and weekly XP,
  under a one-way pseudonymous id. Not the e-mail address or Google name. Students can leave the
  league at any time, which deletes their entry.
- **Honest limits:** XP is reported by each student's app (progress lives in the browser), so the
  server cannot prove it was earned. It never lets a score go down and caps how fast it can rise.
- Without the database (or in `npm run dev`), the tab says the live league is unavailable; the
  **Practice league** tab keeps the generated sample learners, labelled as such.
- Tests: `tests/leaderboard.test.ts` (server rules) and `npm run test:live` (the page in a browser,
  with the real server code answering `/api` against an in-memory database).

## AI tutor

The tutor is a small backend in `server/`. The browser sends a mode, the question, the last few
messages and the learning summary; the server builds the prompt, calls the model and returns the
answer. The model key lives only in the server's environment.

**On Vercel (how phylingo.vercel.app runs it):** the tutor is a route of the same function as the
live league (`api/index.js` sends `/api/tutor` to `server/handler.mjs`). Project environment
variables: `ANTHROPIC_API_KEY` (mark it **Sensitive**), `TUTOR_ALLOWED_ORIGINS=https://phylingo.vercel.app`
and `VITE_TUTOR_ENDPOINT=/api/tutor`. Redeploy after changing any of them.

**Anywhere else:** run it as its own server.

1. In `server/`, run `npm install`, copy `.env.example` to `.env`, set `ANTHROPIC_API_KEY` and
   `TUTOR_ALLOWED_ORIGINS` in it, then `npm start`. All settings are listed in `server/.env.example`
   (model, effort, rate limits, daily cap, timeouts).
2. Give the app the server's address in `.env.local` (then restart `npm run dev`, or run `npm run build`):

   ```
   VITE_TUTOR_ENDPOINT=https://your-tutor-host/tutor
   ```

What the server does: validates and trims every request, refuses origins that are not allowed, limits
requests per client and per day, times out slow calls, never sends provider error details or the key
to the browser, and returns stable error codes the page explains (offline, timeout, busy, refused,
not configured). The default model is `claude-opus-5-5` with server-side refusal fallbacks; both are
configurable, and another provider can be added as one file in `server/providers/`.

Without `VITE_TUTOR_ENDPOINT`, or when the server is unreachable or has no key, the Tutor page says
so and answers with the **study helper**: it searches PhyLingo's lessons, formulas and Problem Solver
for the question's words and shows that material, labelled "Study helper · not AI".

**Tested**: request validation, prompts, error mapping, origin checks and rate limits, and the exact
request the official SDK sends, against a local mock of the Messages API; the page end to end against
the real server and that mock. **Not tested**: answers from the real model — no API key was
available while building v3.

## How to add a lesson

1. Add a `Lesson` object to a unit in `src/data/courses/` (shape: `Lesson` in `src/types.ts`). New
   lessons carry `objectives`, `realWorld`, `level` and a `worked` example inline. Add new lessons at
   the end of a unit and new units at the end of a course.
2. Link it to a simulation in `SIM_FOR_LESSON` (`src/state/selectors.ts`) and a formula category in
   `LESSON_CATEGORY`, and give each formula an entry in `FORMULA_EXTRAS` (`src/data/formulas.ts`).
3. Translate it: a `LessonPack` with the same structure in `src/i18n/content/uz/`, the title and
   tagline in `src/i18n/uz/`, formula notes in `src/i18n/content/uz/formulas.ts`.
4. Run `npm test`. The content tests fail on duplicate IDs, incomplete lessons, formulas without an
   example, or questions whose own answer does not grade as correct; the translation tests fail on
   anything missing, any changed number or marker, or English words left in a translation.

Never rename or reuse a lesson or question ID: stored progress points at them.

## Languages

- **Interface**: `t('English text')` looks the string up in `src/i18n/uz/*.ts` (English is the key).
- **Generated text** (problems, lab analysis): the `` T`…${x}…` `` tag turns the template into a key
  with `{0}`, `{1}` placeholders, so Uzbek word order can differ.
- **Course content**: a content pack mirrors lessons, questions, experiments, formula notes and
  projects by ID. Switching language swaps the text of the shared data objects in place (IDs,
  numbers, answers and formulas are never touched) and restores English exactly. The Uzbek pack and
  the Uzbek interface dictionary load on demand as a separate chunk.
- **Checks**: `tests/i18n.test.ts` (every `t()` string, data label, engine notification and
  placeholder) and `tests/i18n-content.test.ts` (every pack entry present, same numbers and markers,
  no English left, exact round trip). In development, any untranslated string the app looks up is
  collected in `globalThis.__i18nMissing`.
- **Never translated**: formulas, SI units and symbols, variable names.

To add a language: add it to `LANGUAGES` (`src/i18n/index.ts`), add an interface dictionary and a
content pack, register both in the loader in `src/i18n/content/apply.ts`, and add the pack to the
translation tests.

## Storage and migration

| Key | Contents |
| --- | --- |
| `phylingo:v1` | The guest profile (the key name is kept from v1; the object inside carries `version: 3`) |
| `phylingo:v1:acct:<provider>:<id>` | The profile of a signed-in account on this device |
| `phylingo:session` | Who is signed in |
| `phylingo:backup:v<from>:<key>` | The untouched data from before each upgrade |
| `phylingo:corrupt:<time>` | A saved profile that could not be read, kept for recovery |

`migrate()` in `src/state/engine.ts` reads every field defensively. v2 → v3 adds learning days
(`activeDays`, rebuilt from the activity log, excluding days covered only by a streak freeze),
certificates, course finals, weekly challenges, the daily challenge, projects, battles and the new
profile preferences. Nothing existing is changed. Export and import are in Settings → Your data.

## Offline and installation

`public/sw.js` precaches every built file listed in `dist/precache.json` and is stamped with a build
hash, so each deployment gets a fresh cache. After one online visit the whole app works offline,
except sign-in and the AI tutor (the study helper still works).

## Accounts (Google / Apple)

Configured with `VITE_GOOGLE_CLIENT_ID`, `VITE_APPLE_CLIENT_ID` and `VITE_APPLE_REDIRECT_URI` (see
`.env.example`). An account is a separate learning profile on this device, **not** cloud sync, and
the identity token is not verified because there is no server for accounts. Tested with stand-in
provider scripts only.

## Testing

| Suite | Result | Covers |
| --- | --- | --- |
| `npm test` | 129 / 129 | Physics models including the new engineering models; XP rules and anti-farming; streaks, freezes and learning days; v1 → v3 and v2 → v3 migration; certificates (freeze exclusion, no duplicates, course rules, perfect week); finals, challenges, battles and projects; placement; content integrity of 63 lessons, 109 formulas, 12 experiments, 6 projects; all translations; the PDF writer |
| `npm run test:e2e` | 68 / 68, 0 console errors | Onboarding with the adaptive placement test, lessons, unit review and challenge, practice, all 12 experiments, formula library, solver, search, Uzbek, themes, export / import, phone and tablet layouts, keyboard, migration of a real v1 profile |
| `npm run test:e2e:v3` | 25 / 25, 0 console errors | Certificates (preview, PDF, PNG, print, name, locked), daily and weekly challenges, battle, project rules, tutor study helper, course final lock, placement retake, Uzbek lesson, formula and certificate |
| `npm run test:tutor` | 16 / 16 | Study helper without a server; with the real tutor server and a stand-in model API: answers, hints 1–2, mistake category, learning-summary panel, outage with retry and fallback, Uzbek replies |
| `npm run test:pwa` | 7 / 7 | Precache, installability, offline start, offline deep links and lazy routes |
| `npm run test:auth` | 15 / 15 | Sign-in flows with stand-in provider scripts |
| `cd server && npm test` | 7 / 7 | Tutor server: validation, prompts, SDK request shape, error mapping, origins, rate limits |

The browser suites use Playwright, which is not a dependency of this project.

## Known limitations

- **The AI tutor needs a deployed tutor server and an API key** and has not been tried with real
  model answers. Without it the tutor is the non-AI study helper, and says so.
- **No accounts backend** beyond the live league: no cloud sync of progress, no matches against other students,
  no online certificate verification. Certificates are generated and stored on the device.
- **Sign-in is untested with real Google or Apple credentials.**
- **Curriculum gaps**: thermal expansion, kinetic theory in depth, atomic structure and spectra,
  particle physics, optical instruments in depth.
- **Simulations and lesson models are teaching models**, verified against textbook results, each with
  its assumptions listed.
- **Accessibility**: keyboard use and labels are tested; no screen-reader audit has been done.
- **Clearing the browser's site data deletes progress and certificates.** Export a backup first.

## License

PhyLingo is open source under the [MIT License](LICENSE). Contributions, translations and bug reports are welcome: open an issue or a pull request.
