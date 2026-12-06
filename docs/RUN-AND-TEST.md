# PhyLingo v5 — how to run and test it

A step-by-step guide for Windows, macOS and Linux. Every command below was run while preparing
this guide, and the expected results are what those runs printed.

**Contents**

1. [The quickest way: no installation](#1-the-quickest-way-no-installation)
2. [Install the tools (once)](#2-install-the-tools-once)
3. [Open a terminal in the project folder](#3-open-a-terminal-in-the-project-folder)
4. [Install the project (once)](#4-install-the-project-once)
5. [Run the app](#5-run-the-app)
6. [Build it for the web, or as one file](#6-build-it-for-the-web-or-as-one-file)
7. [Test it](#7-test-it)
8. [Turn on the real AI tutor](#8-turn-on-the-real-ai-tutor)
9. [Put it online](#9-put-it-online)
10. [Troubleshooting](#10-troubleshooting)
11. [Cheat sheet](#11-cheat-sheet)

---

## 1. The quickest way: no installation

Double-click **`PhyLingo.html`**. It opens in your browser and works without internet: all 200
lessons, the laboratory, practice, challenges, battles, projects and certificates, in English and
Uzbek. Progress is saved in that browser.

What the single file cannot do (browsers forbid these for a file on disk): install as an app, work
as an offline app (PWA), sign in with Google or Apple, or reach an AI tutor server. In the single
file, the Tutor page uses the built-in study helper.

For everything else, follow the steps below.

## 2. Install the tools (once)

### Node.js (required)

1. Go to <https://nodejs.org> and download the **LTS** version (22 or newer is best; 20.19 is the minimum).
2. Run the installer and accept the defaults. npm comes with it.
3. **Close and reopen** any terminal, then check:

   ```bash
   node -v
   ```

   ```bash
   npm -v
   ```

   You should see something like `v22.x.x` and `10.x.x`. If you get "not recognized" or "command
   not found", see [Troubleshooting](#10-troubleshooting).

### A code editor (recommended)

[Visual Studio Code](https://code.visualstudio.com) makes the rest easier: it opens the project
folder and gives you several terminals side by side, which some tests need.

## 3. Open a terminal in the project folder

Unzip `phylingo-v3-source.zip` somewhere easy, for example your Documents folder. You get a folder
called `phylingo`. Every command in this guide is typed **inside that folder**.

| How | Steps |
| --- | --- |
| **VS Code (any system)** | File → Open Folder → choose `phylingo`. Then Terminal → New Terminal. To get a second terminal, click **+** in the terminal panel. |
| **Windows 11** | Open the `phylingo` folder in File Explorer, right-click an empty area → **Open in Terminal**. |
| **Windows 10** | Open the folder in File Explorer, click the address bar, type `cmd` and press Enter. |
| **macOS** | Open Terminal, type `cd ` (with a space), drag the `phylingo` folder into the window, press Enter. |
| **Linux** | Right-click inside the folder → **Open in Terminal**. |

Check you are in the right place: the command `ls` (macOS/Linux/PowerShell) or `dir` (Command
Prompt) should list `package.json`, `src`, `server` and `README.md`.

## 4. Install the project (once)

```bash
npm install
```

This downloads the libraries the app needs into a `node_modules` folder (about 190 MB, a minute or
two). You only do this once, and again only if `package.json` changes.

## 5. Run the app

```bash
npm run dev
```

The terminal prints `Local: http://localhost:5173/`. Open that address in your browser.

- Changes you make to the code appear immediately.
- Leave the terminal open while you use the app. To stop it, click the terminal and press **Ctrl+C**.
- The first visit shows onboarding (name, goals, level, preferences, placement test). To see it again
  later, open the address in a private/incognito window.
- Uzbek: Settings → Language → Oʻzbekcha. Everything switches, including the lessons.

What works in this mode without any setup: everything except the AI tutor (the Tutor page uses the
non-AI study helper and says so) and Google/Apple sign-in (the buttons explain that they are not
configured).

## 6. Build it for the web, or as one file

### The production version

```bash
npm run build
```

Expected: `✓ built` and `PWA: 28 files precached`. The result is in the `dist` folder. To try it:

```bash
npm run preview
```

Open <http://localhost:4173>. This is the version that can be installed as an app and works offline
after the first visit (you can test that by turning off your internet and reloading).

### The single file

```bash
npm run build:single
```

Expected: `PhyLingo.html 1666 KB`. The new `PhyLingo.html` appears in the project folder.

## 7. Test it

| Test | What it checks | Expected result | Needs |
| --- | --- | --- | --- |
| Unit tests | Physics, game rules, certificates, content, translations, the PDF writer, the Solver formulas, v6 daily lesson, hearts, chat, support, plans, IPhO, search | `Tests 267 passed (267)` | nothing else |
| Type check | That the TypeScript code is consistent | no output | nothing else |
| Main browser test | The main student journeys, including all 30 experiments | `88/88 checks passed · 0 console/page errors` | Playwright, `npm run dev` |
| v3 browser test | Certificates, challenges, battle, projects, tutor helper, placement, Uzbek | `25/25 checks passed` | Playwright, `npm run dev` |
| Offline test | Installable app, works with no network | `all offline checks passed` | Playwright, `npm run preview` |
| Sign-in test | Google / Apple flows with fake providers | `all sign-in checks passed` | Playwright, `npm run dev:auth` |
| Tutor server test | The AI tutor backend | `# pass 7` | nothing else |
| Tutor page test | The Tutor page and Ask Piko, with and without a tutor server | 19 lines starting with `PASS` | Playwright, 4 terminals |

### 7.1 Unit tests and type check (start here)

```bash
npm test
```

```bash
npm run typecheck
```

They take a few seconds. `npm test` ends with `Test Files 20 passed (20)` and `Tests 267 passed (267)`.

### 7.2 Set up the browser tests (once)

The browser tests drive a real Chromium browser with Playwright, which is not part of the app, so it
is installed separately:

```bash
npm install --no-save playwright
```

```bash
npx playwright install chromium
```

The second command downloads the browser (a large download, roughly 100–200 MB). If a test later says
`Cannot find module 'playwright'` (running `npm install` again removes it), repeat the first command.

### 7.3 Main browser test

Terminal 1:

```bash
npm run dev
```

Terminal 2:

```bash
npm run test:e2e
```

It plays through onboarding, lessons, unit challenges, practice, all 30 experiments (a full guided
run of each), the tools, Uzbek, themes, export/import, phone and tablet layouts and keyboard use. It takes about 20–30
minutes and ends with `88/88 checks passed · 0 console/page errors`.

To also save screenshots of every screen it visits:

```bash
node scripts/e2e.cjs http://localhost:5173 screenshots
```

To run only the 18 experiments added in v4 (about 6 minutes), or a few of them by id:

```bash
node scripts/e2e-lab-v4.cjs http://localhost:5173
```

```bash
node scripts/e2e-lab-v4.cjs http://localhost:5173 hooke induction
```

### 7.4 v3 browser test

With `npm run dev` still running in terminal 1:

```bash
npm run test:e2e:v3
```

About 1–2 minutes; ends with `25/25 checks passed`.

> If you have connected an AI tutor (a `.env.local` file containing `VITE_TUTOR_ENDPOINT`, see
> section 8), rename that file first and restart `npm run dev`: this test checks the page **without**
> a tutor server.

### 7.5 Offline test

Stop `npm run dev` (Ctrl+C) or use another terminal, then:

```bash
npm run build
```

```bash
npm run preview
```

In a second terminal:

```bash
npm run test:pwa
```

Ends with `all offline checks passed` (7 checks).

### 7.6 Sign-in test

This needs a special dev server on port 5174 with test IDs (from the file `.env.authtest`; they only
work with the test's fake Google and Apple scripts).

Terminal 1:

```bash
npm run dev:auth
```

Terminal 2:

```bash
npm run test:auth
```

Ends with `all sign-in checks passed` (15 checks). Stop the server with Ctrl+C afterwards: the tutor
page test below uses port 5174 too.

### 7.7 Tutor server test

```bash
cd server
```

```bash
npm install
```

```bash
npm test
```

Ends with `# pass 7` and `# fail 0`. It tests request checking, the prompts, the exact request sent
to the model API (against a local stand-in), error handling, allowed sites and rate limits. Go back
to the project folder with `cd ..`.

### 7.8 Tutor page test (four terminals)

This runs the real tutor server against a **stand-in** for the model API, so no key or money is
needed. In VS Code, open four terminals (**+** in the terminal panel). All start in the project folder.

| Terminal | Command | It should print |
| --- | --- | --- |
| 1 | `npm run dev` | `Local: http://localhost:5173/` |
| 2 | `npm run mock:model` | `mock upstream on 8799` |
| 3 | `cd server` then `npm run start:mock` | `PhyLingo tutor API on http://localhost:8787` |
| 4 | `npm run dev:tutor` | `Local: http://localhost:5174/` |

Then open a fifth terminal and run:

```bash
npm run test:tutor
```

You should see 19 lines starting with `PASS`. Two lines `Failed to load resource: net::ERR_FAILED`
are expected: the test cuts the connection on purpose to check the error message. If a server is
missing, the test says which terminal to start instead of failing.

This proves the page, the server and the request format work. It does **not** prove the quality of
real AI answers; for that, see section 8.

### v5 browser tests

With `npm run dev` running (default port 5173; add the address if yours differs):

| Command | What it checks | Expected |
|---|---|---|
| `npm run test:social` | two browsers: usernames, avatar upload, invite link, friend streak, live battle, daily limit | `all passed · 0 console/page errors` |
| `npm run test:voice` | Piko's voice modes, mute, stop on screen change, missing credentials (no audio is generated) | `all passed` |
| `npm run test:lesson` | the displacement benchmark lesson in English and Uzbek | `all passed` |
| `npm run test:layout` | dialogs, lesson-complete screen and header at 320–1600 px and 80%/200% zoom | `all layout checks passed` |
| `npm run gen:data` | regenerates `lib/battle-bank.json` and `docs/CURRICULUM-AUDIT.md` after curriculum changes | 2 passed |

### 7.9 v6 browser checks (test accounts, in-memory database)

These need no real accounts and no database: `scripts/live-harness.cjs` runs the real server routes
against an in-memory store inside the test. Start the app on port 5179 first:

```bash
npx vite --port 5179
```

Then, in a second terminal, any of:

| Script | What it checks | Expected last line |
| --- | --- | --- |
| `node scripts/e2e-social.cjs http://localhost:5179` | Usernames, avatars, friends by link, friend streak states, one lesson a day across tabs and devices, battles | `all passed · 0 console/page errors` |
| `node scripts/e2e-chat.cjs http://localhost:5179` | Two-account chat: unread badge, live delivery, failed send and Retry stored once, kept draft, report a message, blocking, strangers refused | `all passed · 0 console/page errors` |
| `node scripts/e2e-support.cjs http://localhost:5179` | Help search EN/UZ, report and suggestion receipts, My reports, staff triage, audit log, ordinary accounts refused | `all passed · 0 console/page errors` |
| `node scripts/e2e-tutor-solver.cjs http://localhost:5179` | The tutor's physics solver with no AI configured | `all passed · 0 page errors` |
| `node scripts/e2e-voice.cjs http://localhost:5179` | Piko's narration, including the wrong-answer line, EN and UZ | `all passed · 0 page errors` |
| `node scripts/e2e-lesson-v5.cjs http://localhost:5179` | The benchmark lesson in English and Uzbek | `all passed · 0 console/page errors` |
| `node scripts/e2e-layout.cjs http://localhost:5179` | Phone and desktop layouts | `all layout checks passed` |
| `node scripts/e2e-piko-speaks.cjs http://localhost:5179` | v7: Piko's face and mouth follow playback, one speaker, stops, reduced motion, Uzbek units | `all passed · 0 page errors` |
| `node scripts/e2e-openings.cjs http://localhost:5179` | v7: lesson openings (picture, pointer, prediction, Resume, Replay), no credit strip, `/credits` | `all checks passed` |
| `node scripts/e2e-v7-journey.cjs http://localhost:5179` | v7: sign-in returns to My reports; all seven courses at 360 px | `all checks passed` |
| `node scripts/e2e-labs-v7.cjs http://localhost:5179` | v7: Try the experiment, new core labs graded from your own run, Plus/Pro extensions with Free/Plus/Pro test entitlements | `all passed · 0 console/page errors` |
| `node scripts/e2e-ipho-v7.cjs http://localhost:5179` | v7: IPhO 2016 paper beside the workspace, automatic final-answer checks, deliberate reveal, archive 1967–2026 | `all checks passed` |

Coverage reports are generated from the data: `npx vite-node scripts/lab-coverage.ts` (docs/LAB-COVERAGE.md) and
`npx vite-node scripts/ipho-coverage.ts` (docs/IPHO-COVERAGE.md).

Add a folder name as a second argument to save screenshots.

## 8. Turn on the real AI tutor

The tutor needs the tutor server (in `server/`) and an API key from Anthropic. The key stays on the
server and is never put in the app.

1. **Get a key.** Create an account at <https://console.anthropic.com>, add billing, open
   **API Keys** and create one. Usage is paid per request; set a monthly spending limit in the
   Console. Never share the key or put it in the app's files.
2. **Configure the server.** In the `server` folder, copy the example settings file:

   macOS / Linux:

   ```bash
   cp .env.example .env
   ```

   Windows:

   ```bash
   copy .env.example .env
   ```

   Open `server/.env` in your editor and set:

   ```
   ANTHROPIC_API_KEY=your-key-here
   TUTOR_ALLOWED_ORIGINS=http://localhost:5173
   ```

3. **Start the server** (in the `server` folder, after `npm install`):

   ```bash
   npm start
   ```

   It prints `PhyLingo tutor API on http://localhost:8787`. If it says it cannot find `.env`, step 2
   was skipped or the file was saved under another name (Windows may hide a `.txt` ending).
4. **Point the app at it.** In the project folder (not `server`), create a file named `.env.local`
   containing:

   ```
   VITE_TUTOR_ENDPOINT=http://localhost:8787/tutor
   ```

   Stop `npm run dev` with Ctrl+C and start it again. The Tutor page now shows
   **AI tutor connected**. Try "Explain a concept", "Hints only" and "Check my mistake".

The server's other settings (model, effort, request limits per student and per day, time-outs) are
explained in `server/.env.example`. The defaults are sensible.

`.env` and `.env.local` are listed in `.gitignore`, so they are not uploaded if you use Git.

## 9. Put it online

**The app** is a static website:

1. `npm run build`
2. Upload the **contents** of the `dist` folder to any static web host.
3. Make every unknown address fall back to `index.html` (often called a "single-page app" or
   "rewrite" setting), so links such as `/lesson/m-newton` work when opened directly.

**The AI tutor** (optional) needs a host that runs Node.js 20 or newer:

- Copy the `server` folder there, run `npm install`, set `ANTHROPIC_API_KEY` and
  `TUTOR_ALLOWED_ORIGINS=https://your-site-address` in the host's settings, and start it with
  `node tutor-server.mjs`. Or deploy `server/api/tutor.mjs` as a serverless function on a platform
  that supports web-standard request handlers.
- Before `npm run build`, put `VITE_TUTOR_ENDPOINT=https://your-tutor-address/tutor` in `.env.local`.
- Use HTTPS for both.

Google and Apple sign-in need IDs from Google and Apple; see "Accounts" in the README.

## 10. Troubleshooting

| Problem | Fix |
| --- | --- |
| `node` or `npm` "is not recognized" / "command not found" | Install Node.js (section 2), then **close and reopen** the terminal. On Windows, restarting the computer sometimes helps. |
| Windows PowerShell: "running scripts is disabled on this system" | Run this once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` and answer Y. Or use Command Prompt (`cmd`) instead. |
| `npm install` fails with a network error | Check your internet connection or proxy, then run it again. |
| Vite says the Node version is too old | Install the current LTS from nodejs.org. |
| "Port 5173 is already in use" | Another `npm run dev` is still running. Find that terminal and press Ctrl+C, or close it. |
| "Port 5174 is already in use" | `npm run dev:auth` and `npm run dev:tutor` share port 5174: run only one at a time. |
| A browser test says `Cannot find module 'playwright'` | `npm install --no-save playwright` (section 7.2). |
| A browser test says the browser "Executable doesn't exist" | `npx playwright install chromium` |
| A browser test says `ERR_CONNECTION_REFUSED` | The server it needs is not running. See the "Needs" column in section 7. |
| `npm run test:e2e:v3` fails at the tutor check | Rename `.env.local` (it connects the AI tutor) and restart `npm run dev`. |
| The Tutor page says "cannot be reached" | The tutor server is not running, or `VITE_TUTOR_ENDPOINT` is wrong. Open `http://localhost:8787/health`: it should show `"ok":true`. |
| The Tutor page says the server "has no AI key" | `ANTHROPIC_API_KEY` is missing from `server/.env`. Restart `npm start` after editing it. |
| The Tutor page says "not allowed to use the tutor server" | Add the app's address to `TUTOR_ALLOWED_ORIGINS` in `server/.env` and restart the server. |
| Uzbek text appears in English for a moment | The Uzbek language files load the first time you switch; it fills in a moment later. |
| I want to start over as a new student | Use a private/incognito window, or Settings → Reset all progress (keeps your name and settings). Export a backup first if you want to keep your progress. |

## 11. Cheat sheet

Run these in the project folder unless noted.

| Command | What it does | Address |
| --- | --- | --- |
| `npm install` | Install the libraries (once) | |
| `npm run dev` | Run the app for development | http://localhost:5173 |
| `npm run build` | Make the production version in `dist` | |
| `npm run preview` | Serve the production version | http://localhost:4173 |
| `npm run build:single` | Make `PhyLingo.html` | |
| `npm test` | Unit tests (165) | |
| `npm run typecheck` | Type check | |
| `npm run test:e2e` | Main browser test (88), needs `npm run dev` | |
| `npm run test:e2e:v3` | v3 browser test (25), needs `npm run dev` | |
| `npm run test:live` | Live league browser test (19), needs `npm run dev` | |
| `npm run test:pwa` | Offline test (7), needs `npm run preview` | |
| `npm run dev:auth` | Dev server for the sign-in test | http://localhost:5174 |
| `npm run test:auth` | Sign-in test (15), needs `npm run dev:auth` | |
| `npm run mock:model` | Stand-in model API for the tutor test | port 8799 |
| `npm run dev:tutor` | Dev server connected to a local tutor server | http://localhost:5174 |
| `npm run test:tutor` | Tutor page and Ask Piko test (19), needs four servers (7.8) | |
| `cd server` → `npm install` | Install the tutor server (once) | |
| `cd server` → `npm test` | Tutor server tests (7) | |
| `cd server` → `npm start` | Real tutor server, reads `server/.env` | http://localhost:8787 |
| `cd server` → `npm run start:mock` | Tutor server using the stand-in model API | http://localhost:8787 |
