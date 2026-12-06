# PhyLingo v7 — report

Branch `v7`, fast-forwarded onto `main` and deployed to https://phylingo.vercel.app on 24 November 2026 (v6 was 426b313). After the deploy, `e2e-openings`, `e2e-ipho-v7` and `e2e-v7-journey` were run against the live site, and all passed.

## What changed

### 1. Piko visibly speaks
- A talking face sits beside every explanation, with a caption bubble whose tail points at the mouth. The mouth is driven by the actual playback:
  - **Server voice:** audio loudness, measured with the Web Audio analyser.
  - **Device voice:** word-boundary events, with a timed flap between confirmed start and end where a browser sends no word events.
  - **Closes** in pauses and on stop, end and error.
- Sentences are paced: equations read more slowly, with a longer pause after a question. Units and symbols are spoken as words, in English or Uzbek.
- The controls are the same on every surface: Off / Tap / Guided, captions, Listen/Replay, Stop, speed and volume.
- **Reduced motion:** a still portrait with a "Piko is speaking" indicator.
- **One speaker at a time:** speech stops on step change, language switch, leaving the page, a hidden tab, scrolling out of view and voice Off. It never resumes on return, and late audio is never played.
- **Fallbacks:** server voice, then device voice, then a localized "voice not available" message, shown in the lesson and in Settings.

### 2. Piko poses
Fourteen poses, chosen by context and rotated across visits:
- **Welcome:** wave.
- **Home:** map or pointing.
- **Concepts:** pointing.
- **Lab:** goggles or a tool; leans in for the prediction and points at the result afterwards.
- **Wrong answer:** a thoughtful pose with one hint, then a nod for a corrected retry.
- **Friends:** flags. **Battles:** stopwatch. **Olympiad:** a coach with a notebook.
- **Completion:** nod, cheer or flag. The big celebration is kept for real milestones (7, 14, 30, 50, 100, 150, 200 and 365).

### 3. Learner journey
- The streak requirement and the optional study target are labelled separately.
- **One unlock rule everywhere,** showing the local unlock time.
- **XP:** the headline always equals the breakdown, with nothing awarded twice.
- **After a lesson:** Smart Practice or a related lab; "No answers yet" where there are none.
- **Translated:** simulators, search, graphs and spoken math (real subscripts).
- **Formulas and predictions:**
  - a force diagram for the board-and-supports problem;
  - formula cards giving meaning, units and when the formula applies;
  - the prediction error formula now states the reference value and the non-zero requirement.
- **Labs and headings:**
  - lab recording guidance;
  - distinct challenge headings;
  - the reason for the recommended starting point;
  - plan names consistent everywhere.

### 4. Lesson openings (all 200 lessons)
- **Before each lesson:** a large picture, with Piko standing in it and pointing at one detail (marker and pointer line). Below it: two sentences about the picture and one prediction question, with an optional written guess. All of it is in English and Uzbek.
- **Start, Resume, Replay:**
  - Start enters the lesson.
  - With saved work, the button says "Resume at step n of m".
  - The first step shows the student's own prediction and offers "Watch the opening again".
- **Electric Charge:** a balloon lifting hair, with "What do you think will happen if we bring two balloons charged the same way close together?".
- **Rotational equilibrium (Uzbek):** "Tayanchdan yukgacha boʻlgan masofani ikki baravar oshirsak, kuch momenti qanday oʻzgaradi?".
- **Credits:** learner-facing pictures no longer carry a credit strip. Every credit is on the new **Image credits** page (`/credits`, linked from Settings and Help); provenance is kept in `topicImages.ts` and `ASSETS.md`.
- **Pictures are per unit for now.** Two AI illustrations were generated with your approval, the ramp (Foundations u1) and the balloon (Electric Charge); a third (a caliper) was rejected for wrong technique. Other units use their course photo.

### 5. Friends, battles, avatars, sign-in
- **Friend streak:**
  - named marks (You ✓ / Bobur ○);
  - the shared deadline (midnight in Tashkent, shown in local time) with the time left;
  - "Start/Resume my lesson".
- **Nudge:** explains what the friend will see, and the once-a-day rule, before anything is sent.
- **"Invite [name]":**
  - personal, single-use links that show their expiry date;
  - the inviter sees pending, accepted, completed (the friend finished a lesson) and expired.
- **More menu:** focuses its heading first, not "Remove friend".
- **16 new avatars:** Piko in eight named colours with different gestures, and eight explorers whose outfit colours are named. Larger previews name the colour.
- **Courses on phones:** all seven are visible (a wrapping grid instead of a hidden sideways scroll).
- **Sign-in:** returns to the intended page (My reports, Suggestions, chat, league). Destinations outside PhyLingo are ignored.

### 6. `/admin`
- **Overview:**
  - every metric is defined, with the time zone and when the numbers were read, plus a Refresh button;
  - status totals for reports and suggestions open the queue with that filter.
- **Queues:**
  - an empty queue is told apart from "no tickets match this filter" (with Show all);
  - assignees and note authors appear by name;
  - internal notes (amber, staff only) are visually separate from replies to the student (visible under My reports).
- **Diagnostics:** "Diagnose" carries the student, the ticket and a range around the report. The server filters by range, and the audit log records the ticket.
- **Help editor:**
  - four labelled inputs and a bilingual preview;
  - each language is saved on its own, so an untouched translation keeps the built-in text (with Restore built-in).
- **Roles:** explicit buttons: Grant moderator role, Grant administrator role, Make administrator, Remove role.
- **Audit log:** filters by action and staff member, a search, and a stacked layout on phones.
- **Server events** now use the server clock.

