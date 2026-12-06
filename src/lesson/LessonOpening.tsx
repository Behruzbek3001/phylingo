import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Lightbulb, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Piko } from '../components/Piko';
import { PikoSpeaker, prefersReduced } from '../components/PikoCaption';
import { lessonOpening } from '../data/openings';
import { useCaption, useMouth, useNarration, useGuidedSpeech, stop } from '../services/narration';
import { useProgress } from '../state/store';
import { useLang, useT } from '../i18n';

const PRED_KEY = (id: string) => `phylingo:prediction:${id}`;
const readPrediction = (id: string) => {
  try {
    return localStorage.getItem(PRED_KEY(id)) ?? '';
  } catch {
    return '';
  }
};
const writePrediction = (id: string, v: string) => {
  try {
    if (v.trim()) localStorage.setItem(PRED_KEY(id), v.slice(0, 300));
    else localStorage.removeItem(PRED_KEY(id));
  } catch {
    /* private mode: the guess just isn't remembered */
  }
};
/** The learner's own guess for a lesson, shown again on the lesson's first step. */
export const savedPrediction = readPrediction;

/**
 * v7 lesson opening: a large real-world picture, Piko standing in it and pointing at one detail,
 * two sentences about the picture and one prediction question. "Start the lesson" enters the
 * activity; with saved work the button resumes at the saved step instead. The lesson's first step
 * offers "Watch the opening again".
 */
