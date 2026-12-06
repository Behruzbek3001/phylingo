/**
 * Piko's voice (v7).
 *
 * Sources, in order: the server voice for the language (ElevenLabs through /api/voice, keys stay on
 * the server), then a device voice in the same language, then none — in which case the text stays
 * on screen and the same localized message is shown in Settings and in the lesson.
 *
 * One speaker at a time. Every spoken line gets a token; anything that arrives for an older token
 * (late audio, a slow server response, a device-voice event) is ignored, so an old line can never
 * start. Playback stops when the learner changes step (the speaker unmounts), switches language,
 * turns voice off, hides the tab, scrolls the speaker out of view or leaves the page. Returning to
 * the tab never resumes by itself.
 *
 * Piko's mouth follows the actual playback: the loudness of the server audio (Web Audio analyser)
 * when it can be measured, word-boundary events of the device voice when the browser sends them,
 * and otherwise simple mouth shapes strictly between the device's speech-start and speech-end
 * events. The mouth is closed while audio loads, in the pauses between sentences, and at once on
 * stop, end or error.
 *
 * Pacing: lines are spoken sentence by sentence; sentences with formulas or units are a little
 * slower, units are read as words in the learner's language, and there is a short pause after a
 * question.
 */
import { useEffect, useSyncExternalStore } from 'react';
import { progressStore } from '../state/store';
import { mathToSpeech, proseToSpeech } from '../components/MathText';
import { setNarrating } from '../utils/sound';

export type NarrationState = 'idle' | 'playing' | 'paused';
/** Finer than the state: 'loading' while audio is fetched (Piko waits silently), 'gap' between sentences. */
export type NarrationPhase = 'idle' | 'loading' | 'speaking' | 'gap' | 'paused';

let phase: NarrationPhase = 'idle';
let owner: string | null = null;
let token = 0;
let caption = '';
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const stateOf = (p: NarrationPhase): NarrationState => (p === 'idle' ? 'idle' : p === 'paused' ? 'paused' : 'playing');
function setPhase(p: NarrationPhase, who: string | null = owner) {
  phase = p;
  owner = p === 'idle' ? null : who;
  if (p === 'idle') caption = '';
  if (p !== 'speaking') setMouth(0);
  setNarrating(p === 'speaking' || p === 'gap' || p === 'loading');
  emit();
}

// ───────────── mouth level (0 closed … 3 wide), on its own fast channel ─────────────
let mouth = 0;
const mouthListeners = new Set<() => void>();
function setMouth(m: number) {
  if (m === mouth) return;
  mouth = m;
  mouthListeners.forEach((l) => l());
}
/** Piko's mouth for one speaker: 0 when someone else (or no one) is speaking. */
export function useMouth(who: string): number {
  return useSyncExternalStore(
    (l) => {
      mouthListeners.add(l);
      return () => mouthListeners.delete(l);
    },
    () => (owner === who && phase === 'speaking' ? mouth : 0),
    () => 0,
  );
}

export const speechSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

/** A device voice for the language, or null when the device has none. The same one every time. */
const chosenVoice: Record<string, string> = {};
export function voiceFor(lang: string): SpeechSynthesisVoice | null {
  if (!speechSupported()) return null;
  const tag = lang === 'uz' ? 'uz' : 'en';
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(tag));
  if (!voices.length) return null;
  const kept = voices.find((v) => v.voiceURI === chosenVoice[tag]);
  if (kept) return kept;
  // A consistent identity: prefer a local voice, then a "natural"/"neural" one.
  const pick = voices.find((v) => v.localService && /natural|neural|enhanced|premium/i.test(v.name)) ?? voices.find((v) => v.localService) ?? voices[0];
  chosenVoice[tag] = pick.voiceURI;
  return pick;
}

/** Turns authored lesson text into speakable text (markup only; words are added per language at speak time). */
export function speakable(text: string): string {
  return text.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
}

/** A formula read with its variable meanings, in the learner's language. */
export const formulaSpeech = (expr: string, vars: { sym: string; meaning: string }[], lang: 'en' | 'uz' = 'en') => mathToSpeech(expr, Object.fromEntries(vars.map((v) => [v.sym, v.meaning])), lang);

