# PhyLingo v5: report

Branch `upgrade-v4`; commits after `ef43c67`. Nothing has been deployed. Status labels:
**Done and tested** means it is covered by automated tests that pass. **Built, needs production
settings** means it is coded and tested against stand-ins, and waits for credentials you supply.
**Partial** means it is started but not finished. **Not done** means it was not built.

## 1. What was built

| Area | Status | Notes |
|---|---|---|
| Formula typography | Done and tested | Italic variables; small upright word subscripts (x_final, x_initial, Uzbek x_boshlangʻich); upright numbers and units; true minus signs. Formulas inside running text are found and typeset automatically. Spoken versions read units as words. Uses the existing renderer, with no new dependency. Checked against every English and Uzbek string, and on 246 formula pages and 31 lab pages. |
| Layout regressions | Done and tested | Streak and hearts panels now open at the page root (the top bar's blur had made them open above the screen), become a bottom sheet with a close button on small screens and at high zoom, and keep focus inside. Long "next lesson" titles get their own row. Continue stays pinned while feedback scrolls. Header controls stay inside at 320 px. Tested at 320/375/820/1280 px and 80%/200% zoom, in English and Uzbek. |
| Simple Home and navigation | Done and tested | Home, Practice, Friends, Profile. Home shows one thing: start or resume today's lesson, its opening question, the daily goal, personal streak and new lessons left. An unfinished lesson is one tap away. Laboratory, solver, tutor, Olympiad Prep, battles and projects live in Practice. Certificates, leaderboards, progress and plans live in Profile. Settings & Help is in the account menu. |
| Daily lesson and plan limits | Done and tested | Goal: one full lesson on every plan; only lessons add streak days. Free/Plus/Pro may start 1/2/3 new lessons per learning day, in the student's saved time zone. The server enforces this for signed-in students with atomic places, so refreshes, retries and a second device add nothing. Earlier lessons, review, labs, Olympiad and battles stay open. The limit screen shows when the next lesson unlocks and a teaser. |
| Lesson structure and benchmark | Partial (see §3) | The player now runs learn → problems → mini-lab → recap and preview. After a first miss it gives a specific clue and an immediate retry; after the final miss, the answer and a worked solution. **Only the displacement lesson meets the full standard** (13 questions, answer-specific feedback, draggable mini-lab, teaser). |
| Usernames and avatars | Done and tested | "Meet your fellow physicists" appears right after the first sign-in: live availability (checking, available, taken, invalid, connection error); case-insensitive uniqueness claimed atomically on the server; a separate display name printed on certificates; 32 drawn avatars with a "See all" picker; upload with crop, replace and remove. The server checks the picture by its bytes (PNG/JPEG/WebP only, at most 150 KB). Students with complete profiles skip it. |
| Friends and friend streaks | Done and tested | Add by username or by invite link (copy or device share). Links expire after 7 days and can be revoked; self-invites and repeat taps are handled. Remove, block, nudges (once a day), and privacy switches (discoverable, battle invites). A friend streak counts shared days on which both completed their own lesson, using one day boundary (midnight in Tashkent) for every pair. It never affects personal streaks. |
| Live battles | Done and tested | Private rooms by link or friend invite; the host picks topic and difficulty; both mark ready. Five identical questions, marked on the server from an answer key generated from the curriculum. Answers are revealed only when both players have answered. Live progress, "Reconnecting…" and rejoin, abandoned and expired rooms, results with review, and a rematch that puts both players in one room. Battles never touch lessons, mastery or streaks. |
| Olympiad Prep | Done and tested (English problem text) | 16 original IPhO-style problems, labelled as such, across five topics and three stages. Each has prerequisites, a statement, variables, diagrams or data, progressive hints the student asks for, a deliberate solution reveal, and a marking scheme with partial credit. Also: saved attempts, a mistake notebook, optional timed sets, and the pendulum experiment with a graph and residual tool. Every numerical answer is recomputed in tests, including the regression fits from the data table. |
| Piko's voice (ElevenLabs) | Built, needs production settings | Server route only (the key never reaches the browser); per-language voice IDs; languages switch on only after their pilot; CDN plus Redis caching by language, voice and content version; a daily character guard; refuses anything that isn't lesson text. Off / Tap to listen / Guided, preview, speed, volume, mute, stop on screen change, a one-time hint offer after 45 s (never in Olympiad). Falls back to the device voice, then to text. **No audio has been generated.** |
| Certificates | Done and tested | Grouped by what was demonstrated: course mastery (with the exam result and lessons and challenges completed), experiments and projects, applied skills, Olympiad achievements (three new, labelled "PhyLingo achievement"), and consistency (10/30/50/100/180/365 days). Each group has its own design (frame, colours, motif), not just a colour. Leaderboard placements are shown separately. Earned certificates and their ids are kept. |
| Settings and Help | Done and tested | Profile & avatar, language, Piko's voice, learning time & reminders (time zone and an optional reminder), friends & privacy, accessibility, and Help: seven English and Uzbek answers, each linking to its setting or action. |
| Tutor F = ma | Done and tested | Without live AI, a question such as "F = ma for 2 kg and 3 m/s²" now gets an authored worked explanation (F = 2 kg × 3 m/s² = 6 kg·m/s² = 6 N, and why a newton is 1 kg·m/s²). The same works for momentum, kinetic energy, speed, density, Ohm's law and power. |

## 2. What was verified (all runs on the development server)

| Suite | Result |
|---|---|
| Typecheck, unit tests | 216/216 (14 files), including 21 server tests for social, battles and voice, 7 Olympiad answer checks and 18 formula-renderer tests |
| Production build | builds |
| `e2e.cjs` (main) | 88/88, 0 console errors (all 30 lab experiments, onboarding, lessons, settings, mobile, accessibility, migration) |
| `e2e-v3.cjs` | 25/25 |
| `e2e-lab-v4.cjs` | passes |
| `e2e-live.cjs` (leaderboards) | 19/19 |
| `e2e-social.cjs`: **two real browser sessions** | 42/42, 0 errors. First sign-in, username collision, avatar upload with crop, a fake SVG refused, invite link, explicit accept, shared streak day, live battle (same questions, reconnect and rejoin, server scores, agreeing results, review, rematch), Free limit, refresh, second device, next day |
| `e2e-voice.cjs` | 11/11. Guided, tap, off, mute, stop on screen change, missing credentials, no student data sent |
| `e2e-lesson-v5.cjs` | 30/30. The benchmark lesson in English and Uzbek: hook, typeset worked example, +40 m clue and retry, mini-lab, teaser, daily goal on Home |
| `e2e-layout.cjs` | passes. Dialogs, completion screen and header at six sizes and zooms, English and Uzbek |

Not run this time: `e2e-tutor.cjs` (it needs three processes; the tutor page change is covered by
unit tests), `e2e-pwa.cjs` and `e2e-auth.cjs`.

## 3. Curriculum and lab coverage (the largest gap)

See `docs/CURRICULUM-AUDIT.md` (generated): **1 of 200 lessons** meets the new standard. The other
199 lessons average 5 questions (the target is 10–15), and none has its own mini-lab. 70 link to
one of the 30 full laboratory experiments, which is not a mini-lab, and 160 have a worked example.
All 200 have Uzbek content. Bringing the remaining lessons up to the benchmark means writing about
1,500 new questions and 199 lesson-specific mini-labs, in two languages. I did not generate
placeholder content to close the gap. The lesson player, mini-lab framework, answer-specific
feedback and audit script are ready for that work.

Olympiad Prep problem text (statements, hints, solutions, marking schemes) is in English only. Its
interface, titles and labels are in Uzbek.

## 4. What you must configure

| For | Vercel environment variables |
|---|---|
| Friends, usernames, avatars, battles, server daily limits | the existing database: `KV_REST_API_URL` and `KV_REST_API_TOKEN` (Upstash), plus Google sign-in (`VITE_GOOGLE_CLIENT_ID`) |
| Piko's voice | `ELEVENLABS_API_KEY` (Sensitive), `ELEVENLABS_VOICE_ID_EN`, later `ELEVENLABS_VOICE_ID_UZ`, `ELEVENLABS_ENABLED_LANGS=en`. Run the pilot in `docs/PIKO-VOICE.md` first. |
| Paid plans | unchanged: billing is not connected, so nobody can buy Plus or Pro yet |

**Daily limit:** shipped **off** (`"enforceDailyLessonLimits": false` in `lib/plans.json`) until Plus
and Pro can be bought. To switch it on, set it to `true`, or set `DAILY_LESSON_LIMITS=on` in Vercel.

## 5. Still incomplete, or things to know

- 199 lessons below the new lesson standard (§3).
- Reminders show as notifications only while PhyLingo is open in a tab or installed and running. Otherwise they appear on Home. There are no push notifications.
- Progress sync across devices: the online profile (username, avatar, display name) is recovered on a new device, but lessons, streak and achievements are still stored per device and account. Syncing them was not built.
- Friend-streak days come from lessons graded on the student's device; the server records them idempotently, but it cannot re-grade a lesson.
- Course and other learning certificates are still device records without online verification. Only leaderboard certificates are verified by the server.
- Battle answers are choice and true/false questions only; numeric questions are left to lessons and Olympiad practice.
- I reviewed the scientific-method questions in "Observations, Questions, and Predictions" and "Hypotheses and Fair Tests" and found no contradictory feedback. If you meant a specific screen, please send it.
- The development-only `phylingo:test-daily-limit` override used by the browser tests is ignored in production builds.