export function LessonOpening({ lessonId, title, resume, onStart }: { lessonId: string; title: string; resume?: { step: number; of: number }; onStart: () => void }) {
  const t = useT();
  const lang = useLang();
  const s = useProgress();
  const opening = lessonOpening(lessonId);
  const speakerId = `opening:${lessonId}:${lang}`;
  const figure = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [guess, setGuess] = useState(() => readPrediction(lessonId));
  const active = useNarration(speakerId) !== 'idle';
  const mouth = useMouth(speakerId);
  const reduced = s.settings.reducedMotion || prefersReduced();
  const explanation = opening ? t(opening.scene.explanation) : '';
  const prediction = opening ? t(opening.prediction) : '';
  // v8: Piko tours the picture: one short line per detail, then the prediction.
  const tour = opening?.scene.tour.length ? opening.scene.tour : opening ? [{ ...opening.scene.point, line: opening.scene.explanation }] : [];
  const lines = tour.map((x) => t(x.line));
  useGuidedSpeech(opening ? speakerId : null, [...lines, prediction], lang);
  const [stopIdx, setStopIdx] = useState(0);
  const [moving, setMoving] = useState(false);
  const [auto, setAuto] = useState(true);
  const caption = useCaption(speakerId);
  // While Piko speaks, it walks to the detail whose line it is saying.
  useEffect(() => {
    if (!caption) return;
    const i = lines.findIndex((l) => l.trim() === caption.trim() || caption.trim().startsWith(l.trim().slice(0, 24)));
    if (i >= 0) setStopIdx(i);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [caption]);
  // Without speech, the tour moves on by itself every few seconds (until the student takes over).
  useEffect(() => {
    if (!auto || active || reduced || tour.length < 2) return;
    const id = setTimeout(() => setStopIdx((i) => (i + 1 < tour.length ? i + 1 : i)), 3800);
    return () => clearTimeout(id);
  }, [auto, active, reduced, stopIdx, tour.length]);
  // Hide the pointer while Piko is walking, so it never points at the wrong thing.
  useEffect(() => {
    if (reduced) return;
    setMoving(true);
    const id = setTimeout(() => setMoving(false), 650);
    return () => clearTimeout(id);
  }, [stopIdx, reduced]);

  useLayoutEffect(() => {
    const el = figure.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // Leaving the opening ends Piko's line.
  useEffect(() => () => stop(speakerId), [speakerId]);

  if (!opening) return null;
  const start = () => {
    writePrediction(lessonId, guess);
    stop(speakerId);
    onStart();
  };

  // Piko walks next to the current detail (on the side with more room) and points at it.
  const { x, y } = tour[Math.min(stopIdx, tour.length - 1)];
  const flip = x < 50;
  const h = (width * 9) / 16;
  const size = Math.round(Math.max(80, Math.min(128, width * 0.17)));
  const tx = (x / 100) * width;
  const ty = (y / 100) * h;
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const pikoLeft = clamp(flip ? tx + size * 0.45 : tx - size * 1.45, 6, width - size - 6);
  const pikoTop = clamp(ty - size * 0.5 + size * 0.25, 4, h - size - 2);
  const tip = { x: pikoLeft + (flip ? 4 : 116) * (size / 120), y: pikoTop + 60 * (size / 120) };
  const target = { x: tx, y: ty };
  // Stop the pointer line just short of the marker ring.
  const dx = target.x - tip.x;
  const dy = target.y - tip.y;
  const len = Math.hypot(dx, dy) || 1;
  const end = { x: target.x - (dx / len) * 16, y: target.y - (dy / len) * 16 };
  const img = opening.image;

  return (
    <div className="lesson-opening" data-lesson-opening={lessonId}>
      <div className="lesson-opening-top row" style={{ justifyContent: 'space-between', gap: 8 }}>
        <span className="eyebrow">{t('Lesson opening')}</span>
        <Link to="/" className="icon-btn" aria-label={t('Close')}>
          <X size={20} />
        </Link>
      </div>
      <h1 className="lesson-opening-title">{t(title)}</h1>
      <div ref={figure} className="lesson-opening-figure" style={{ ['--tail-x' as string]: flip ? 'calc(100% - 60px)' : '48px' }}>
        <img src={img.src} srcSet={`${img.small} 600w, ${img.src} 1200w`} sizes="(max-width: 760px) 100vw, 760px" width={1200} height={675} alt={t(img.alt)} decoding="async" />
        {width > 0 && (
          <>
            <svg className={`lesson-opening-pointer ${moving ? 'hidden' : ''}`} viewBox={`0 0 ${width} ${h}`} width={width} height={h} aria-hidden="true">
              <line x1={tip.x} y1={tip.y} x2={end.x} y2={end.y} />
            </svg>
            {tour.map((p, i) => (
              <span key={i} className={`lesson-opening-marker ${i === stopIdx ? 'current' : i < stopIdx ? 'seen' : 'later'} ${reduced || moving ? '' : 'pulse'}`} style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-hidden="true" />
            ))}
            <span className={`lesson-opening-piko ${moving ? 'walking' : ''}`} style={{ left: pikoLeft, top: pikoTop }} aria-hidden="true" data-stop={stopIdx}>
              <Piko mood="encouraging" pose="point" flip={flip} size={size} mouth={reduced ? undefined : active ? mouth : 0} />
            </span>
            <span className="lesson-opening-stopline" aria-live="polite" data-stop-line>
              {lines[stopIdx]}
            </span>
          </>
        )}
        <p className="sr-only">{t('Piko is pointing at {detail}.', { detail: t(opening.scene.detail) })}</p>
      </div>
      {tour.length > 1 && (
        <div className="lesson-opening-tour row-wrap" role="group" aria-label={t('Piko’s tour of the picture')} data-tour>
          <button type="button" className="btn btn-ghost btn-sm" disabled={stopIdx === 0} onClick={() => (setAuto(false), setStopIdx(stopIdx - 1))} aria-label={t('Previous detail')}>
            <ChevronLeft size={16} />
          </button>
          {tour.map((_, i) => (
            <button key={i} type="button" className={`tour-dot ${i === stopIdx ? 'on' : ''}`} aria-label={t('Detail {n} of {of}', { n: i + 1, of: tour.length })} aria-pressed={i === stopIdx} onClick={() => (setAuto(false), setStopIdx(i))} />
          ))}
          <button type="button" className="btn btn-ghost btn-sm" disabled={stopIdx === tour.length - 1} onClick={() => (setAuto(false), setStopIdx(stopIdx + 1))} aria-label={t('Next detail')} data-tour-next>
            <ChevronRight size={16} />
          </button>
        </div>
      )}
      <PikoSpeaker id={speakerId} text={explanation} lines={[...lines, prediction]} face={false} pose="point" showAvailability className={flip ? 'tail-right' : ''} />
      <div className="card lesson-opening-predict">
        <div className="eyebrow row" style={{ gap: 6 }}>
          <Lightbulb size={14} /> {t('Predict first')}
        </div>
        <p className="lesson-opening-question">{prediction}</p>
        <label className="small muted" htmlFor={`guess-${lessonId}`}>
          {t('Your prediction (optional)')}
        </label>
        <input id={`guess-${lessonId}`} className="input" value={guess} maxLength={300} onChange={(e) => setGuess(e.target.value)} placeholder={t('Write what you think will happen…')} />
        <p className="tiny muted" style={{ margin: 0 }}>
          {t('You will check it in the lesson.')}
        </p>
      </div>
      <div className="lesson-opening-actions">
        <button type="button" className="btn btn-primary btn-lg" onClick={start} autoFocus data-opening-start>
          {resume ? t('Resume at step {n} of {of}', { n: resume.step, of: resume.of }) : t('Start the lesson')} <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