// ───────────── Piko's server voice ─────────────
/** Bump when narration text changes, so cached audio is regenerated. */
const CONTENT_VERSION = '7';
let serverLangs: Promise<string[]> | null = null;
let ready: string[] = [];
let healthKnown = false;
export function pikoVoiceLanguages(): Promise<string[]> {
  if (typeof location === 'undefined' || !location.protocol.startsWith('http')) return Promise.resolve([]);
  serverLangs ??= fetch('/api/voice/health', { cache: 'no-store' })
    .then((r) => (r.ok && (r.headers.get('content-type') || '').includes('json') ? r.json() : { languages: [] }))
    .then((j: { languages?: string[] }) => (ready = Array.isArray(j.languages) ? j.languages : []))
    .catch(() => (ready = []))
    .finally(() => (healthKnown = true));
  return serverLangs;
}
export const pikoVoiceReady = (lang: string) => ready.includes(lang);

/** Where Piko's voice comes from for a language on this device. */
export type VoiceAvailability = 'server' | 'device' | 'none';
export function voiceAvailability(lang: string): VoiceAvailability {
  if (pikoVoiceReady(lang)) return 'server';
  if (speechSupported() && voiceFor(lang)) return 'device';
  return 'none';
}
/** The one message shown wherever Piko cannot be heard (Settings and lessons use the same text). */
export const VOICE_UNAVAILABLE = 'Piko’s voice is not available in this language on this device. Everything Piko says stays on screen as text.';

let audio: HTMLAudioElement | null = null;
let raf = 0;
let flap: ReturnType<typeof setInterval> | null = null;
let gapTimer: ReturnType<typeof setTimeout> | null = null;
/** Muted for this session (the mute button in a lesson): nothing plays until unmuted. */
let muted = false;
export const isMuted = () => muted;
export function setMuted(m: boolean) {
  muted = m;
  if (m) stop();
  emit();
}

// ───────────── sentence pacing ─────────────
interface Sentence {
  text: string;
  /** Contains a formula or a number with a unit: read a little slower. */
  math: boolean;
  question: boolean;
}
export function splitSentences(line: string, lang: string): Sentence[] {
  // A sentence ends at . ! or ? followed by a space or the end — never at a decimal point (2.5, 0.000250).
  const parts = line.split(/(?<=[.!?])\s+/);
  return parts
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      const math = /[=×÷√²³^Δ]|\d\s?(m\/s|kg|km|cm|mm|Hz|Pa|°C|Ω|N|J|W|V|A|K|m|s)\b/.test(p);
      return { text: proseToSpeech(p, lang === 'uz' ? 'uz' : 'en'), math, question: /\?\s*$/.test(p) };
    })
    .filter((s) => s.text.length > 0);
}
const gapAfter = (s: Sentence) => (s.question ? 700 : 260);

/**
 * The ONE gate every spoken line passes (v6). Piko only ever says deliberate, localized sentences:
 * never a translation key, markup, an object dump, a file name, a URL or a bare button label.
 */
export function spokenLine(text: unknown): string | null {
  if (typeof text !== 'string') return reject(text);
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length < 2 || t.length > 600) return reject(text);
  if (/[<>{}]|\[object |\bundefined\b|\bnull\b|https?:|www\.|\.(png|jpe?g|svg|webp|mp3|tsx?|json)\b/i.test(t)) return reject(text);
  if (/^[\w.-]+$/.test(t) && /[._]/.test(t)) return reject(text);
  return t;
}
function reject(text: unknown): null {
  if (import.meta.env?.DEV) console.warn('[narration] refused to speak:', text);
  return null;
}

/** Counts how many lines started playing (development checks of "spoken once"). */
let spokenCount = 0;
let lastSpoken: string[] = [];
let lastSource: VoiceAvailability | 'pending' = 'none';
export const narrationStats = () => ({ spoken: spokenCount, last: lastSpoken, phase, owner, mouth, source: lastSource, caption });

/** The current sentence for the speaker that owns the voice. */
export function useCaption(who: string): string {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => (owner === who ? caption : ''),
    () => '',
  );
}

/**
 * Speaks `parts` as `who`. Returns false when nothing can be heard (no voice for the language, or
 * nothing speakable) — the caller then shows the unavailable message.
 */
