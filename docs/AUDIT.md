# PhyLingo v1 → v2: product audit

This is the audit that the v2 work was based on. Each v1 feature was opened, used and read in the
source, then classified. "What changed" says what was actually done about it in v2.

Status key

| Status | Meaning |
| --- | --- |
| **Kept** | Worked well in v1; preserved as it was. |
| **Improved** | Worked, but was shallow or missing something students need. |
| **Fixed** | Had a defect in v1. |
| **New** | Did not exist in v1. |
| **Partial** | Exists in v2 but does not cover everything the brief asked for. |
| **Not done** | Asked for, deliberately not built (with the reason). |

## 1. What v1 was

A Vite + React + TypeScript single-page app with no backend: 6 courses, 15 units, 32 lessons,
7 question types, 6 simulations, XP / streak / hearts / achievements / a sample leaderboard, a
progress page, profile and settings, light and dark themes, and everything saved in `localStorage`
under the key `phylingo:v1`.

Its main weaknesses, in order of how much they hurt learning:

1. **Simulations were toys.** You could move sliders and watch, but nothing asked you to predict,
   measure, compare or conclude, and opening a simulation was all it took to "explore" it.
2. **Practice was not really personal.** It favoured weak topics, but it did not remember *what*
   you got wrong or *when* you should see it again.
3. **No structure above the lesson.** Units had no review and no test, so finishing a unit meant
   nothing.
4. **XP could be farmed.** Repeating an easy lesson paid the same every time.
5. **One language, one device, no account, not installable.**
6. **Thin reference tools.** A flat formula sheet, no search, no problem solver.

## 2. Feature-by-feature

### Shell and navigation

| Feature | v1 | Status | What changed |
| --- | --- | --- | --- |
| Routes | `/`, `/simulations`, `/practice`, `/leaderboard`, `/progress`, `/profile`, `/settings`, `/lesson/:id` | **Kept** + redirects | New: `/lab`, `/lab/:id`, `/solver`, `/formulas`, `/formulas/:slug`, `/compete`, `/account`, `/unit/:id/:kind`. Old `/simulations…` and `/leaderboard` redirect, so old links and bookmarks still work. |
| Main navigation | Learn, Simulations, Practice, Leaderboard, Progress, Profile | **Improved** | Learn · Laboratory · Practice · Compete · Progress. Profile, Settings and Account moved into the avatar menu. Five-item bottom bar on phones. |
| Global search | none | **New** | Ctrl/⌘+K. Searches real content: courses, units, lessons, formulas, experiments, problems, pages. Arrow keys + Enter, empty state. |
| Notifications | none | **New** | In-app bell built from real state (streak at risk, reviews due, quests still open, out of hearts, mistakes waiting). No browser push notifications: permission is never requested, so none are claimed. |
| Error handling | a render error blanked the page | **Fixed** | Error boundary with a recovery screen. If the browser refuses to save (storage full or blocked) the student is told, instead of losing work quietly. |
| Page loading | one bundle | **Improved** | Lesson player, laboratory workspace, solver and formula pages are loaded on demand. |

### Learning

| Feature | v1 | Status | What changed |
| --- | --- | --- | --- |
| 32 lessons, 15 units, 6 courses | complete | **Kept** | Every lesson and every lesson ID is unchanged. |
| Curriculum breadth | no pressure, springs, optics, interference, gases, heat transfer, orbits, nuclear | **Improved** | 9 new lessons in 4 new units, appended to the *end* of three courses so nothing a v1 student had unlocked becomes locked. 41 lessons, 19 units. |
| Lesson structure | concepts → formulas → visual → questions → review | **Improved** | Every lesson now opens with learning objectives, a real-life example and an estimated duration. |
| Question types | 7 | **Improved** | + step ordering and error spotting (9 types). Questions carry a difficulty and, where it can be known, the kind of error a wrong answer indicates. |
| Number parsing | `1029` was read as 10²⁹ | **Fixed** | Scientific notation now needs an explicit `e`, `×10^` or superscript. Regression-tested. |
| Unit review / unit challenge | none | **New** | Each unit ends with a mixed review, then a challenge that needs 80 % to pass. |
| Learning path | 5 lesson states | **Improved** | Same five states, plus review and challenge nodes and a link to the related experiment. |
| Dashboard | greeting, stats, path | **Improved** | Continue card (course, unit, lesson, progress, time), daily quests, recommendations with the reason for each, recent activity, achievements close to unlocking. |
| In-lesson visuals | 20 | **Improved** | 28 (pressure, spring, refraction, superposition, gas law, heat transfer, Kepler, decay). |
| Onboarding | name + goal | **Improved** | Language, starting level, optional 8-question placement check that *recommends* a start and locks nothing. |

