import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Piko — PhyLingo's mascot. A small floating robot with one orbiting particle ring, drawn entirely
 * in SVG so it is sharp at any size and needs no image files. Piko is the product's voice, never
 * the student's avatar.
 *
 * Shape language: a rounded capsule body, a dark visor with two "digital" eyes, a short antenna
 * with a yellow tip, and a tilted orbit ring — the silhouette stays readable down to about 24 px.
 */
export type PikoMood = 'idle' | 'happy' | 'celebrating' | 'thinking' | 'confused' | 'encouraging' | 'learning' | 'excited';
/**
 * v7 poses: the same Piko (face, capsule body, ring, colours) with different gestures and props.
 *   wave · point · map (unfolded course map) · goggles (lab) · tool (measuring tape) · lean (asks
 *   for a prediction) · chin (thoughtful) · flags (two friends' flags) · stopwatch · notebook
 *   (quiet coach) · nod · cheer · flag (raised flag)
 */
export type PikoPose = 'none' | 'wave' | 'point' | 'map' | 'goggles' | 'tool' | 'lean' | 'chin' | 'flags' | 'stopwatch' | 'notebook' | 'nod' | 'cheer' | 'flag';

// Fixed brand colours: Piko looks the same in the light and the dark theme.
const C = { body: '#0f766e', bodyLight: '#14b8a6', bodyDark: '#0b5c56', visor: '#0b1f3a', eye: '#99f6e4', ring: '#5eead4', yellow: '#fbbf24', cream: '#fdf6e3' };

/** v7: Piko in named colours (avatars). Only the body, its light and dark shades and the ring change. */
export const PIKO_TINTS = {
  teal: { name: 'Teal', body: '#0f766e', bodyLight: '#14b8a6', bodyDark: '#0b5c56', ring: '#5eead4' },
  coral: { name: 'Coral', body: '#e0533d', bodyLight: '#fb8f6e', bodyDark: '#a83521', ring: '#fdba9f' },
  indigo: { name: 'Indigo', body: '#4338ca', bodyLight: '#6366f1', bodyDark: '#312e81', ring: '#a5b4fc' },
  amber: { name: 'Amber', body: '#d97706', bodyLight: '#f59e0b', bodyDark: '#92400e', ring: '#fcd34d' },
  violet: { name: 'Violet', body: '#7c3aed', bodyLight: '#a78bfa', bodyDark: '#5b21b6', ring: '#c4b5fd' },
  rose: { name: 'Rose', body: '#db2777', bodyLight: '#f472b6', bodyDark: '#9d174d', ring: '#fbcfe8' },
  sky: { name: 'Sky blue', body: '#0284c7', bodyLight: '#38bdf8', bodyDark: '#075985', ring: '#bae6fd' },
  forest: { name: 'Forest green', body: '#15803d', bodyLight: '#22c55e', bodyDark: '#14532d', ring: '#86efac' },
} as const;
export type PikoTint = keyof typeof PIKO_TINTS;
type Palette = typeof C;
const PaletteCtx = createContext<Palette>(C);

