import { useEffect, useRef, useState } from 'react';
import { SlidersHorizontal, Square, Volume2 } from 'lucide-react';
import { Piko, type PikoMood, type PikoPose } from './Piko';
import { VOICE_UNAVAILABLE, pikoVoiceLanguages, speak, speechSupported, stop, useCaption, useMouth, useNarration, usePhase, voiceAvailability } from '../services/narration';
import { actions, useProgress } from '../state/store';
import { useLang, useT } from '../i18n';

export const prefersReduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * v7: THE speaking surface. Wherever Piko talks — a lesson opening, an explanation, a hint, a
 * clue, a lab, an Olympiad hint — the learner sees Piko's face with a caption bubble whose tail
 * points at the mouth. The mouth moves with the actual playback (services/narration.ts). Controls
 * are the same everywhere: Listen / Replay, Stop, and speed and volume. In reduced motion Piko is
 * a still portrait with a "Speaking" indicator. With voice Off, the caption is all there is.
 *
 *   text      what the bubble shows (always visible). Without it the bubble shows the sentence
 *             being spoken, and nothing when silent (for a speaker next to text already on screen).
 *   lines     what Piko says; defaults to `text`.
 *   id        the speaker; Guided mode plays the same id (useGuidedSpeech) so the face moves.
 */
export function PikoSpeaker({
  id,
  text,
  lines,
  mood = 'encouraging',
  pose = 'none',
  size = 56,
  compact,
  className = '',
  showAvailability = false,
  face = true,
  autoPlay = false,
}: {
  id: string;
  text?: string;
  lines?: string[];
  mood?: PikoMood;
  pose?: PikoPose;
  size?: number;
  compact?: boolean;
  className?: string;
  /** Lessons and Settings say up front when no voice exists; elsewhere only after a Listen attempt. */
  showAvailability?: boolean;
  /** False when Piko's face is drawn elsewhere (a lesson opening's picture); the bubble's tail then points up. */
  face?: boolean;
  /** v8: speak on its own once per visit (when voice is on). Browsers block sound until the first tap, so it waits for one if needed. */
  autoPlay?: boolean;
}) {
  const t = useT();
  const lang = useLang();
  const s = useProgress();
  const state = useNarration(id);
  const phase = usePhase(id);
  const mouth = useMouth(id);
  const current = useCaption(id);
  const root = useRef<HTMLDivElement>(null);
  const [tuning, setTuning] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [, setKnown] = useState(0);
  const on = s.settings.narrationMode !== 'off';
  const reduced = s.settings.reducedMotion || prefersReduced();
  const say = lines ?? (text ? [text] : []);
  const active = state !== 'idle';

  // Learn which voices exist (server and device) so the availability message is right.
  useEffect(() => {
    void pikoVoiceLanguages().then(() => setKnown((n) => n + 1));
    if (!speechSupported()) return;
    const update = () => setKnown((n) => n + 1);
    window.speechSynthesis.addEventListener?.('voiceschanged', update);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', update);
  }, []);
  // Scrolled out of view: stop.
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && stop(id), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [id]);

  // v8: auto-play once per browser session, after the first tap if the browser needs one.
  useEffect(() => {
    if (!autoPlay || !on || !say.length) return;
    const key = `phylingo:autoplayed:${id}`;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {}
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      cleanup();
      try {
        sessionStorage.setItem(key, '1');
      } catch {}
      speak(say, id, lang);
    };
    const events = ['pointerdown', 'keydown'] as const;
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, go, true));
    const activated = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation?.hasBeenActive;
    const timer = window.setTimeout(() => (activated ? go() : events.forEach((e) => window.addEventListener(e, go, { capture: true, once: true }))), 600);
    return () => {
      window.clearTimeout(timer);
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, on, id, lang]);

  const availability = voiceAvailability(lang);
  const bubble = text ?? (active ? current : '');
  const speakingNow = phase === 'speaking';
  const play = () => {
    setUnavailable(false);
    if (!speak(say, id, lang)) setUnavailable(true);
  };

  return (
    <div ref={root} className={`piko-speaker ${compact ? 'compact' : ''} ${active ? 'active' : ''} ${face ? '' : 'tail-up'} ${className}`} data-piko-speaker={id} data-phase={phase} data-mouth={mouth} style={{ ['--mouth-y' as string]: `${Math.round(size * 0.555)}px` }}>
      {face && (
        <span className="piko-speaker-face" aria-hidden="true">
          <Piko mood={mood} pose={pose} size={size} mouth={reduced ? undefined : active ? mouth : 0} />
          {reduced && speakingNow && <span className="piko-speaking-dot" />}
        </span>
      )}
      <div className="piko-speaker-main">
        {(bubble || (active && phase === 'loading')) && (
          <p className="piko-bubble-text" aria-live="polite">
            {bubble || <span className="muted">…</span>}
          </p>
        )}
        {on && (
          <div className="piko-speaker-controls">
            {active ? (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => stop(id)} aria-label={t('Stop Piko')}>
                <Square size={14} /> {t('Stop')}
              </button>
            ) : showAvailability && availability === 'none' && pikoVoiceLanguagesKnown() ? null : (
              <button type="button" className="btn btn-ghost btn-sm" onClick={play} disabled={!say.length} aria-label={state === 'idle' && phase === 'idle' ? t('Listen to Piko') : t('Replay what Piko said')}>
                <Volume2 size={16} /> {t('Listen')}
              </button>
            )}
            {reduced && speakingNow && <span className="tiny muted">{t('Piko is speaking')}</span>}
            {availability !== 'none' && (
              <button type="button" className="icon-btn piko-tune" onClick={() => setTuning((v) => !v)} aria-expanded={tuning} aria-label={t('Speed and volume')}>
                <SlidersHorizontal size={15} />
              </button>
            )}
          </div>
        )}
        {on && tuning && (
          <div className="piko-tune-panel">
            <label className="small">
              {t('Speed')}
              <input type="range" min={0.5} max={2} step={0.1} value={s.settings.narrationRate} onChange={(e) => actions.updateSettings({ narrationRate: Number(e.target.value) })} />
              <span className="mono tiny">{s.settings.narrationRate.toFixed(2)}×</span>
            </label>
            <label className="small">
              {t('Volume')}
              <input type="range" min={0} max={1} step={0.1} value={s.settings.narrationVolume} onChange={(e) => actions.updateSettings({ narrationVolume: Number(e.target.value) })} />
              <span className="mono tiny">{Math.round(s.settings.narrationVolume * 100)}%</span>
            </label>
          </div>
        )}
        {on && (unavailable || (showAvailability && availability === 'none' && pikoVoiceLanguagesKnown())) && (
          <p className="tiny muted piko-unavailable" data-voice="unavailable">
            {t(VOICE_UNAVAILABLE)}
          </p>
        )}
      </div>
    </div>
  );
}

/** True once we know whether the server voice exists (before that, Listen is offered). */
let known = false;
void (typeof location !== 'undefined' && location.protocol.startsWith('http') ? pikoVoiceLanguages().then(() => (known = true)) : Promise.resolve((known = true)));
const pikoVoiceLanguagesKnown = () => known;

/** v6 name, kept: a caption Piko says (hint, clue). */
export function PikoCaption({ id, lines, mood = 'thinking', pose = 'chin' }: { id: string; lines: string[]; mood?: PikoMood; pose?: PikoPose }) {
  return <PikoSpeaker id={id} text={lines.join(' ')} lines={lines} mood={mood} pose={pose} size={52} />;
}