### Laboratory

| Feature | v1 | Status | What changed |
| --- | --- | --- | --- |
| 6 simulations | sliders + a readout | **Improved** | All six kept and deepened (see README → Physics models). |
| More simulations | — | **New** | Conservation of Energy, Momentum and Collisions, Circular Motion, Refraction of Light, Wave Interference, Orbital Mechanics. 12 in total. |
| Catalog | a grid | **Improved** | Search, category / difficulty / status filters, featured experiment, recently opened, completed. |
| Workspace | per-simulation layout | **Improved** | One shared workspace: visualization, controls (play, pause, reset, step, speed), live measurements, live graphs, formulas with their assumptions, instructions. |
| Experiment workflow | none | **New** | Introduction → hypothesis → experiment → analysis → conclusion → assessment → results. Trials are recorded from the simulation's own numbers; analysis questions are generated from *your* table. |
| Completion rule | opening = explored | **Fixed** | An experiment completes only after recording the required trials with at least three different values of the independent variable and finishing the assessment. |
| Physics correctness | untested | **Improved** | Physics lives in pure functions under `src/physics`, with 34 unit tests including boundary cases. |

### Practice and tools

| Feature | v1 | Status | What changed |
| --- | --- | --- | --- |
| Smart practice | weighted by weak topic | **Improved** | Quick, Mistakes, Calculations, By-lesson and Spaced-review modes. |
| Mistake tracking | count per question | **Improved** | Stores what you answered, the right answer, when, and an error class *only* when the question type gives evidence for one (otherwise "unclassified"). |
| Spaced repetition | none | **New** | 1 → 3 → 7 → 14 → 30 days; a miss restarts the ladder. Due dates are shown to the student. |
| Topic mastery | best accuracy | **Improved** | Combines accuracy, recent answers and completion, discounted when reviews are overdue and when there are few answers. |
| Formula sheet | flat list | **Improved** | Formula Library: 67 formulas, search, categories, favourites, recents, a detail page with meaning, units, when it is valid, a worked example and links to the lesson and experiment. |
| Problem Solver | none | **New** | 18 problem families with fresh numbers each time, guided (step-by-step) or independent mode, graded hints, unit checking, solution only after an attempt. |

### Motivation

| Feature | v1 | Status | What changed |
| --- | --- | --- | --- |
| XP | flat per lesson | **Improved** | Central config. Full reward once per lesson; replays pay a small amount once a day. Every award is a ledger entry with a unique ID, so nothing is paid twice. |
| Daily goal | 10–50 XP | **Improved** | Rescaled to 20–100 XP to match the new values; existing goals are converted, not reset. |
| Daily quests | none | **New** | Three a day, chosen from the date, progress counted automatically, rewards claimed once. |
| Monthly challenge | none | **New** | One per month, with history. |
| Streak | count | **Improved** | Optional streak freeze earned every 7 days (max 2), used automatically and shown in the calendar. |
| Hearts | 5, regenerate | **Kept** | Clearer countdown; practice still restores a heart. |
| Achievements | 20 | **Improved** | 29, including laboratory, quest and solver achievements. |
| Leaderboard | sample learners | **Improved** | Renamed Compete. Other learners are still generated on the device and are labelled "sample" on every row, plus "Demonstration league" on the page. |

### Progress, profile, settings