// ───────── v9: Piko's eyes follow the pointer ─────────
// One shared pointer listener for every Piko on the page, throttled to one update per frame.
type GazeListener = (x: number, y: number, inside: boolean) => void;
const gazeListeners = new Set<GazeListener>();
let gazeFrame = 0;
let gazeLast: { x: number; y: number; inside: boolean } = { x: 0, y: 0, inside: false };
function emitGaze() {
  gazeFrame = 0;
  for (const l of gazeListeners) l(gazeLast.x, gazeLast.y, gazeLast.inside);
}
function onPointer(e: PointerEvent) {
  gazeLast = { x: e.clientX, y: e.clientY, inside: true };
  if (!gazeFrame) gazeFrame = requestAnimationFrame(emitGaze);
}
function onLeave() {
  gazeLast = { ...gazeLast, inside: false };
  if (!gazeFrame) gazeFrame = requestAnimationFrame(emitGaze);
}
function subscribeGaze(l: GazeListener) {
  if (!gazeListeners.size && typeof window !== 'undefined') {
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
  }
  gazeListeners.add(l);
  if (gazeLast.inside) l(gazeLast.x, gazeLast.y, true);
  return () => {
    gazeListeners.delete(l);
    if (!gazeListeners.size && typeof window !== 'undefined') {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
    }
  };
}
/** How far (in Piko's 120-unit drawing) the eyes may move inside the visor. */
export const GAZE_MAX = { x: 3.6, y: 3 };
/** Eye offset for a pointer at (px, py) and a Piko whose face centre is at (cx, cy), all in screen pixels. */
export function gazeOffset(px: number, py: number, cx: number, cy: number, scale: number): { x: number; y: number } {
  const dx = px - cx;
  const dy = py - cy;
  const d = Math.hypot(dx, dy);
  if (d < 1) return { x: 0, y: 0 };
  // Full deflection once the pointer is about two face-widths away; gentler when it is close.
  const reach = Math.min(1, d / (60 * scale + 40));
  const x = (dx / d) * GAZE_MAX.x * reach;
  const y = (dy / d) * GAZE_MAX.y * reach;
  return { x: Math.round(x * 4) / 4, y: Math.round(y * 4) / 4 };
}
function useGaze(enabled: boolean) {
  const ref = useRef<SVGSVGElement>(null);
  const [off, setOff] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (!enabled) return;
    return subscribeGaze((px, py, inside) => {
      const el = ref.current;
      if (!el || !inside) {
        setOff((o) => (o.x || o.y ? { x: 0, y: 0 } : o));
        return;
      }
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      // The face (visor) sits at about (60, 58) of the 120 × 120 drawing.
      const next = gazeOffset(px, py, r.left + r.width * 0.5, r.top + r.height * 0.48, r.width / 120);
      setOff((o) => (o.x === next.x && o.y === next.y ? o : next));
    });
  }, [enabled]);
  return { ref, off };
}

function Eyes({ mood }: { mood: PikoMood }) {
  const stroke = { stroke: C.eye, strokeWidth: 3.6, strokeLinecap: 'round' as const, fill: 'none' };
  switch (mood) {
    case 'happy':
    case 'celebrating':
      // closed, smiling eyes
      return (
        <g>
          <path d="M45 58 q5 -7 10 0" {...stroke} />
          <path d="M65 58 q5 -7 10 0" {...stroke} />
        </g>
      );
    case 'excited':
      return (
        <g>
          <circle cx="50" cy="56" r="6" fill={C.eye} />
          <circle cx="70" cy="56" r="6" fill={C.eye} />
          <circle cx="52" cy="54" r="2" fill={C.visor} />
          <circle cx="72" cy="54" r="2" fill={C.visor} />
        </g>
      );
    case 'thinking':
      // looking up and to the side
      return (
        <g>
          <rect x="47" y="50" width="6" height="9" rx="3" fill={C.eye} />
          <rect x="67" y="50" width="6" height="9" rx="3" fill={C.eye} />
          <path d="M44 47 h11" {...stroke} strokeWidth={2.6} />
        </g>
      );
    case 'confused':
      // one eye wide, one narrowed
      return (
        <g>
          <circle cx="50" cy="56" r="5.5" fill={C.eye} />
          <path d="M65 57 h10" {...stroke} />
          <path d="M64 49 l10 -3" {...stroke} strokeWidth={2.6} />
        </g>
      );
    case 'learning':
      // looking down at the tablet
      return (
        <g>
          <rect x="47" y="56" width="6" height="8" rx="3" fill={C.eye} />
          <rect x="67" y="56" width="6" height="8" rx="3" fill={C.eye} />
        </g>
      );
    case 'encouraging':
      // a wink
      return (
        <g>
          <rect x="47" y="51" width="6" height="11" rx="3" fill={C.eye} />
          <path d="M65 58 q5 -6 10 0" {...stroke} />
        </g>
      );
    default:
      return (
        <g className="piko-blink">
          <rect x="47" y="51" width="6" height="11" rx="3" fill={C.eye} />
          <rect x="67" y="51" width="6" height="11" rx="3" fill={C.eye} />
        </g>
      );
  }
}

