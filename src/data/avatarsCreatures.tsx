import type { ReactNode } from 'react';

/**
 * v9 "Creatures" avatars: twelve imaginary physics creatures, each drawn with gradients, glow and
 * a scene. Gradient ids are prefixed with the avatar id so many avatars can share one page.
 */
export interface CreatureAvatar {
  id: string;
  theme: 'creatures';
  label: string;
  blurb: string;
  art: ReactNode;
}

const INK = '#1b1530';

function bg(id: string, a: string, b: string) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-bg`} cx="40%" cy="30%" r="85%">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="32" fill={`url(#${id}-bg)`} />
    </>
  );
}
const lin = (id: string, a: string, b: string, x2 = 0, y2 = 1) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
      <stop offset="0" stopColor={a} />
      <stop offset="1" stopColor={b} />
    </linearGradient>
  </defs>
);
/** Big cartoon eyes with highlights. */
const eyes = (x1: number, x2: number, y: number, r = 3.2, iris = '#0b0b12') => (
  <g>
    {[x1, x2].map((x) => (
      <g key={x}>
        <circle cx={x} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth="0.9" />
        <circle cx={x + r * 0.15} cy={y + r * 0.1} r={r * 0.62} fill={iris} />
        <circle cx={x + r * 0.38} cy={y - r * 0.25} r={r * 0.24} fill="#fff" />
      </g>
    ))}
  </g>
);
const stars = (pts: number[][], fill = '#fff') => (
  <g fill={fill}>
    {pts.map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} />
    ))}
  </g>
);