| Feature | v1 | Status | What changed |
| --- | --- | --- | --- |
| Progress page | totals + heatmap | **Improved** | Overall, weekly (XP / lessons / minutes), monthly calendar, accuracy over 8 weeks, per-topic mastery, per-course breakdown. Every number is computed from stored activity. |
| Profile | avatar, name, stats | **Improved** | Completed courses and experiments, favourite formulas, the student's learning goal. |
| Settings | theme, goal, sound, motion, hints, export/import/reset | **Improved** | + language, privacy statement, account, recovery copies. |
| Storage | `phylingo:v1`, no versioning | **Improved** | Versioned schema with migration, automatic pre-upgrade backup, corrupt saves parked for recovery. See README → Storage. |

### Platform

| Feature | v1 | Status | What changed |
| --- | --- | --- | --- |
| Languages | English | **Partial** | English + Uzbek. The whole interface, all titles, descriptions, quests, achievements and laboratory labels are translated (1 272 entries, coverage enforced by a test). Lesson *body* text, questions and experiment prose are still English, and the app says so in Uzbek mode. |
| Accounts | none | **Partial** | Sign in / sign up with Google or Apple. Real provider flows, but they need the site owner's client IDs, and there is no server — an account is a separate profile on this device, not cloud sync. The UI states this. |
| Installable / offline | no | **New** | Web manifest + service worker. After one online visit the whole app works offline. |
| Accessibility | basic | **Improved** | Skip link, focus-trapped dialogs, keyboard-operable lessons, labelled controls, reduced-motion setting. Not audited with a screen reader. |
| Tests | none | **New** | 86 unit tests, 66 end-to-end checks, 7 offline checks, 15 sign-in checks. |

## 3. Asked for but not done

| Item | Why |
| --- | --- |
| Cloud sync, server-verified sign-in, real multiplayer leaderboard | Needs a backend. Nothing in the app pretends to have one. |
| Study reminders / push notifications | Would need notification permission and, for reliability, a push server. Not faked. |
| Translating lesson bodies and questions into Uzbek | About 200 questions and 41 lessons of physics prose need a careful human-reviewed translation; a rushed one would teach wrong terminology. |
| Air resistance in the projectile simulation | The free-fall simulation models drag; the projectile one states "no air resistance" as an assumption. |
| Lessons on lenses and mirrors, thermal expansion, magnetic fields in depth | Not written. Placeholder lessons were not added. |
| Splitting the main bundle further | The curriculum ships in the main chunk (about 250 kB gzipped). It works, but first load could be lighter. |
| Screen-reader audit, canvas-free simulation descriptions | Simulations expose live numeric readouts as text, but the moving picture itself has no spoken equivalent. |

---

# PhyLingo v2 → v3: platform upgrade

v3 followed the "complete platform upgrade" brief. The v2 app was used and read first; the table
lists what v3 found and did. Same status key as above.

## What v2 lacked, in order of impact

1. **Uzbek stopped at the interface.** Lessons, questions, hints, experiments and generated
   problems were English only, and each lesson said so.
2. **No help when stuck** beyond a fixed hint and explanation per question. No tutor.
3. **No real placement.** An 8-question check produced one recommended lesson; nothing adapted.
4. **Gaps in the curriculum**: no optics beyond refraction, no fields, capacitors or induction, no
   rotation, no relativity or quanta, nothing on rockets or flight.
5. **Nothing to work towards** after the daily quests: no certificates, no long-term stages, no
   engineering work that ties topics together.

## Feature by feature