/** Speaking mouth: 0 closed … 3 wide open, drawn on the visor itself. */
function SpeakingMouth({ open }: { open: number }) {
  if (open <= 0) return <path d="M55 66.5 q5 1.6 10 0" stroke={C.eye} strokeWidth={2.4} strokeLinecap="round" fill="none" />;
  const ry = [0, 2.4, 4.2, 5.8][Math.min(3, open)];
  const rx = [0, 5, 6.2, 7.2][Math.min(3, open)];
  return (
    <g>
      <ellipse cx="60" cy="66.5" rx={rx} ry={ry} fill={C.eye} />
      <ellipse cx="60" cy={66.5 + ry * 0.35} rx={rx * 0.62} ry={ry * 0.5} fill={C.visor} opacity="0.55" />
    </g>
  );
}

function Mouth({ mood }: { mood: PikoMood }) {
  const stroke = { stroke: C.eye, strokeWidth: 2.4, strokeLinecap: 'round' as const, fill: 'none' };
  if (mood === 'excited' || mood === 'celebrating') return <path d="M54 65 q6 6 12 0 z" fill={C.eye} />;
  if (mood === 'happy' || mood === 'encouraging') return <path d="M55 65 q5 4 10 0" {...stroke} />;
  if (mood === 'confused') return <path d="M55 67 q3 -3 5 0 t5 0" {...stroke} />;
  if (mood === 'thinking') return <path d="M57 67 h6" {...stroke} />;
  return null;
}