### 7. Lesson lab audit
- **New core labs.** Every answer is checked against the student's own recorded trials:
  - Two Charged Balloons: charge two balloons and see them repel;
  - Timing a Ball on a Ramp: repeat timings, mean and uncertainty;
  - Radioactive Half-Life;
  - Rocket Fuel and Δv.
- **Extension studies** follow the server's entitlement:
  - Plus: a charge-sensor study;
  - Pro: finding n in F ∝ 1/rⁿ.
  - A direct link to a locked study shows the plan, never the study. Core labs are never behind a plan.
- **"Try the experiment"** is on every lesson's first step that has a core lab.
- **Coverage:** `docs/LAB-COVERAGE.md` — see Coverage below.

### 8. IPhO archive
- **Readable 2016 papers:** all five show the official English booklet pages beside the workspace.
- **T3 Large Hadron Collider:** 8 of 10 parts are checked automatically from the official solution:
  - numbers by value, unit and significant figures;
  - expressions by equivalent form, evaluated at random points.
  - The official answer appears only after a deliberate click.
- **No self-marking:**
  - T1, E1 and E2 have no official solution in the archive, and the page says so; nothing is invented.
  - T2's scheme exists but is mostly graphs and derivations, so it is not auto-checked yet.
- **Archive inventory, every year 1967–2026:** 56 olympiads; no IPhO in 1973, 1978 or 1980; 2020 cancelled. JPhO links are labelled by language, and every gap has a reason. See `docs/IPHO-COVERAGE.md`.

## Coverage
| Area | Done | Not yet |
| --- | --- | --- |
| Lesson openings | 200/200 lessons, EN/UZ predictions | Lesson-specific pictures. The units use 2 AI illustrations and 11 photos; 35 approved AI images are still to be generated. |
| Core labs | 185/200 lessons (146 direct, 39 related) | 15 lessons: atoms and quanta, relativity, lift and wind tunnel, re-entry, spacecraft design. Reasons are in `LAB-COVERAGE.md`. |
| Extension studies | Electric Charge (Plus and Pro) | Other lessons |
| IPhO in PhyLingo | 2016: 5 papers readable, T3 auto-checked (7.5 of 10 pt) | Other years: 2006–2026 linked; 1967–2005 archive host blocked here; no virtual benches for experimental papers yet |

## Tests performed
- **Type check and production build:** pass.
- **Unit tests:** `vitest`, 292 tests in 25 files, all passing. New suites cover:
  - openings for all 200 lessons, with Uzbek;
  - invite states;
  - safe sign-in destinations;
  - avatar colours;
  - lab coverage and extension tiers;
  - balloon grading from the student's own run;
  - IPhO grading (numbers, units, equivalent expressions);
  - the archive inventory.
- **Browser runs** (Playwright, Chromium, against the dev server and an in-process test server with a fake Redis):
  - `e2e-piko-speaks` (19 checks, stub speech engine and a tone-burst WAV);
  - `e2e-openings` (phone EN, desktop UZ, reduced motion, credits);
  - `e2e-v7-journey` (sign-in destination; all seven courses at 360 px, EN and UZ);
  - `e2e-social` (test accounts: Meet, avatars, invites, named invite states, Nudge, More menu focus, friend streak, live battle, one lesson a day);
  - `e2e-support` (Help, reports, suggestions, every admin repair, the audit log at 375 px);
  - `e2e-labs-v7` (Free, Plus and Pro test entitlements);
  - `e2e-ipho-v7` (T3 desktop EN, T1 phone UZ, archive);
  - `e2e-layout`, `e2e-lesson-v5`. Older scripts now pass through the lesson opening.
- **Full regression run**, all passing:
  - `e2e.cjs` 88/88, `e2e-v3` 25/25, `e2e-voice` (EN and UZ), `e2e-live` 19, `e2e-chat` 19, `e2e-lab-v4` 18, `e2e-tutor-solver` 8;
  - `e2e-auth` (all sign-in checks, on its own stand-in dev server).
  - The run found one regression, and it was fixed: the new daily-target badges made `/profile` scroll sideways at 390 px.
  - Older checks were updated where v7 deliberately changed behaviour: units spoken as words, sentence-by-sentence speech, the new caption bubble, the reworded voice message, and the lesson opening before each lesson.
- **Not run:** `e2e-tutor`, which needs four local servers including the AI tutor and a mock model, and is unrelated to v7.

## Needs a provider, a device or a second real account
- **Piko's server voice:** needs the TTS key in Vercel. Real devices must confirm:
  - the mouth follows real speech;
  - iOS Safari's audio unlock works;
  - which device voices exist for Uzbek (most phones have none, and then the "not available" message appears).
- **Google and Apple sign-in:** the real popup and redirect returning to `next=`. The return was tested by simulating the reload that sign-in performs.
- **Plus and Pro:** extension studies were tested with test entitlements only. Payments are not live, so no real student can unlock them yet.
- **Friends, invites, nudges and battles:** tested with test accounts in two browser contexts. Two real accounts on two devices should confirm push timing and the Tashkent deadline across time zones.
- **`/admin`:** needs `ADMIN_PLAYER_IDS` on Vercel. Every action was tested against the test server only.
- **Images:** 35 approved unit images are still to be generated once the ElevenLabs free-tier daily image limit resets (or after an upgrade).
- **IPhO 2016 booklet pages:** reproduced with credit and a link (see `ASSETS.md`). Confirm you are comfortable hosting them; the link alone is the fallback.
- **IPhO 1967–2005:** linking those years needs `ipho-unofficial.org` allowed in this environment's network settings.