| Area | Status | What v3 does |
| --- | --- | --- |
| Piko mascot | **New** | Original SVG robot with eight moods, used on welcome, onboarding, lesson intros, answer feedback, completion, challenges, battles, certificates, empty states and the 404 page. Separate from the student's avatar. Animations respect "reduce motion". Not generated with Higgsfield: its connector in this environment cannot create images. |
| Uzbek | **Improved** | Every lesson, question, option, hint, explanation, worked example, formula note, experiment and project is translated (content packs, `src/i18n/content/uz/`), as are generated problem texts and lab analysis (the `T` template tag). Checked by tests: structure, numbers, markers, no leftover English, every placeholder. Dates are formatted by hand because browsers' Uzbek locale data is incomplete. |
| AI tutor | **New, needs a backend** | Explain, solve step by step, three-level hints then the full solution, mistake diagnosis with an error category, practice problems, study plan. The browser talks only to PhyLingo's tutor server (`server/`), which holds the model key. Without a server the page says so and answers with a clearly labelled, non-AI study helper built from course material. |
| Curriculum | **Improved** | 7 courses (new: Aerospace and Engineering), 26 units, 63 lessons (22 new), each with objectives, a worked example, a level and an interactive visual. All 41 v2 lessons and their IDs unchanged; new units are appended. |
| Placement | **Improved** | Goals, self-assessment, preferences and interests, then a 12-question adaptive test over six skill areas. Produces a level, a starting lesson, the lessons to skip (opened, never marked complete) and lessons to repair weak areas. Can be retaken or reset to the beginning. |
| Challenges | **New** | Daily challenge (same five questions all day, weaker topics first), weekly challenges, a weekly mixed challenge, course final assessments (80 % to pass). XP is paid once per day or week. |
| Battles | **New** | Timed five-question match against Piko, a computer opponent with a stated accuracy. No fake human opponents. XP for the first three battles a day. |
| Projects | **New** | Six engineering projects (launcher, pendulum clock, rocket Δv budget, satellite orbit, loading ramp, LED circuit): brief, lab work, design calculations, assessment. A project only completes when all of that is done. |
| Certificates | **New** | Six streak certificates (10–365 consecutive learning days; freeze days do not count), seven course certificates, four learning certificates. Rendered on canvas, downloadable as PDF and PNG, printable, shareable. Each states that it is a platform certificate, not an accredited qualification, and cannot be verified online. |
| Long-term stages | **New** | Foundation Student → Physics Explorer → Problem Solver → Young Engineer → Physics Researcher, computed from stored progress only. |
| Navigation | **Improved** | Five pillars: Learn, Tutor, Laboratory, Compete, Create. Practice on wide screens and in the account menu. |
| Spaced review | **Improved** | Due topics are ordered by a forgetting-risk score (lateness, recency, accuracy); review is interleaved into practice; the difficulty preference tilts practice. |
| Formula library | **Improved** | 109 formulas; every one has a meaning, when it is valid and a worked example (22 written for v3, checked by a test). |
| Loading | **Improved** | The Uzbek interface dictionary now loads on demand with the Uzbek course content, so English visitors download 284 kB (gzipped) of JavaScript on first load instead of 338 kB. Every chunk is precached for offline use. |
| Data | **Improved** | Schema v3 with a safe v2 → v3 migration: learning days are rebuilt from the activity log, leaving out days covered only by a streak freeze. |

## Defects found and fixed during v3

- Certificate serials could contain `undefined` (a negative hash indexed outside the alphabet).
- The perfect-week rule stopped counting after one weaker day although the rule is about the whole week.
- The same lesson could be recommended twice when a placement gap was also the next lesson.
- The battle result told a perfect scorer that missed questions had been added to review.
- Several v3 notifications and XP labels had no Uzbek text; a test now scans the engine for them.

## Asked for but not done

| Request | Why not |
| --- | --- |
| Live AI answers | Needs a deployed tutor server and a model API key. The server is written and tested against a local mock of the Messages API; it has not been run against the real API from here. |
| Accounts with cloud sync, global leaderboards, online multiplayer, public certificate verification | Need a backend with a database and verified sign-in. None exists; the app says so wherever it matters and never presents generated learners as real. |
| Mascot images from Higgsfield | The connector available here cannot generate media. Piko is hand-made SVG, which also keeps it sharp and animatable. |
| Every topic in the brief's outline | Not yet covered: thermal expansion, kinetic theory in depth, atomic structure and spectra, particle physics, optical instruments in depth. The new lessons were prioritised for depth over breadth. |
