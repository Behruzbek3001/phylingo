# PhyLingo v6 — handover

Branch `upgrade-v4`, 13 commits ahead of `main` (which is what phylingo.vercel.app runs). **Not yet
deployed**: merging to `main` publishes it.

## Needs your action before or after deploying

| Item | Status | What to do |
| --- | --- | --- |
| **First administrator** | Not set | Sign in on the live site, open `/admin`. It shows your player id. Add it to Vercel → Settings → Environment Variables as `ADMIN_PLAYER_IDS` (comma-separated for several), redeploy. Moderators: `MODERATOR_PLAYER_IDS`, or grant in the dashboard. |
| **Support e-mail** | Not shown | The address supplied in the brief is incomplete (no domain ending), so it is not in the code. Once confirmed, set `VITE_SUPPORT_EMAIL` in Vercel and redeploy; the Help Center then shows it. Until then students use in-app reports. |
| **Billing** | Inactive | Paid plans show "Coming soon" with no price. Nothing is charged or taken away. Needs `BILLING_PROVIDER`, `BILLING_WEBHOOK_SECRET`, `BILLING_CHECKOUT_URL`, `PLAN_PRICES` when ready. |
| **Uzbek voice** | Not configured | `ELEVENLABS_ENABLED_LANGS=en` on Vercel. Uzbek uses the device voice. To add it: `ELEVENLABS_VOICE_ID_UZ` and `ELEVENLABS_ENABLED_LANGS=en,uz`. The English server voice was not listened to in this session (no paid generation was run). |
| **AI illustrations** | Not generated | Statics ruler on a fulcrum, train passenger, school circuit — prompts in `docs/V6-IMAGERY.md`. Paid generation waits for your approval. |
| **IPhO 2016 problem texts** | Not in the official archive | The archive has answer sheets and marking schemes only. The app says so and does not rewrite the problems. |

No database migration is needed: all new server data uses new keys (`s6:*`) in the existing Upstash
store, and old device progress is migrated on load (daily lesson, practice rewards, project attempts,
Olympiad attempts keep their ids).

## What changed (by section of the brief)

1. **One curriculum lesson a day, every plan.** Starting a lesson reserves it; refresh, quit, course
   switch, a second tab or a second device cannot start another (server `SET NX` slot for signed-in
   students, same rule on the device for guests). A retried completion returns the original result.
   Reset time is the same on Home, the flame popup, Help and Plans. After the lesson: Review today's
   lesson / Practise mistakes / Open laboratory.
2. **Hearts repaired.** Fault: refills only on a 60 s tick, deductions ignored refills already due,
   double taps could cost two hearts, device clock trusted. Now: timestamped refills settled on every
   change, server-time offset, one deduction per graded answer, practice reward once per session.
3. **Piko as speaker.** Caption with portrait; Off / Tap / Guided; replay, stop, speed, volume
   ("Ovoz balandligi"); audio stops on navigation and language change; the café wrong-answer line
   fixed in EN and UZ.
4. **Tutor solver without AI.** `F=ma m=6kg, a=2` → 12 N with the SI assumption; `m=500 g` → 1 N;
   `find a`; Uzbek follow-ups; unit questioning; Hints mode gives one hint and keeps the attempt.
   Labelled "PhyLingo solver · not AI".
5. **Friends rebuilt.** One header, nudge status row, cards with name / @username / streak line,
   Message with unread badge, distinct Battle / Nudge / More, invite link "Works for 7 days", battle
   lobby with host and guest seats, empty seat, room expiry and reconnect status. Tested at 320, 390,
   768 and 1280 px and with 150% text.
6. **Private chat** between accepted friends: server history, live delivery, timestamps, unread
   counts, Sending / Not sent / Retry (stored once), kept drafts, report a message, block. Not
   readable from the admin dashboard. Privacy notice updated (EN/UZ). Friend streak: four states,
   shared Tashkent day.
7. **32 new avatars** (four families, transparent, distinct at 32 px, EN/UZ names, large preview).
   Old avatar ids still draw ("Classic").
8. **Plans**: Photon · Free, Orbit · Explorer, Pulsar · Scholar from one definition
   (`lib/plans.json`) used by cards, table, Help and feature checks. Solver answers and AI failures
   never use AI requests (tested).
9. **Help Center** (searchable EN/UZ, apostrophe-tolerant), **Suggestions** and **My reports** with
   references and statuses; report flags on tutor answers, lesson questions, profiles and messages.
10. **Staff dashboard** `/admin`: overview with date ranges, report queue by urgency, suggestions,
    assign / internal notes / status with reason / visible reply, diagnostics, Help content EN/UZ,
    roles, audit log. Server checks the role on every route.
11. **Fixes**: hoop marking scheme closed until compared; Pendulum Clock "0.993 m" hidden until the
    first attempt; experimental pendulum scored in three separate parts; new cell and lens
    investigations; Olympiad fully in Uzbek; search aliases (IPhO, tezlik); Practice puts due review
    first, duplicate tool links removed; counts and plurals from data; no topic listed as both
    strongest and needing review; first Mechanics lesson has an early prediction and no duplicate
    options.
12. **IPhO past papers first** in Olympiad Prep: 47th IPhO, Zürich — E1 *Electrical conductivity
    in two dimensions* and E2 *Jumping Beads* (12 July 2016), T1 *Two Problems in Mechanics*, T2
    *Nonlinear Dynamics in Electric Circuits*, T3 *Large Hadron Collider* (14 July 2016), 10 points
    each, official parts and points, sources linked. **E2 was added although the brief listed only
    E1:** it is in the official 2016 archive. Per-part workspaces; the marking-scheme link appears
    only after an attempt. The PhyLingo problems are now "Build up to IPhO". **Topic photographs**:
    11 credited Commons photos (see `ASSETS.md`).

## Environment variables (names only)

New in v6: `ADMIN_PLAYER_IDS`, `MODERATOR_PLAYER_IDS`, `VITE_SUPPORT_EMAIL`,
`ELEVENLABS_VOICE_ID_UZ` (optional). Tests only: `DAILY_LESSON_LIMITS=off`.
Existing: `UPSTASH_REDIS_REST_URL`/`_TOKEN` (or `KV_REST_API_URL`/`_TOKEN`), `LEADERBOARD_SECRET`,
`GOOGLE_CLIENT_ID`, `VITE_GOOGLE_CLIENT_ID`, `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID_EN`,
`ELEVENLABS_ENABLED_LANGS`, `ELEVENLABS_MODEL`, `ELEVENLABS_DAILY_CHAR_LIMIT`, `ANTHROPIC_API_KEY`,
`TUTOR_*`, `BILLING_*`, `PLAN_PRICES`.

## Checks actually run (24 November 2026)

- `npm test`: 20 files, **267 tests passed**. `npm run build`: passed. Tutor server: 7 passed.
- Browser (test accounts, in-memory database): e2e-social, e2e-chat, e2e-support,
  e2e-tutor-solver (no AI configured), e2e-voice, e2e-lesson-v5, e2e-layout — **all passed, 0
  console errors**.
- Before/after screenshots, deployed version vs v6, at 390 px in English and Uzbek: Home, Friends,
  Tutor, Plans, Olympiad Prep. Also Friends at 320/768/1280 px and with enlarged text, chat, lobby,
  avatar picker (light/dark), Help, My reports, admin, IPhO paper, lesson photo.
- Not run: real Google sign-in, real Upstash database, ElevenLabs audio, payments, two physical phones.