export function speak(parts: string[], who: string, lang: string): boolean {
  if (muted) return false;
  const chunks = parts.map(spokenLine).filter((x): x is string => !!x);
  if (!chunks.length) return false;
  spokenCount++;
  lastSpoken = chunks;
  stop();
  const my = ++token;
  const sentences = chunks.flatMap((c) => splitSentences(c, lang));
  if (!sentences.length) return false;
  // Before we know whether the server voice exists for this language, Piko waits silently.
  if (!healthKnown && typeof location !== 'undefined' && location.protocol.startsWith('http')) {
    lastSource = 'pending';
    setPhase('loading', who);
    void pikoVoiceLanguages().then(() => {
      if (token !== my) return;
      if (pikoVoiceReady(lang)) playServer(sentences, who, lang, my);
      else if (!speakDevice(sentences, who, lang, my)) setPhase('idle');
    });
    return true;
  }
  if (pikoVoiceReady(lang)) {
    playServer(sentences, who, lang, my);
    return true;
  }
  return speakDevice(sentences, who, lang, my);
}

// ───────────── server audio, mouth from loudness ─────────────
let ctx: AudioContext | null = null;
function analyserFor(a: HTMLAudioElement): AnalyserNode | null {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx ??= new AC();
    // A suspended context would silence the element, so only route audio through a running one.
    if (ctx.state !== 'running') {
      void ctx.resume();
      return null;
    }
    const src = ctx.createMediaElementSource(a);
    const an = ctx.createAnalyser();
    an.fftSize = 512;
    src.connect(an);
    an.connect(ctx.destination);
    return an;
  } catch {
    return null;
  }
}
function followLoudness(an: AnalyserNode, my: number) {
  const buf = new Uint8Array(an.fftSize);
  const tick = () => {
    if (token !== my) return;
    an.getByteTimeDomainData(buf);
    let sum = 0;
    for (const v of buf) sum += ((v - 128) / 128) ** 2;
    const rms = Math.sqrt(sum / buf.length);
    // Silence (pauses inside the audio) closes the mouth.
    setMouth(rms < 0.02 ? 0 : rms < 0.06 ? 1 : rms < 0.12 ? 2 : 3);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
}
/** Without a measurable signal: simple shapes, only while playback is confirmed running. */
function startFlap(my: number) {
  stopFlap();
  const pattern = [2, 1, 3, 1, 2, 0, 2, 3, 1, 0];
  let i = 0;
  flap = setInterval(() => {
    if (token !== my || phase !== 'speaking') return stopFlap();
    setMouth(pattern[i++ % pattern.length]);
  }, 110);
}
function stopFlap() {
  if (flap) clearInterval(flap);
  flap = null;
  cancelAnimationFrame(raf);
}

function playServer(sentences: Sentence[], who: string, lang: string, my: number) {
  lastSource = 'server';
  const st = progressStore.get().settings;
  let i = 0;
  const next = () => {
    if (token !== my) return;
    if (i >= sentences.length) return setPhase('idle');
    const s = sentences[i++];
    caption = s.text;
    setPhase('loading', who); // waits silently while this sentence's audio loads
    const a = new Audio(`/api/voice?lang=${lang}&v=${CONTENT_VERSION}-8b&text=${encodeURIComponent(s.text)}`);
    a.playbackRate = (st.narrationRate ?? 1) * (s.math ? 0.9 : 1);
    a.volume = st.narrationVolume ?? 1;
    audio = a;
    a.onplaying = () => {
      if (token !== my) return a.pause();
      setPhase('speaking', who);
      const an = analyserFor(a);
      if (an) followLoudness(an, my);
      else startFlap(my);
    };
    a.onended = () => {
      if (token !== my) return;
      stopFlap();
      setPhase('gap', who);
      gapTimer = setTimeout(next, gapAfter(s));
    };
    // The server voice failed (quota, network): finish this line with the device voice, if any.
    a.onerror = () => {
      if (token !== my) return;
      audio = null;
      stopFlap();
      if (!speakDevice(sentences.slice(i - 1), who, lang, my)) setPhase('idle');
    };
    void a.play().catch(() => a.onerror?.(new Event('error')));
  };
  next();
}

// ───────────── device voice, mouth from boundary / start-end events ─────────────
function speakDevice(sentences: Sentence[], who: string, lang: string, my: number): boolean {
  if (!speechSupported()) return false;
  const voice = voiceFor(lang);
  // Never read Uzbek text with an English voice.
  if (!voice) return false;
  lastSource = 'device';
  const st = progressStore.get().settings;
  const synth = window.speechSynthesis;
  synth.cancel();
  let i = 0;
  const next = () => {
    if (token !== my) return;
    if (i >= sentences.length) return setPhase('idle');
    const s = sentences[i++];
    caption = s.text;
    const u = new SpeechSynthesisUtterance(s.text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = (st.narrationRate ?? 1) * (s.math ? 0.88 : 1);
    u.volume = st.narrationVolume ?? 1;
    let sawBoundary = false;
    let boundaryClose: ReturnType<typeof setTimeout> | null = null;
    let fallback: ReturnType<typeof setTimeout> | null = null;
    u.onstart = () => {
      if (token !== my) return synth.cancel();
      setPhase('speaking', who);
      setMouth(2);
      // No word events within 350 ms: this browser has limited timing, use shapes between start and end.
      fallback = setTimeout(() => !sawBoundary && token === my && startFlap(my), 350);
    };
    u.onboundary = (e) => {
      if (token !== my || e.name === 'sentence') return;
      sawBoundary = true;
      stopFlap();
      setMouth([2, 3, 1][Math.floor(Math.random() * 3)]);
      if (boundaryClose) clearTimeout(boundaryClose);
      boundaryClose = setTimeout(() => token === my && setMouth(1), 140);
    };
    const done = (ok: boolean) => {
      if (fallback) clearTimeout(fallback);
      if (boundaryClose) clearTimeout(boundaryClose);
      stopFlap();
      if (token !== my) return;
      if (!ok) return setPhase('idle');
      setPhase('gap', who);
      gapTimer = setTimeout(next, gapAfter(s));
    };
    u.onend = () => done(true);
    u.onerror = (e) => done(e.error === 'interrupted' || e.error === 'canceled' ? false : false);
    setPhase('loading', who);
    synth.speak(u);
  };
  next();
  return true;
}

export function pause() {
  if (phase === 'idle' || phase === 'paused') return;
  if (audio) audio.pause();
  else if (speechSupported()) window.speechSynthesis.pause();
  stopFlap();
  setPhase('paused');
}
export function resume() {
  if (phase !== 'paused') return;
  if (audio) void audio.play();
  else if (speechSupported()) window.speechSynthesis.resume();
  setPhase('speaking');
  startFlap(token);
}

/** Stops narration at once (or only `who`'s), cancels pending audio and closes the mouth. */
export function stop(who?: string) {
  if (who && owner !== who) return;
  token++;
  stopFlap();
  if (gapTimer) clearTimeout(gapTimer);
  gapTimer = null;
  if (audio) {
    audio.onended = null;
    audio.onerror = null;
    audio.onplaying = null;
    audio.pause();
    audio.removeAttribute('src');
    audio = null;
  }
  if (speechSupported()) window.speechSynthesis.cancel();
  if (phase !== 'idle') setPhase('idle');
  else setMouth(0);
}

// ───────────── global stop rules ─────────────
if (typeof document !== 'undefined') {
  // A hidden tab stops Piko; coming back needs a new tap.
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && stop());
  window.addEventListener('pagehide', () => stop());
  // Language switch or voice turned off: stop at once.
  let lastLang = progressStore.get().settings.language;
  let lastMode = progressStore.get().settings.narrationMode;
  progressStore.subscribe(() => {
    const st = progressStore.get().settings;
    if (st.language !== lastLang || (st.narrationMode === 'off' && lastMode !== 'off')) stop();
    lastLang = st.language;
    lastMode = st.narrationMode;
  });
}

/** Guided mode only: speaks once each time `key` changes. Never in Off or Tap-to-listen modes. */
export function useGuidedSpeech(key: string | null, parts: string[], lang: string) {
  const mode = progressStore.get().settings.narrationMode;
  useEffect(() => {
    if (!key || mode !== 'guided' || muted) return;
    // A short pause first, so the screen (and Piko's face) is shown before the first word.
    const id = setTimeout(() => speak(parts, key, lang), 450);
    return () => {
      clearTimeout(id);
      stop(key);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, mode, lang]);
}

/** The narration state for one speaker; other speakers see "idle". Unmounting stops it. */
export function useNarration(who: string): NarrationState {
  const s = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => (owner === who ? stateOf(phase) : 'idle'),
    () => 'idle' as NarrationState,
  );
  useEffect(() => () => stop(who), [who]);
  return s;
}
/** The finer phase for one speaker (loading / speaking / gap). */
export function usePhase(who: string): NarrationPhase {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => (owner === who ? phase : 'idle'),
    () => 'idle' as NarrationPhase,
  );
}