const art: Record<string, (id: string) => ReactNode> = {
  // A cat that is half there and half not, sitting in Schrödinger's box.
  'quantum-cat': (id) => (
    <g>
      {bg(id, '#c4b5fd', '#4c1d95')}
      {lin(`${id}-fur`, '#fdba74', '#ea580c')}
      {lin(`${id}-box`, '#d6a56a', '#8b5a2b')}
      <path d="M20 22 L17 8 L27 16 Z M44 22 L47 8 L37 16 Z" fill={`url(#${id}-fur)`} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M20 18 L19 12 L24 16 Z M44 18 L45 12 L40 16 Z" fill="#fda4af" />
      <ellipse cx="32" cy="30" rx="15" ry="13" fill={`url(#${id}-fur)`} stroke={INK} strokeWidth="1.2" />
      {/* the dotted, "maybe" half */}
      <ellipse cx="38" cy="30" rx="9" ry="13" fill="#c4b5fd" opacity="0.55" />
      <path d="M32 17 v26" stroke="#fff" strokeOpacity="0.8" strokeDasharray="1.5 2" />
      {eyes(26.5, 37.5, 28, 3.3, '#22c55e')}
      <path d="M30.5 33 l1.5 1.4 l1.5 -1.4z" fill="#f43f5e" />
      <path d="M29 35.5 q3 2.2 6 0" stroke={INK} strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <path d="M17 31 h-7 M17 34 l-6 2 M47 31 h7 M47 34 l6 2" stroke={INK} strokeWidth="0.9" strokeLinecap="round" />
      <path d="M12 40 h40 l-3 20 h-34z" fill={`url(#${id}-box)`} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M12 40 l-4 -6 h18 l4 6 M52 40 l4 -6 h-18 l-4 6" fill="#e8bb83" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <text x="32" y="54" textAnchor="middle" fontSize="9" fontWeight="800" fill="#5b3714" fontFamily="system-ui, sans-serif">ψ</text>
      {stars([[8, 14, 1], [56, 20, 1.2], [52, 8, 0.8]])}
    </g>
  ),
  // A fox made of light, with a rainbow tail.
  'photon-fox': (id) => (
    <g>
      {bg(id, '#1e3a8a', '#020617')}
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#fef9c3" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="30" cy="34" r="24" fill={`url(#${id}-glow)`} />
      {['#ef4444', '#f59e0b', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'].map((c, i) => (
        <path key={c} d={`M40 ${44 + i * 1.6} q12 -2 18 -${14 - i * 1.5}`} stroke={c} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      ))}
      {lin(`${id}-fur`, '#fff7ed', '#fb923c')}
      <path d="M18 24 L15 8 L26 18 Z M42 24 L45 8 L34 18 Z" fill={`url(#${id}-fur)`} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M17 26 C17 18 24 15 30 15 C36 15 43 18 43 26 C43 36 36 44 30 46 C24 44 17 36 17 26Z" fill={`url(#${id}-fur)`} stroke={INK} strokeWidth="1.2" />
      <path d="M22 32 C24 38 27 42 30 46 C33 42 36 38 38 32 C35 35 25 35 22 32Z" fill="#fff" />
      {eyes(24.5, 35.5, 27, 2.9, '#0ea5e9')}
      <ellipse cx="30" cy="39" rx="2.2" ry="1.6" fill={INK} />
      <path d="M26 15 l2 -4 l2 4 l2 -4 l2 4" stroke="#fde047" strokeWidth="1.2" fill="none" />
      {stars([[8, 10, 1], [56, 12, 0.9], [10, 52, 0.8], [50, 56, 1.1]])}
    </g>
  ),
  // A small dragon hugging a planet: gravity at work.
  'gravity-dragon': (id) => (
    <g>
      {bg(id, '#6d28d9', '#1e1b4b')}
      {lin(`${id}-scale`, '#a78bfa', '#5b21b6')}
      {lin(`${id}-wing`, '#f0abfc', '#a21caf', 1, 1)}
      <path d="M12 26 q-6 -14 8 -16 q-2 8 6 10z" fill={`url(#${id}-wing)`} stroke={INK} strokeWidth="1.1" />
      <path d="M52 26 q6 -14 -8 -16 q2 8 -6 10z" fill={`url(#${id}-wing)`} stroke={INK} strokeWidth="1.1" />
      <path d="M44 52 q12 4 14 -6 q-6 4 -10 1" fill={`url(#${id}-scale)`} stroke={INK} strokeWidth="1.1" />
      <ellipse cx="32" cy="44" rx="15" ry="13" fill={`url(#${id}-scale)`} stroke={INK} strokeWidth="1.2" />
      <path d="M24 13 l-3 -7 l6 4z M40 13 l3 -7 l-6 4z" fill="#fde047" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <ellipse cx="32" cy="24" rx="13" ry="11" fill={`url(#${id}-scale)`} stroke={INK} strokeWidth="1.2" />
      {eyes(27, 37, 22, 3, '#f59e0b')}
      <ellipse cx="32" cy="30" rx="6" ry="3.4" fill="#c4b5fd" stroke={INK} strokeWidth="0.9" />
      <circle cx="30" cy="29.5" r="0.7" fill={INK} />
      <circle cx="34" cy="29.5" r="0.7" fill={INK} />
      {/* the planet it hugs */}
      <circle cx="32" cy="46" r="8" fill="#38bdf8" stroke={INK} strokeWidth="1.1" />
      <path d="M26 44 q3 -3 6 -1 q2 2 5 0 M27 49 q4 2 8 -1" stroke="#22c55e" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="32" cy="46" rx="13" ry="3" fill="none" stroke="#fde68a" strokeWidth="1.4" transform="rotate(-15 32 46)" />
      <path d="M19 48 q4 -4 7 -1 M45 48 q-4 -4 -7 -1" stroke={INK} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {stars([[8, 40, 0.9], [57, 36, 1], [50, 6, 0.8]])}
    </g>
  ),
  // A see-through jellyfish with a whole nebula inside it.
  'nebula-jelly': (id) => (
    <g>
      {bg(id, '#0e7490', '#082f49')}
      <defs>
        <radialGradient id={`${id}-bell`} cx="40%" cy="35%">
          <stop offset="0" stopColor="#f5d0fe" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#c084fc" stopOpacity="0.75" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0.6" />
        </radialGradient>
      </defs>
      {[18, 24, 30, 36, 42, 46].map((x, i) => (
        <path key={x} d={`M${x} 36 q${i % 2 ? 4 : -4} 7 0 14 q${i % 2 ? -4 : 4} 6 0 11`} stroke={i % 2 ? '#f0abfc' : '#67e8f9'} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.85" />
      ))}
      <path d="M12 34 C12 18 22 9 32 9 C42 9 52 18 52 34 C46 37 40 34 36 37 C32 34 28 37 24 34 C20 37 16 35 12 34Z" fill={`url(#${id}-bell)`} stroke="#fff" strokeOpacity="0.7" strokeWidth="1.1" />
      {stars([[22, 18, 0.9], [40, 16, 1.1], [30, 13, 0.7], [44, 26, 0.8], [19, 27, 0.6]], '#fff')}
      {eyes(26, 38, 25, 2.8, '#1e1b4b')}
      <path d="M29 30 q3 2.5 6 0" stroke={INK} strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <ellipse cx="22.5" cy="29" rx="2" ry="1.1" fill="#fb7185" opacity="0.5" />
      <ellipse cx="41.5" cy="29" rx="2" ry="1.1" fill="#fb7185" opacity="0.5" />
      {stars([[6, 20, 0.8], [58, 44, 1], [54, 12, 0.7], [8, 50, 1]], '#a5f3fc')}
    </g>
  ),
  // A robot owl with circuit feathers and glowing LED eyes.
  'circuit-owl': (id) => (
    <g>
      {bg(id, '#334155', '#0f172a')}
      {lin(`${id}-metal`, '#e2e8f0', '#64748b')}
      <path d="M10 60 h44" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
      <path d="M16 18 L20 8 L26 16 M48 18 L44 8 L38 16" fill="none" stroke={INK} strokeWidth="1.2" />
      <path d="M14 34 C14 18 22 12 32 12 C42 12 50 18 50 34 C50 48 42 58 32 58 C22 58 14 48 14 34Z" fill={`url(#${id}-metal)`} stroke={INK} strokeWidth="1.3" />
      <path d="M20 42 h6 v6 h4 M44 42 h-6 v6 h-4 M32 48 v6" stroke="#10b981" strokeWidth="1.2" fill="none" />
      <circle cx="26" cy="42" r="1" fill="#34d399" />
      <circle cx="38" cy="42" r="1" fill="#34d399" />
      <circle cx="32" cy="54" r="1" fill="#34d399" />
      <circle cx="24" cy="28" r="7" fill="#0f172a" stroke={INK} strokeWidth="1.2" />
      <circle cx="40" cy="28" r="7" fill="#0f172a" stroke={INK} strokeWidth="1.2" />
      <defs>
        <radialGradient id={`${id}-led`}>
          <stop offset="0" stopColor="#ecfeff" />
          <stop offset="0.5" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#0891b2" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="28" r="4.2" fill={`url(#${id}-led)`} />
      <circle cx="40" cy="28" r="4.2" fill={`url(#${id}-led)`} />
      <circle cx="25.4" cy="26.6" r="1.1" fill="#fff" />
      <circle cx="41.4" cy="26.6" r="1.1" fill="#fff" />
      <path d="M29.5 34 l2.5 4 l2.5 -4z" fill="#f59e0b" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M8 22 l3 2 M56 22 l-3 2 M32 4 v4" stroke="#22d3ee" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  ),
  // A fuzzy monster whose fur lines up like iron filings round its magnet horns.
  'magneto-monster': (id) => (
    <g>
      {bg(id, '#fecaca', '#b91c1c')}
      {lin(`${id}-fur`, '#86efac', '#15803d')}
      <path d="M18 18 v-8 a4 4 0 0 1 8 0 v8 h-3 v-8 a1 1 0 0 0 -2 0 v8z" fill="#ef4444" stroke={INK} strokeWidth="1" />
      <path d="M38 18 v-8 a4 4 0 0 1 8 0 v8 h-3 v-8 a1 1 0 0 0 -2 0 v8z" fill="#3b82f6" stroke={INK} strokeWidth="1" />
      <path d="M18 18 h3 v-2 h-3z M23 18 h3 v-2 h-3z M38 18 h3 v-2 h-3z M43 18 h3 v-2 h-3z" fill="#e5e7eb" />
      <path d="M12 40 C9 30 14 18 32 18 C50 18 55 30 52 40 C55 46 50 58 32 58 C14 58 9 46 12 40Z" fill={`url(#${id}-fur)`} stroke={INK} strokeWidth="1.3" />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${16 + i * 4} 22 q${i < 4 ? -3 : i > 4 ? 3 : 0} -3 ${i < 4 ? -2 : i > 4 ? 2 : 0} -5`} stroke="#14532d" strokeWidth="1" fill="none" strokeLinecap="round" />
      ))}
      <circle cx="32" cy="34" r="8" fill="#fff" stroke={INK} strokeWidth="1.1" />
      <circle cx="33" cy="35" r="4.8" fill="#7c3aed" />
      <circle cx="33" cy="35" r="2.4" fill="#0b0b12" />
      <circle cx="35" cy="32.5" r="1.3" fill="#fff" />
      <path d="M22 46 q10 8 20 0 q-10 3 -20 0z" fill="#7f1d1d" stroke={INK} strokeWidth="1" />
      <path d="M26 47.5 l1.5 3 l1.5 -2.6 M35 47.5 l1.5 2.6 l1.5 -3" fill="#fff" />
    </g>
  ),
  // A whale swimming through space, trailing a comet's tail.
  'comet-whale': (id) => (
    <g>
      {bg(id, '#1d4ed8', '#020617')}
      <defs>
        <linearGradient id={`${id}-tail`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a5f3fc" stopOpacity="0" />
          <stop offset="1" stopColor="#e0f2fe" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path d="M0 22 L26 32 L0 44 Z" fill={`url(#${id}-tail)`} />
      {lin(`${id}-skin`, '#7dd3fc', '#1e40af')}
      <path d="M14 34 q-6 -10 -12 -8 q6 4 4 10 q6 2 8 -2z" fill="#3b82f6" stroke={INK} strokeWidth="1.1" />
      <path d="M14 34 C16 20 30 16 42 18 C54 20 60 30 56 40 C52 50 36 52 24 46 C18 43 14 39 14 34Z" fill={`url(#${id}-skin)`} stroke={INK} strokeWidth="1.3" />
      <path d="M24 46 C30 48 42 49 50 45 C46 52 32 54 24 46Z" fill="#e0f2fe" />
      <path d="M28 47 v3 M33 48 v3 M38 48 v3 M43 47 v3" stroke="#93c5fd" strokeWidth="0.9" />
      <circle cx="46" cy="32" r="2.6" fill="#fff" stroke={INK} strokeWidth="0.9" />
      <circle cx="46.4" cy="32.3" r="1.6" fill="#0b1026" />
      <circle cx="47" cy="31.4" r="0.6" fill="#fff" />
      <path d="M44 39 q4 2 8 -1" stroke={INK} strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <path d="M40 16 q-1 -6 2 -9 M40 16 q-4 -4 -8 -3 M40 16 q4 -4 8 -2" stroke="#67e8f9" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M30 38 q-4 6 2 8" stroke="#1e3a8a" strokeWidth="1.3" fill="none" />
      {stars([[52, 8, 1.1], [58, 54, 0.9], [8, 54, 1], [20, 10, 0.8]])}
    </g>
  ),
  // A bird of glowing plasma rising out of a fusion flame.
  'plasma-phoenix': (id) => (
    <g>
      {bg(id, '#fdba74', '#9a3412')}
      <defs>
        <linearGradient id={`${id}-fire`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#dc2626" />
          <stop offset="0.5" stopColor="#f97316" />
          <stop offset="1" stopColor="#fde047" />
        </linearGradient>
      </defs>
      <path d="M32 40 C22 34 10 32 4 20 C14 24 18 22 22 26 C18 16 20 10 26 6 C26 16 30 22 32 26 C34 22 38 16 38 6 C44 10 46 16 42 26 C46 22 50 24 60 20 C54 32 42 34 32 40Z" fill={`url(#${id}-fire)`} stroke="#7c2d12" strokeWidth="1" strokeLinejoin="round" />
      <path d="M32 56 C26 52 24 46 32 36 C40 46 38 52 32 56Z" fill={`url(#${id}-fire)`} stroke="#7c2d12" strokeWidth="1" />
      <path d="M26 58 q3 -6 6 -2 q3 -4 6 2" stroke="#fde047" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <ellipse cx="32" cy="30" rx="8" ry="9" fill="#fff7ed" stroke="#7c2d12" strokeWidth="1.1" />
      {eyes(29, 35, 28, 2.2, '#7c2d12')}
      <path d="M30.5 32 l1.5 3 l1.5 -3z" fill="#f59e0b" stroke="#7c2d12" strokeWidth="0.8" strokeLinejoin="round" />
      <circle cx="32" cy="20" r="2" fill="#fef9c3" />
    </g>
  ),
  // A golem built of crystal that splits light into colours.
  'crystal-golem': (id) => (
    <g>
      {bg(id, '#e0f2fe', '#0284c7')}
      {lin(`${id}-gem`, '#f0f9ff', '#7dd3fc', 1, 1)}
      {lin(`${id}-gem2`, '#c7d2fe', '#6366f1', 1, 1)}
      <path d="M8 22 L20 28" stroke="#fff" strokeWidth="2" />
      {['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#8b5cf6'].map((c, i) => (
        <path key={c} d={`M44 ${30 + i} L62 ${22 + i * 5}`} stroke={c} strokeWidth="1.8" opacity="0.9" />
      ))}
      <path d="M14 44 L20 34 L26 44 L22 52 Z" fill={`url(#${id}-gem2)`} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M50 44 L44 34 L38 44 L42 52 Z" fill={`url(#${id}-gem2)`} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M22 34 L32 26 L42 34 L40 54 L24 54 Z" fill={`url(#${id}-gem)`} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M32 26 V54 M22 34 L32 42 L42 34" stroke="#0ea5e9" strokeWidth="0.8" fill="none" />
      <path d="M22 26 L26 12 L32 8 L38 12 L42 26 L32 30 Z" fill={`url(#${id}-gem)`} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M26 12 L32 18 L38 12 M32 18 V30" stroke="#38bdf8" strokeWidth="0.8" fill="none" />
      <circle cx="28" cy="21" r="2.2" fill={INK} />
      <circle cx="36" cy="21" r="2.2" fill={INK} />
      <circle cx="28.7" cy="20.3" r="0.7" fill="#fff" />
      <circle cx="36.7" cy="20.3" r="0.7" fill="#fff" />
      <path d="M29 25 q3 2 6 0" stroke={INK} strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M26 54 v6 h5 v-6 M33 54 v6 h5 v-6" fill={`url(#${id}-gem2)`} stroke={INK} strokeWidth="1" />
    </g>
  ),
  // An octopus juggling electrons round a nucleus.
  'atom-octopus': (id) => (
    <g>
      {bg(id, '#fbcfe8', '#be185d')}
      {lin(`${id}-skin`, '#f9a8d4', '#db2777')}
      {[14, 21, 28, 36, 43, 50].map((x, i) => (
        <path key={x} d={`M${32 + (x - 32) * 0.4} 40 q${(x - 32) * 0.6} 6 ${(x - 32) * 0.7} 14 q${i % 2 ? 4 : -4} 4 ${i % 2 ? 2 : -2} 6`} stroke={`url(#${id}-skin)`} strokeWidth="4.6" fill="none" strokeLinecap="round" />
      ))}
      <path d="M14 30 C14 16 22 9 32 9 C42 9 50 16 50 30 C50 40 42 44 32 44 C22 44 14 40 14 30Z" fill={`url(#${id}-skin)`} stroke={INK} strokeWidth="1.3" />
      <circle cx="22" cy="18" r="1.8" fill="#fce7f3" />
      <circle cx="40" cy="15" r="1.3" fill="#fce7f3" />
      {eyes(26, 38, 27, 3.4, '#0b0b12')}
      <path d="M28.5 35 q3.5 3 7 0" stroke={INK} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <g fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.9">
        <ellipse cx="52" cy="50" rx="9" ry="3.5" transform="rotate(30 52 50)" />
        <ellipse cx="52" cy="50" rx="9" ry="3.5" transform="rotate(-30 52 50)" />
      </g>
      <circle cx="52" cy="50" r="2.6" fill="#f59e0b" stroke={INK} strokeWidth="0.8" />
      <circle cx="59" cy="54" r="1.4" fill="#22d3ee" />
      <circle cx="46" cy="45" r="1.4" fill="#22d3ee" />
      <circle cx="10" cy="48" r="1.6" fill="#22d3ee" />
    </g>
  ),
  // A pink axolotl whose frilly gills crackle with electricity.
  'tesla-axolotl': (id) => (
    <g>
      {bg(id, '#ccfbf1', '#0f766e')}
      {lin(`${id}-skin`, '#fecdd3', '#fb7185')}
      <path d="M10 22 l-6 -4 l5 1 l-3 -6 l6 6 M54 22 l6 -4 l-5 1 l3 -6 l-6 6" stroke="#fde047" strokeWidth="1.3" fill="none" strokeLinejoin="round" />
      {[
        [14, 24, -40],
        [12, 31, -10],
        [14, 38, 20],
        [50, 24, 40],
        [52, 31, 10],
        [50, 38, -20],
      ].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="6" ry="2.6" fill="#e11d48" stroke={INK} strokeWidth="0.9" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <path d="M44 50 q12 2 14 10 q-8 -4 -14 -4z" fill={`url(#${id}-skin)`} stroke={INK} strokeWidth="1" />
      <ellipse cx="32" cy="50" rx="13" ry="9" fill={`url(#${id}-skin)`} stroke={INK} strokeWidth="1.2" />
      <ellipse cx="32" cy="31" rx="17" ry="13" fill={`url(#${id}-skin)`} stroke={INK} strokeWidth="1.3" />
      <circle cx="24" cy="28" r="2.6" fill={INK} />
      <circle cx="40" cy="28" r="2.6" fill={INK} />
      <circle cx="24.8" cy="27.2" r="0.9" fill="#fff" />
      <circle cx="40.8" cy="27.2" r="0.9" fill="#fff" />
      <path d="M26 35 q6 4 12 0" stroke={INK} strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <ellipse cx="21" cy="33" rx="2.3" ry="1.3" fill="#e11d48" opacity="0.35" />
      <ellipse cx="43" cy="33" rx="2.3" ry="1.3" fill="#e11d48" opacity="0.35" />
      <circle cx="24" cy="50" r="1.2" fill="#fda4af" />
      <circle cx="38" cy="53" r="1" fill="#fda4af" />
    </g>
  ),
  // A rabbit peeking out of a wormhole.
  'wormhole-bunny': (id) => (
    <g>
      {bg(id, '#312e81', '#000000')}
      <defs>
        <radialGradient id={`${id}-hole`}>
          <stop offset="0" stopColor="#000" />
          <stop offset="0.55" stopColor="#1e1b4b" />
          <stop offset="0.8" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#f0abfc" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="50" rx="24" ry="9" fill={`url(#${id}-hole)`} />
      <ellipse cx="32" cy="50" rx="24" ry="9" fill="none" stroke="#f0abfc" strokeWidth="1.2" strokeDasharray="4 3" />
      {lin(`${id}-fur`, '#ffffff', '#cbd5e1')}
      <path d="M24 24 C20 12 20 4 24 3 C28 4 28 14 27 24Z M40 24 C44 12 44 4 40 3 C36 4 36 14 37 24Z" fill={`url(#${id}-fur)`} stroke={INK} strokeWidth="1.2" />
      <path d="M24 22 C23 13 23 7 24 6 C25.5 7 25.5 14 25.5 22Z M40 22 C41 13 41 7 40 6 C38.5 7 38.5 14 38.5 22Z" fill="#fbcfe8" />
      <path d="M16 50 C14 34 22 22 32 22 C42 22 50 34 48 50Z" fill={`url(#${id}-fur)`} stroke={INK} strokeWidth="1.3" />
      {eyes(26, 38, 34, 3.4, '#6d28d9')}
      <path d="M30.5 39.5 l1.5 1.4 l1.5 -1.4z" fill="#f472b6" />
      <path d="M29 42 q3 2 6 0" stroke={INK} strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <ellipse cx="22" cy="40" rx="2.2" ry="1.2" fill="#f472b6" opacity="0.4" />
      <ellipse cx="42" cy="40" rx="2.2" ry="1.2" fill="#f472b6" opacity="0.4" />
      <path d="M16 50 q-2 4 3 4 h4 q4 0 3 -4 M48 50 q2 4 -3 4 h-4 q-4 0 -3 -4" fill="#fff" stroke={INK} strokeWidth="1" />
      {stars([[8, 12, 1], [56, 14, 1.2], [50, 30, 0.7], [12, 30, 0.8], [58, 40, 0.9]])}
    </g>
  ),
};

const C = (id: string, label: string, blurb: string): CreatureAvatar => ({ id: `cr-${id}`, theme: 'creatures', label, blurb, art: art[id](`cr-${id}`) });

export const CREATURE_AVATARS: CreatureAvatar[] = [
  C('quantum-cat', 'Quantum Cat', 'Sits in a box and is half there until someone looks.'),
  C('photon-fox', 'Photon Fox', 'A fox made of light, trailing a rainbow tail.'),
  C('gravity-dragon', 'Gravity Dragon', 'A small dragon hugging its very own planet.'),
  C('nebula-jelly', 'Nebula Jellyfish', 'A see-through jellyfish with a nebula inside.'),
  C('circuit-owl', 'Circuit Owl', 'A robot owl with circuit feathers and LED eyes.'),
  C('magneto-monster', 'Magneto Monster', 'Fur that lines up like iron filings round its magnet horns.'),
  C('comet-whale', 'Comet Whale', 'Swims through space with a comet’s tail.'),
  C('plasma-phoenix', 'Plasma Phoenix', 'A bird of glowing plasma rising from a fusion flame.'),
  C('crystal-golem', 'Crystal Golem', 'A crystal giant that splits light into colours.'),
  C('atom-octopus', 'Atom Octopus', 'Juggles electrons round a nucleus with eight arms.'),
  C('tesla-axolotl', 'Tesla Axolotl', 'A pink axolotl whose gills crackle with electricity.'),
  C('wormhole-bunny', 'Wormhole Bunny', 'Peeks out of a wormhole from another part of space.'),
];