export function Piko({ mood = 'idle', size = 96, label, mouth, pose = 'none', flip, tint, gaze }: { mood?: PikoMood; size?: number; label?: string; mouth?: number; pose?: PikoPose; flip?: boolean; tint?: PikoTint; /** v9: eyes follow the pointer (on by default from 40 px up). */ gaze?: boolean }) {
  const { ref: gazeRef, off } = useGaze(gaze ?? size >= 40);
  const P: Palette = tint && tint !== 'teal' ? { ...C, ...PIKO_TINTS[tint] } : C;
  const armsUp = pose === 'none' && (mood === 'celebrating' || mood === 'excited');
  const still = mood === 'thinking' || mood === 'learning' || mood === 'confused' || pose === 'chin' || pose === 'notebook';
  const customArms = pose !== 'none';
  const lean = pose === 'lean' ? 'rotate(7 60 96)' : pose === 'nod' ? 'rotate(-5 60 96)' : undefined;
  return (
    <PaletteCtx.Provider value={P}>
    <svg ref={gazeRef} className={`piko piko-${mood} piko-pose-${pose}`} data-tint={tint ?? 'teal'} width={size} height={size} viewBox="0 0 120 120" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false" data-pose={pose} data-mouth={mouth ?? ''}>
      <g transform={flip ? 'translate(120 0) scale(-1 1)' : undefined}>
      <ellipse className="piko-shadow" cx="60" cy="110" rx="22" ry="4" fill="#0b1f3a" opacity="0.14" />
      <g className={still ? 'piko-float piko-float-slow' : 'piko-float'} transform={lean}>
        {/* back half of the orbit ring */}
        <g transform="translate(60 66) rotate(-18)">
          <ellipse rx="52" ry="15" fill="none" stroke={P.ring} strokeWidth="2.4" opacity="0.55" />
        </g>
        {/* v8: the whole ring and its particles stay behind Piko */}
        <g transform="translate(60 66) rotate(-18)">
          <path d="M-52 0 A52 15 0 0 0 52 0" fill="none" stroke={P.ring} strokeWidth="2.4" />
          <g transform="scale(1 0.2885)">
            <g className="piko-orbit">
              <ellipse cx="52" cy="0" rx="4.2" ry="14" fill={C.yellow} />
              <ellipse cx="-52" cy="0" rx="3" ry="10" fill={P.ring} />
            </g>
          </g>
        </g>
        {/* antenna */}
        <path d={mood === 'thinking' || mood === 'confused' ? 'M60 36 q-2 -9 5 -15' : 'M60 36 v-15'} fill="none" stroke={P.bodyDark} strokeWidth="3.2" strokeLinecap="round" />
        <circle className="piko-tip" cx={mood === 'thinking' || mood === 'confused' ? 65 : 60} cy="19" r="5" fill={C.yellow} />
        {/* arms */}
        {customArms ? (
          <PoseArms pose={pose} />
        ) : armsUp ? (
          <g fill={P.bodyDark}>
            <rect x="20" y="44" width="11" height="22" rx="5.5" transform="rotate(-28 25 66)" />
            <rect x="89" y="44" width="11" height="22" rx="5.5" transform="rotate(28 95 66)" />
          </g>
        ) : mood === 'encouraging' ? (
          <g fill={P.bodyDark}>
            <rect x="24" y="62" width="11" height="20" rx="5.5" />
            <rect x="89" y="42" width="11" height="22" rx="5.5" transform="rotate(24 95 64)" />
          </g>
        ) : (
          <g fill={P.bodyDark}>
            <rect x="24" y="62" width="11" height="20" rx="5.5" />
            <rect x="85" y="62" width="11" height="20" rx="5.5" />
          </g>
        )}
        {/* body */}
        <rect x="30" y="34" width="60" height="62" rx="27" fill={P.body} />
        <path d="M36 62 a24 24 0 0 1 24 -24 h8 a22 22 0 0 0 -22 22 v12 a24 24 0 0 1 -10 -10 z" fill={P.bodyLight} opacity="0.35" />
        <rect x="47" y="80" width="26" height="8" rx="4" fill={C.cream} opacity="0.9" />
        <circle cx="54" cy="84" r="1.6" fill={P.body} />
        <circle cx="60" cy="84" r="1.6" fill={C.yellow} />
        <circle cx="66" cy="84" r="1.6" fill={P.body} />
        {/* visor and face */}
        <rect x="38" y="43" width="44" height="30" rx="14" fill={C.visor} />
        <g className="piko-eyes" data-gaze={`${off.x},${off.y}`} style={{ transform: `translate(${flip ? -off.x : off.x}px, ${off.y}px)` }}>
          <Eyes mood={pose === 'chin' ? 'thinking' : mood} />
        </g>
        {mouth !== undefined ? <SpeakingMouth open={mouth} /> : <Mouth mood={mood} />}
        {pose === 'goggles' && (
          <g>
            <path d="M34 52 h52" stroke={C.yellow} strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="50" cy="55" r="9" fill="#e0f2fe" opacity="0.28" stroke={C.yellow} strokeWidth="2.6" />
            <circle cx="70" cy="55" r="9" fill="#e0f2fe" opacity="0.28" stroke={C.yellow} strokeWidth="2.6" />
          </g>
        )}
        <PoseProps pose={pose} />
        {mood === 'learning' && (
          <g>
            <rect x="42" y="74" width="36" height="20" rx="4" fill={C.cream} stroke={C.visor} strokeWidth="2" />
            <path d="M48 81 h14 M48 86 h22" stroke={P.body} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}
        {/* small extras that carry the mood */}
        {mood === 'thinking' && (
          <g fill={P.bodyDark} className="piko-dots">
            <circle cx="90" cy="30" r="2.6" />
            <circle cx="98" cy="22" r="3.4" />
            <circle cx="108" cy="13" r="4.4" />
          </g>
        )}
        {mood === 'confused' && (
          <text x="92" y="30" fontSize="22" fontWeight="800" fill={P.bodyDark} fontFamily="inherit">
            ?
          </text>
        )}
        {mood === 'celebrating' && (
          <g className="piko-sparks" fill={C.yellow}>
            <path d="M16 26 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4z" />
            <path d="M104 22 l1.8 4.2 4.2 1.8 -4.2 1.8 -1.8 4.2 -1.8 -4.2 -4.2 -1.8 4.2 -1.8z" />
            <circle cx="100" cy="46" r="2.4" fill={P.ring} />
            <circle cx="14" cy="50" r="2" fill={P.ring} />
          </g>
        )}
      </g>
      </g>
    </svg>
    </PaletteCtx.Provider>
  );
}

/** Arms for a pose (drawn behind the body like the default arms, or in front when holding something). */
function PoseArms({ pose }: { pose: PikoPose }) {
  const P = useContext(PaletteCtx);
  const A = P.bodyDark;
  switch (pose) {
    case 'wave':
      return (
        <g fill={A}>
          <rect x="24" y="62" width="11" height="20" rx="5.5" />
          <g className="piko-wave-arm">
            <rect x="88" y="26" width="11" height="26" rx="5.5" transform="rotate(18 93 52)" />
            <circle cx="99" cy="26" r="6.5" />
          </g>
        </g>
      );
    case 'point':
      return (
        <g fill={A}>
          <rect x="24" y="62" width="11" height="20" rx="5.5" />
          <rect x="86" y="55" width="30" height="10" rx="5" />
          <circle cx="116" cy="60" r="4.2" fill={C.yellow} />
        </g>
      );
    case 'chin':
      // the raised hand is drawn in front of the body (PoseProps)
      return (
        <g fill={A}>
          <rect x="24" y="62" width="11" height="20" rx="5.5" />
        </g>
      );
    case 'cheer':
      return (
        <g fill={A}>
          <rect x="18" y="24" width="11" height="28" rx="5.5" transform="rotate(-24 24 52)" />
          <rect x="91" y="24" width="11" height="28" rx="5.5" transform="rotate(24 96 52)" />
        </g>
      );
    case 'flag':
    case 'flags':
    case 'stopwatch':
    case 'tool':
      return (
        <g fill={A}>
          {pose === 'flags' ? <rect x="18" y="40" width="11" height="24" rx="5.5" transform="rotate(-20 24 64)" /> : <rect x="24" y="62" width="11" height="20" rx="5.5" />}
          <rect x="89" y="40" width="11" height="24" rx="5.5" transform="rotate(20 95 64)" />
        </g>
      );
    default:
      // map, notebook, goggles, lean, nod: both hands in front, holding (or ready to hold) something
      return (
        <g fill={A}>
          <rect x="26" y="66" width="11" height="18" rx="5.5" transform="rotate(25 31 66)" />
          <rect x="83" y="66" width="11" height="18" rx="5.5" transform="rotate(-25 89 66)" />
        </g>
      );
  }
}

/** Props held or worn in a pose. */
function PoseProps({ pose }: { pose: PikoPose }) {
  const P = useContext(PaletteCtx);
  switch (pose) {
    case 'chin':
      return (
        <g stroke={C.visor} strokeWidth="1.6">
          <rect x="66" y="78" width="26" height="10" rx="5" transform="rotate(-38 79 83)" fill={P.bodyDark} />
          <circle cx="66" cy="75" r="6" fill={P.bodyLight} />
        </g>
      );
    case 'map':
      return (
        <g>
          <path d="M30 80 l20 -5 l20 5 l20 -5 v22 l-20 5 l-20 -5 l-20 5z" fill={C.cream} stroke={C.visor} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M50 75 v22 M70 80 v22" stroke={C.visor} strokeWidth="1" opacity="0.4" />
          <path d="M36 95 q8 -10 16 -4 t18 -6 t14 -4" fill="none" stroke={P.body} strokeWidth="2.2" strokeDasharray="3 2.5" strokeLinecap="round" />
          <circle cx="84" cy="80" r="3.2" fill={C.yellow} stroke={C.visor} strokeWidth="1.2" />
        </g>
      );
    case 'notebook':
      return (
        <g>
          <rect x="40" y="76" width="34" height="22" rx="2.5" fill={C.cream} stroke={C.visor} strokeWidth="1.8" />
          <path d="M45 83 h20 M45 88 h24 M45 93 h14" stroke={P.body} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M76 70 l10 -12" stroke={C.yellow} strokeWidth="3.4" strokeLinecap="round" />
          <path d="M86 58 l1.8 -2.2" stroke={C.visor} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    case 'tool':
      return (
        <g>
          <rect x="94" y="24" width="10" height="18" rx="2.5" fill={C.yellow} stroke={C.visor} strokeWidth="1.6" />
          <path d="M96 28 h6 M96 32 h4 M96 36 h6 M96 40 h4" stroke={C.visor} strokeWidth="1.2" />
        </g>
      );
    case 'stopwatch':
      return (
        <g>
          <circle cx="100" cy="32" r="10" fill={C.cream} stroke={C.visor} strokeWidth="2.2" />
          <rect x="97.5" y="18" width="5" height="4" rx="1" fill={C.visor} />
          <path d="M100 32 v-6 M100 32 l4 3" stroke={P.body} strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'flag':
      return (
        <g>
          <path d="M100 44 v-36" stroke={C.visor} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M100 9 h16 l-4 6 l4 6 h-16z" fill={C.yellow} stroke={C.visor} strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      );
    case 'flags':
      return (
        <g>
          <path d="M18 44 v-26" stroke={C.visor} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M18 19 h-13 l3 5 l-3 5 h13z" fill={P.ring} stroke={C.visor} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M100 44 v-26" stroke={C.visor} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M100 19 h13 l-3 5 l3 5 h-13z" fill={C.yellow} stroke={C.visor} strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      );
    case 'cheer':
      return (
        <g fill={C.yellow} className="piko-sparks">
          <path d="M12 16 l2 4.6 4.6 2 -4.6 2 -2 4.6 -2 -4.6 -4.6 -2 4.6 -2z" />
          <path d="M108 14 l1.6 3.6 3.6 1.6 -3.6 1.6 -1.6 3.6 -1.6 -3.6 -3.6 -1.6 3.6 -1.6z" />
        </g>
      );
    default:
      return null;
  }
}

/** Piko next to a short message — used for welcomes, empty states and encouragement. */
export function PikoSays({ mood = 'idle', size = 84, children, compact }: { mood?: PikoMood; size?: number; children: ReactNode; compact?: boolean }) {
  return (
    <div className={`piko-says ${compact ? 'compact' : ''}`}>
      <Piko mood={mood} size={size} />
      <div className="piko-bubble">{children}</div>
    </div>
  );
}

/** Piko as a standalone SVG string, for drawing on a canvas (certificates). */
export const PIKO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g transform="translate(60 66) rotate(-18)"><ellipse rx="52" ry="15" fill="none" stroke="${C.ring}" stroke-width="2.4" opacity=".55"/></g><g transform="translate(60 66) rotate(-18)"><path d="M-52 0A52 15 0 0 0 52 0" fill="none" stroke="${C.ring}" stroke-width="2.4"/><circle cx="50" cy="4" r="4" fill="${C.yellow}"/></g><path d="M60 36v-15" fill="none" stroke="${C.bodyDark}" stroke-width="3.2" stroke-linecap="round"/><circle cx="60" cy="19" r="5" fill="${C.yellow}"/><g fill="${C.bodyDark}"><rect x="24" y="62" width="11" height="20" rx="5.5"/><rect x="85" y="62" width="11" height="20" rx="5.5"/></g><rect x="30" y="34" width="60" height="62" rx="27" fill="${C.body}"/><rect x="47" y="80" width="26" height="8" rx="4" fill="${C.cream}" opacity=".9"/><rect x="38" y="43" width="44" height="30" rx="14" fill="${C.visor}"/><path d="M45 58q5-7 10 0M65 58q5-7 10 0" stroke="${C.eye}" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M55 65q5 4 10 0" stroke="${C.eye}" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>`;
