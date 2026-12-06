import { tNow } from '../i18n';

const C = { beam: '#a16207', beamDark: '#713f12', support: '#475569', up: '#0f766e', down: '#dc2626', load: '#2563eb', text: 'var(--text)', text3: 'var(--text-3)' };

/**
 * v7: an exact, labelled force diagram of a beam on two supports — the one a calculation is done
 * from. Weight at the centre, the load at its distance, reactions R_A and R_B pushing up (their
 * values are left as "?" so the diagram never gives the answer away), and dimension lines.
 *   params: length (m), weight (N), load (N), loadAt (m from the left support), person (0/1)
 */
export function BeamSupports({ params = {} }: { params?: Record<string, number | string> }) {
  const L = Number(params.length ?? 4);
  const W = Number(params.weight ?? 200);
  const P = Number(params.load ?? 600);
  const a = Number(params.loadAt ?? 1);
  const x0 = 60;
  const x1 = 420;
  const sx = (m: number) => x0 + ((x1 - x0) * m) / L;
  const y = 120;
  const arrow = (x: number, yFrom: number, yTo: number, color: string, label: React.ReactNode, side: 'left' | 'right' = 'right') => {
    const dir = yTo > yFrom ? 1 : -1;
    return (
      <g>
        <line x1={x} y1={yFrom} x2={x} y2={yTo - dir * 9} stroke={color} strokeWidth="3.5" />
        <path d={`M${x - 7} ${yTo - dir * 11} L${x} ${yTo} L${x + 7} ${yTo - dir * 11}z`} fill={color} />
        <text x={x + (side === 'right' ? 9 : -9)} y={(yFrom + yTo) / 2 + 4} textAnchor={side === 'right' ? 'start' : 'end'} fontSize="13" fontWeight="800" fill={color}>
          {label}
        </text>
      </g>
    );
  };
  const desc = tNow('A {L} m beam on supports at both ends: its weight {W} N acts at the centre, a {P} N load acts {a} m from the left support, and the supports push up with unknown forces R_A and R_B.').replace('{L}', String(L)).replace('{W}', String(W)).replace('{P}', String(P)).replace('{a}', String(a));
  return (
    <figure className="beam-diagram" style={{ margin: 0 }}>
      <svg viewBox="0 0 480 250" className="viz-svg" role="img" aria-label={desc}>
        {/* beam */}
        <rect x={x0} y={y - 8} width={x1 - x0} height={16} rx={3} fill={C.beam} stroke={C.beamDark} strokeWidth="1.5" />
        {/* supports (triangles) */}
        {[x0, x1].map((x, i) => (
          <g key={i}>
            <path d={`M${x} ${y + 8} L${x - 16} ${y + 36} L${x + 16} ${y + 36}z`} fill={C.support} />
            <line x1={x - 24} y1={y + 37} x2={x + 24} y2={y + 37} stroke={C.support} strokeWidth="3" />
            <text x={x} y={y + 54} textAnchor="middle" fontSize="13" fontWeight="800" fill={C.text}>
              {i === 0 ? 'A' : 'B'}
            </text>
          </g>
        ))}
        {/* reactions: up, values unknown */}
        {arrow(x0, y - 8, y - 70, C.up, <>R<tspan baselineShift="sub" fontSize="10">A</tspan> = ?</>, 'right')}
        {arrow(x1, y - 8, y - 70, C.up, <>R<tspan baselineShift="sub" fontSize="10">B</tspan> = ?</>, 'left')}
        {/* weight at the centre */}
        {arrow(sx(L / 2), y + 8, y + 62, C.down, `W = ${W} N`, 'right')}
        <circle cx={sx(L / 2)} cy={y} r={3.5} fill="#fff" stroke={C.beamDark} strokeWidth="1.5" />
        {/* the load */}
        {arrow(sx(a), y - 64, y - 8, C.load, `${P} N`, 'right')}
        {/* dimensions */}
        <g stroke={C.text3} strokeWidth="1.2" fill="none">
          <path d={`M${x0} ${y + 74} H${sx(a)}`} />
          <path d={`M${x0} ${y + 68} v12 M${sx(a)} ${y + 68} v12`} />
          <path d={`M${x0} ${y + 100} H${x1}`} />
          <path d={`M${x0} ${y + 94} v12 M${x1} ${y + 94} v12`} />
        </g>
        <text x={(x0 + sx(a)) / 2} y={y + 70} textAnchor="middle" fontSize="12" fill={C.text}>
          {a} m
        </text>
        <text x={(x0 + x1) / 2} y={y + 120} textAnchor="middle" fontSize="12" fill={C.text}>
          {L} m
        </text>
      </svg>
    </figure>
  );
}
