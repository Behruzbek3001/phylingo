import { progressStore } from '../state/store';

/**
 * Short sound effects, synthesised in the browser (no audio files, nothing copied from other apps).
 * They respect the Sound effects setting and its volume, stay quiet while narration is speaking,
 * and do nothing when the browser has not allowed audio yet (autoplay rules).
 */
let ctx: AudioContext | null = null;
/** Set by the narrator so effects never talk over it. */
let narrating = false;
export const setNarrating = (v: boolean) => {
  narrating = v;
};

type Note = [freq: number, at: number, dur: number];

function play(notes: Note[], type: OscillatorType = 'sine', level = 0.12) {
  const st = progressStore.get().settings;
  if (!st.sound || narrating) return;
  const volume = Math.max(0, Math.min(1, st.soundVolume ?? 0.7));
  if (volume === 0) return;
  try {
    ctx ??= new AudioContext();
    // Browsers keep audio suspended until the user interacts with the page; skip quietly until then.
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
    const t0 = ctx.currentTime + 0.01;
    for (const [f, at, dur] of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = f;
      const start = t0 + at;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(level * volume + 0.0001, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    }
  } catch {
    /* audio unavailable */
  }
}

const seq = (freqs: number[], gap: number, dur: number): Note[] => freqs.map((f, i) => [f, i * gap, dur]);

export const sounds = {
  correct: () => play(seq([660, 880], 0.09, 0.16)),
  wrong: () => play(seq([220, 180], 0.1, 0.2), 'triangle'),
  complete: () => play(seq([523, 659, 784, 1047], 0.11, 0.22)),
  xp: () => play(seq([988, 1319], 0.06, 0.1), 'sine', 0.08),
  levelUp: () => play([...seq([392, 523, 659, 784], 0.09, 0.18), [1047, 0.38, 0.45]], 'triangle'),
  battleStart: () => play(seq([330, 440, 330, 660], 0.12, 0.14), 'square', 0.05),
  battleWin: () => play([...seq([523, 659, 784], 0.1, 0.18), [1047, 0.32, 0.5], [784, 0.32, 0.5]]),
  battleLose: () => play(seq([392, 330, 262], 0.16, 0.3), 'triangle', 0.09),
  measure: () => play([[1200, 0, 0.05], [1600, 0.05, 0.06]], 'square', 0.04),
  tap: () => play([[440, 0, 0.05]]),
};
