# Piko's voice (ElevenLabs): setup and pilot

Piko's voice is implemented and tested against a stand-in, but **switched off**. No audio has been
generated and no credits spent. It turns on only when you add the settings below in Vercel.

## How it works

- The app never holds the API key. It asks `/api/voice?lang=en&v=5&text=…` for one line of
  **authored lesson text**. The server (`lib/voice.mjs`) calls ElevenLabs, and the CDN keeps the
  MP3 for a year: the address includes language, content version and text, and the cache key
  also covers the voice. The Redis database keeps a second copy when it is connected. A line is
  paid for once, not once per student.
- The server refuses text that is longer than 600 characters, contains `@`, a web address or
  markup. The app sends only lesson, question and lab text: never a student's name, answers or
  anything typed. A browser test checks this.
- A daily character guard (default 20,000 new characters) stops new generation. Lines already
  cached keep playing.
- With no key, no voice for the language, an exhausted quota or a network error, the app uses the
  device's own voice where there is one. Otherwise it shows text only. Every word is always on
  screen as well.

## Settings (Vercel → Project → Settings → Environment Variables)

| Name | Value |
|---|---|
| `ELEVENLABS_API_KEY` | your key — mark it **Sensitive** |
| `ELEVENLABS_VOICE_ID_EN` | the English Piko voice ID |
| `ELEVENLABS_VOICE_ID_UZ` | the Uzbek Piko voice ID (can stay empty) |
| `ELEVENLABS_ENABLED_LANGS` | `en` for now; `en,uz` only after the Uzbek pilot passes |
| `ELEVENLABS_MODEL` | optional; default `eleven_multilingual_v2` |
| `ELEVENLABS_DAILY_CHAR_LIMIT` | optional; default `20000` |

Redeploy after adding them. `GET /api/voice/health` then returns `{"languages":["en"]}`.

## Designing the voice

Use your voice-design brief unchanged. It is the reference for the character:

> Piko is a friendly young-adult science guide with a warm, clear, lightly playful voice. Speak as if
> you and one student have just noticed something surprising together. Begin a mystery with quiet
> excitement. Emphasize one revealing detail, ask a genuine question, and leave a little silence for
> thought. During calculations, slow down and pronounce negative signs, quantities, and units
> distinctly. When a student makes a mistake, sound calm and interested in their reasoning. In a lab,
> give one short instruction at a time, then let the student explore. Keep the delivery natural and
> comfortable to hear every day.

Design it in ElevenLabs (Voice Design), save it, and copy its voice ID into the settings above. Do
this for Uzbek separately and check that the voice speaks Uzbek natively.

## Pilot before switching a language on (no bulk generation)

Generate only these lines first and listen to each:

1. Opening question: *"You start 15 metres east of a marker and finish 25 metres west of it.
   Which way would your displacement arrow point?"*
2. Calculation, read from the formula: *"Change in x equals x final minus x initial. Change in x
   equals minus 25 metres minus 15 metres. Change in x equals minus 40 metres."* Both minus signs
   and the units must be clear.
3. Mistake clue: *"The size, 40 m, is right. Now check the direction: the car finished on the
   negative side of where it started."*
4. Lab instruction: *"Reveal the arrow and read Δx. Move the markers and watch Δx change."*
5. Numbers and units: *"9.8 metres per second squared"*, *"6.63 times 10 to the power minus 34"*,
   *"0.025 seconds"*.
6. Uzbek (before enabling `uz`): the Uzbek versions of 1–4 from the lesson, plus native sentences
   with oʻ, gʻ, sh, ch and numbers ("minus qirq metr").

Pass criteria: every sign, number and unit is audible; the tone matches the brief; Uzbek sounds
native, not an English voice reading Latin letters. The cost of the pilot is a few hundred
characters. Bulk pre-generation is not needed: lines are generated the first time a student plays
them and are cached afterwards. If you do want to pre-generate, do it only after the pilot passes,
and with your approval.
