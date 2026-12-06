/** Small static illustrations for the simulation cards. */
export function SimThumb({ id }: { id: string }) {
  const stroke = 'var(--sim)';
  switch (id) {
    case 'projectile':
      return (
        <svg viewBox="0 0 200 100">
          <line x1="10" y1="88" x2="190" y2="88" stroke="var(--border-strong)" strokeWidth="2" />
          <path d="M20 88 Q100 -20 180 88" fill="none" stroke={stroke} strokeWidth="3" strokeDasharray="6 5" />
          <circle cx="100" cy="35" r="7" fill={stroke} />
        </svg>
      );
    case 'newton':
      return (
        <svg viewBox="0 0 200 100">
          <line x1="10" y1="80" x2="190" y2="80" stroke="var(--border-strong)" strokeWidth="2" />
          <rect x="90" y="48" width="50" height="28" rx="5" fill={stroke} />
          <line x1="40" y1="62" x2="84" y2="62" stroke="var(--text-2)" strokeWidth="4" />
          <polygon points="88,62 78,56 78,68" fill="var(--text-2)" />
          <text x="115" y="30" fontSize="16" fontWeight="800" textAnchor="middle" fill="var(--text-2)" fontFamily="serif" fontStyle="italic">F = ma</text>
        </svg>
      );
    case 'free-fall':
      return (
        <svg viewBox="0 0 200 100">
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx="100" cy={12 + i * i * 7 + i * 6} r="7" fill={stroke} opacity={0.25 + i * 0.25} />
          ))}
          <line x1="10" y1="94" x2="190" y2="94" stroke="var(--border-strong)" strokeWidth="2" />
        </svg>
      );
    case 'friction':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="0" y="74" width="200" height="26" fill={stroke} opacity="0.2" />
          <rect x="80" y="44" width="50" height="30" rx="5" fill={stroke} />
          <line x1="80" y1="80" x2="44" y2="80" stroke="var(--danger)" strokeWidth="4" />
          <polygon points="40,80 50,74 50,86" fill="var(--danger)" />
        </svg>
      );
    case 'pendulum':
      return (
        <svg viewBox="0 0 200 100">
          <line x1="70" y1="8" x2="130" y2="8" stroke="var(--text-2)" strokeWidth="3" />
          <path d="M60 78 A72 72 0 0 0 140 78" fill="none" stroke="var(--border-strong)" strokeDasharray="4 4" />
          <line x1="100" y1="8" x2="135" y2="72" stroke="var(--text-2)" strokeWidth="2" />
          <circle cx="135" cy="72" r="10" fill={stroke} />
        </svg>
      );
    case 'energy':
      return (
        <svg viewBox="0 0 200 100">
          <polygon points="20,20 110,84 20,84" fill={stroke} opacity="0.15" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="20" y1="84" x2="190" y2="84" stroke="var(--border-strong)" strokeWidth="2" />
          <rect x="46" y="28" width="18" height="14" rx="3" fill={stroke} transform="rotate(35 55 35)" />
          <rect x="140" y="50" width="10" height="34" rx="2" fill="var(--chart-2)" />
          <rect x="156" y="30" width="10" height="54" rx="2" fill="var(--chart-3)" />
        </svg>
      );
    case 'collisions':
      return (
        <svg viewBox="0 0 200 100">
          <line x1="10" y1="76" x2="190" y2="76" stroke="var(--border-strong)" strokeWidth="2" />
          <rect x="40" y="50" width="44" height="24" rx="4" fill={stroke} />
          <rect x="120" y="54" width="32" height="20" rx="4" fill="var(--chart-3)" />
          <line x1="50" y1="38" x2="84" y2="38" stroke={stroke} strokeWidth="3" />
          <polygon points="90,38 80,32 80,44" fill={stroke} />
        </svg>
      );
    case 'circular':
      return (
        <svg viewBox="0 0 200 100">
          <circle cx="100" cy="50" r="34" fill="none" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="134" cy="50" r="8" fill={stroke} />
          <line x1="134" y1="50" x2="134" y2="18" stroke="var(--chart-2)" strokeWidth="3" />
          <polygon points="134,12 128,22 140,22" fill="var(--chart-2)" />
          <line x1="134" y1="50" x2="112" y2="50" stroke="var(--danger)" strokeWidth="3" />
          <polygon points="106,50 116,44 116,56" fill="var(--danger)" />
        </svg>
      );
    case 'refraction':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="0" y="50" width="200" height="50" fill={stroke} opacity="0.18" />
          <line x1="0" y1="50" x2="200" y2="50" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="100" y1="6" x2="100" y2="94" stroke="var(--text-3)" strokeDasharray="4 4" />
          <line x1="50" y1="8" x2="100" y2="50" stroke="var(--chart-3)" strokeWidth="3" />
          <line x1="100" y1="50" x2="124" y2="94" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case 'interference':
      return (
        <svg viewBox="0 0 200 100">
          <path d="M10 28 q15 -18 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="var(--chart-2)" strokeWidth="2.5" />
          <path d="M10 50 q15 -18 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="var(--chart-3)" strokeWidth="2.5" />
          <path d="M10 78 q15 -30 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 200 100">
          <ellipse cx="110" cy="50" rx="70" ry="36" fill="none" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="78" cy="50" r="14" fill="var(--chart-2)" />
          <circle cx="172" cy="34" r="6" fill={stroke} />
        </svg>
      );
    case 'speed':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="10" y="78" width="180" height="6" rx="2" fill="var(--border-strong)" />
          {[50, 150].map((x) => (
            <g key={x}>
              <rect x={x - 3} y="38" width="6" height="40" fill="var(--text-3)" />
              <line x1={x} y1="42" x2={x} y2="76" stroke="var(--danger)" strokeDasharray="3 3" />
            </g>
          ))}
          <path d="M80 70 L86 62 L104 62 L110 70 L116 70 L116 76 L80 76 Z" fill={stroke} />
          <circle cx="88" cy="77" r="4" fill="var(--text)" />
          <circle cx="108" cy="77" r="4" fill="var(--text)" />
          <rect x="132" y="8" width="58" height="20" rx="4" fill="var(--text)" />
          <text x="161" y="23" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#5eead4">1.250 s</text>
        </svg>
      );
    case 'acceleration':
      return (
        <svg viewBox="0 0 200 100">
          <line x1="20" y1="88" x2="190" y2="88" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="20" y1="88" x2="20" y2="10" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="20" y1="72" x2="180" y2="18" stroke={stroke} strokeWidth="3" />
          <text x="150" y="70" fontSize="13" fontStyle="italic" fontFamily="serif" fill="var(--text-2)">v = u + at</text>
        </svg>
      );
    case 'hooke':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="60" y="6" width="80" height="6" fill="var(--text-3)" />
          <polyline points="100,12 90,18 110,24 90,30 110,36 90,42 110,48 90,54 100,60" fill="none" stroke={stroke} strokeWidth="2.5" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x="86" y={62 + i * 8} width="28" height="6" rx="1.5" fill="#9ca3af" stroke="var(--text)" strokeWidth="0.8" />
          ))}
          <rect x="140" y="12" width="14" height="80" fill="#fef3c7" stroke="var(--text-3)" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1="140" y1={18 + i * 10} x2="148" y2={18 + i * 10} stroke="var(--text-2)" />)}
        </svg>
      );
    case 'power':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="0" y="90" width="200" height="10" fill="var(--border-strong)" />
          <rect x="120" y="10" width="8" height="80" fill="var(--text-3)" />
          <rect x="60" y="8" width="70" height="6" fill="var(--text-2)" />
          <line x1="70" y1="14" x2="70" y2="40" stroke="var(--text)" />
          <rect x="52" y="40" width="36" height="26" rx="2" fill="#b45309" />
          <rect x="132" y="66" width="40" height="24" rx="4" fill={stroke} />
          <text x="152" y="82" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">P = W/t</text>
        </svg>
      );
    case 'moments':
      return (
        <svg viewBox="0 0 200 100">
          <polygon points="100,52 88,86 112,86" fill="var(--text-3)" />
          <rect x="20" y="46" width="160" height="7" rx="2" fill="#d6b88d" stroke="var(--text)" strokeWidth="0.8" />
          <rect x="40" y="56" width="18" height="22" rx="2" fill={stroke} />
          <rect x="140" y="56" width="18" height="14" rx="2" fill="var(--chart-3)" />
        </svg>
      );
    case 'stability':
      return (
        <svg viewBox="0 0 200 100">
          <g transform="rotate(-18 20 90)">
            <rect x="20" y="84" width="180" height="6" fill="var(--text-3)" />
            <rect x="80" y="34" width="34" height="50" fill={stroke} opacity="0.85" />
            <circle cx="97" cy="59" r="3" fill="var(--text)" />
          </g>
          <line x1="104" y1="40" x2="104" y2="80" stroke="var(--success)" strokeDasharray="4 3" strokeWidth="2" />
        </svg>
      );
    case 'mass-spring':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="40" y="8" width="90" height="6" rx="2" fill="var(--text-3)" />
          <polyline points="85,14 75,20 95,26 75,32 95,38 75,44 95,50 85,56" fill="none" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <rect x="70" y="56" width="30" height="22" rx="3" fill="var(--text-2)" />
          <line x1="104" y1="67" x2="140" y2="67" stroke="var(--danger)" strokeWidth="2" />
          <rect x="142" y="18" width="50" height="20" rx="4" fill="var(--text)" />
          <text x="167" y="32" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#5eead4">12.57</text>
        </svg>
      );
    case 'waves':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="10" y="12" width="180" height="62" rx="4" fill="#bfdbfe" stroke="var(--text-3)" />
          <rect x="16" y="16" width="5" height="54" fill="var(--text-2)" />
          {[34, 60, 86, 112, 138, 164].map((x) => (
            <line key={x} x1={x} y1="16" x2={x} y2="70" stroke="#ffffff" strokeWidth="4" />
          ))}
          <rect x="30" y="80" width="160" height="12" fill="#fef3c7" stroke="var(--text-3)" />
          <line x1="34" y1="22" x2="138" y2="22" stroke="var(--danger)" strokeWidth="2" />
        </svg>
      );
    case 'circuits':
      return (
        <svg viewBox="0 0 200 100">
          <path d="M30 20 H170 V84 H30 Z" fill="none" stroke="var(--text-2)" strokeWidth="2.5" />
          <path d="M90 20 V50 H150 V20" fill="none" stroke="var(--text-2)" strokeWidth="2.5" />
          <rect x="100" y="12" width="40" height="14" rx="2" fill="var(--surface)" stroke={stroke} strokeWidth="2.5" />
          <rect x="100" y="43" width="40" height="14" rx="2" fill="var(--surface)" stroke={stroke} strokeWidth="2.5" />
          <line x1="20" y1="48" x2="40" y2="48" stroke="var(--text)" strokeWidth="3" />
          <line x1="25" y1="56" x2="35" y2="56" stroke="var(--text)" strokeWidth="5" />
          <circle cx="100" cy="84" r="10" fill="var(--surface)" stroke="var(--text)" strokeWidth="2" />
          <text x="100" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">A</text>
        </svg>
      );
    case 'charges':
      return (
        <svg viewBox="0 0 200 100">
          {[60, 140].map((x) => (
            <g key={x}>
              <line x1={x} y1="52" x2={x} y2="86" stroke="var(--text-3)" strokeWidth="4" />
              <circle cx={x} cy="40" r="13" fill="#fca5a5" stroke="var(--text)" strokeWidth="1.5" />
              <text x={x} y="45" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--text)">+</text>
            </g>
          ))}
          <line x1="44" y1="40" x2="16" y2="40" stroke="var(--danger)" strokeWidth="3" />
          <line x1="156" y1="40" x2="184" y2="40" stroke="var(--danger)" strokeWidth="3" />
          <rect x="40" y="86" width="40" height="10" rx="2" fill="var(--text-2)" />
        </svg>
      );
    case 'wire-force':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="55" y="70" width="90" height="22" rx="5" fill="var(--text-3)" />
          <rect x="70" y="38" width="60" height="32" rx="3" fill="#64748b" />
          <rect x="76" y="38" width="48" height="14" fill="var(--surface)" />
          <rect x="80" y="40" width="40" height="10" rx="2" fill="#dc2626" opacity="0.85" />
          <line x1="10" y1="45" x2="190" y2="45" stroke="#b45309" strokeWidth="3" />
          <line x1="100" y1="40" x2="100" y2="14" stroke="var(--danger)" strokeWidth="3" />
          <path d="M94 20 L100 10 L106 20 Z" fill="var(--danger)" />
          <rect x="74" y="76" width="52" height="12" rx="2" fill="var(--text)" />
        </svg>
      );
    case 'reflection':
      return (
        <svg viewBox="0 0 200 100">
          <path d="M30 86 A70 70 0 0 1 170 86" fill="none" stroke="var(--text-3)" />
          <rect x="20" y="86" width="160" height="6" fill="#cbd5e1" stroke="var(--text-2)" />
          <line x1="100" y1="86" x2="100" y2="16" stroke="var(--text-2)" strokeDasharray="4 3" />
          <line x1="50" y1="30" x2="100" y2="86" stroke="#f59e0b" strokeWidth="3" />
          <line x1="100" y1="86" x2="150" y2="30" stroke="#f59e0b" strokeWidth="3" />
        </svg>
      );
    case 'pressure':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="20" y="22" width="70" height="70" fill="#93c5fd" opacity="0.75" />
          <path d="M20 10 V92 H90 V10" fill="none" stroke="var(--text-2)" strokeWidth="3" />
          <path d="M55 10 V58 M47 58 L63 58 L59 52 L51 52 Z" fill="var(--surface)" stroke="var(--text)" strokeWidth="2" />
          <path d="M55 10 V4 H130 V70" fill="none" stroke="var(--text-3)" strokeWidth="3" />
          <path d="M130 30 V84 Q130 92 138 92 H152 Q160 92 160 84 V20" fill="none" stroke="var(--text-2)" strokeWidth="6" />
          <path d="M130 66 V84 Q130 90 138 90 H152 Q158 90 158 84 V40" fill="none" stroke="#60a5fa" strokeWidth="4" />
          <line x1="168" y1="40" x2="168" y2="66" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'double-slit':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="8" y="16" width="30" height="12" rx="2" fill="var(--text-2)" />
          <line x1="38" y1="22" x2="58" y2="22" stroke="#ef4444" strokeWidth="2.5" />
          <rect x="58" y="6" width="4" height="13" fill="var(--text)" />
          <rect x="58" y="25" width="4" height="13" fill="var(--text)" />
          <path d="M62 20 L150 8 L150 36 Z" fill="#ef4444" opacity="0.15" />
          <line x1="150" y1="4" x2="150" y2="40" stroke="var(--text)" strokeWidth="3" />
          <rect x="10" y="52" width="180" height="34" fill="#0b0b0f" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <rect key={i} x={16 + i * 20} y="52" width="8" height="34" fill="#ef4444" opacity={1 - Math.abs(i - 4) * 0.2} />
          ))}
        </svg>
      );
    case 'specific-heat':
      return (
        <svg viewBox="0 0 200 100">
          <path d="M20 30 V82 H80 V30" fill="#bfdbfe" stroke="var(--text-2)" strokeWidth="3" />
          <rect x="16" y="84" width="68" height="8" rx="2" fill="#ef4444" opacity="0.8" />
          <rect x="42" y="50" width="16" height="16" rx="2" fill="#cbd5e1" stroke="var(--text)" />
          <path d="M110 30 L116 88 H164 L170 30 Z" fill="#f8fafc" stroke="var(--text-3)" strokeWidth="6" />
          <path d="M115 52 L118 86 H162 L165 52 Z" fill="#93c5fd" opacity="0.8" />
          <rect x="150" y="10" width="6" height="70" rx="3" fill="var(--surface)" stroke="var(--text-2)" />
          <rect x="151.5" y="44" width="3" height="36" fill="#ef4444" />
        </svg>
      );
    case 'gas-laws':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="14" y="40" width="100" height="26" rx="3" fill="#fef9c3" stroke="var(--text-2)" strokeWidth="2" />
          <rect x="80" y="40" width="5" height="26" fill="var(--text-2)" />
          <rect x="85" y="49" width="44" height="8" fill="var(--text-3)" />
          <path d="M14 53 H6 V14 H156 V24" fill="none" stroke="var(--text-3)" strokeWidth="3" />
          <circle cx="156" cy="54" r="30" fill="var(--surface)" stroke="var(--text-2)" strokeWidth="3" />
          <line x1="156" y1="54" x2="174" y2="36" stroke="var(--danger)" strokeWidth="2.5" />
          <circle cx="156" cy="54" r="3" fill="var(--text)" />
        </svg>
      );
    case 'induction':
      return (
        <svg viewBox="0 0 200 100">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <ellipse key={i} cx={96 + i * 8} cy="38" rx="5" ry="24" fill="none" stroke="#b45309" strokeWidth="2.5" />
          ))}
          <rect x="20" y="30" width="30" height="16" fill="#3b82f6" stroke="var(--text)" />
          <rect x="50" y="30" width="30" height="16" fill="#ef4444" stroke="var(--text)" />
          <path d="M96 62 V88 H140 M144 62 V80 H140" fill="none" stroke="var(--text-3)" strokeWidth="2" />
          <rect x="140" y="66" width="52" height="30" rx="4" fill="var(--surface)" stroke="var(--text-2)" strokeWidth="2" />
          <line x1="166" y1="92" x2="178" y2="74" stroke="var(--danger)" strokeWidth="2" />
        </svg>
      );
    case 'capacitor':
      return (
        <svg viewBox="0 0 200 100">
          <rect x="60" y="10" width="6" height="74" fill="#94a3b8" stroke="var(--text)" />
          <rect x="94" y="10" width="6" height="74" fill="#94a3b8" stroke="var(--text)" />
          {[22, 40, 58, 76].map((y) => (
            <line key={y} x1="68" y1={y} x2="92" y2={y} stroke="var(--chart-2)" strokeWidth="1.5" />
          ))}
          <text x="50" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">+</text>
          <text x="110" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--chart-2)">−</text>
          <rect x="130" y="30" width="62" height="38" rx="5" fill="var(--text-2)" />
          <rect x="136" y="36" width="50" height="16" rx="2" fill="#0f172a" />
          <text x="161" y="48" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#5eead4">88.5 pF</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 200 100">
          <rect x="40" y="18" width="120" height="66" rx="4" fill="none" stroke="var(--text-2)" strokeWidth="3" />
          <rect x="80" y="10" width="40" height="16" rx="3" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={52 + i * 20} cy="84" r="4" fill={stroke} />
          ))}
        </svg>
      );
  }
}
