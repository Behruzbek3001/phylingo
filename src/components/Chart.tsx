import { useId } from 'react';

export interface ChartSeries {
  label?: string;
  points: [number, number][];
  color?: string;
  dashed?: boolean;
  /** Fill area between line and y=0. */
  area?: boolean;
  /** Draw as scatter points instead of a line. */
  dots?: boolean;
}

interface Props {
  series: ChartSeries[];
  xLabel: string;
  yLabel: string;
  xMax?: number;
  yMax?: number;
  yMin?: number;
  height?: number;
  /** Vertical marker (e.g. current time in a simulation). */
  marker?: { x: number; y?: number };
  legend?: boolean;
  /** viewBox width — use a larger value for charts that span a wide container so text stays readable. */
  width?: number;
}

const PALETTE = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)'];

function niceStep(range: number, target = 5) {
  const raw = range / target;
  const mag = 10 ** Math.floor(Math.log10(raw || 1));
  const n = raw / mag;
  return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag;
}

function fmt(v: number) {
  if (Math.abs(v) >= 1000) return `${+(v / 1000).toFixed(1)}k`;
  return `${+v.toFixed(2)}`;
}

/** Lightweight, dependency-free line chart used by simulations and graph questions. */
export function Chart({ series, xLabel, yLabel, xMax, yMax, yMin, height = 220, marker, legend, width = 480 }: Props) {
  const clip = useId().replace(/:/g, '');
  const W = width;
  const H = height;
  const pad = { l: 52, r: 16, t: 14, b: 40 };
  const all = series.flatMap((s) => s.points);
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const x1 = xMax ?? Math.max(1e-9, ...xs, 1);
  let y0 = yMin ?? Math.min(0, ...ys);
  // With no data yet (a simulation that has not started), fall back to a unit range.
  let y1 = yMax ?? (ys.length ? Math.max(...ys, 1e-9) : 1);
  if (y1 - y0 <= 1e-9 || !Number.isFinite(y1 - y0)) y1 = y0 + 1;
  const xStep = niceStep(x1);
  const yStep = niceStep(y1 - y0);
  y1 = Math.ceil(y1 / yStep) * yStep;
  y0 = Math.floor(y0 / yStep) * yStep;
  const X = (x: number) => pad.l + (x / x1) * (W - pad.l - pad.r);
  const Y = (y: number) => pad.t + (1 - (y - y0) / (y1 - y0)) * (H - pad.t - pad.b);

  const xTicks: number[] = [];
  for (let v = 0; v <= x1 + xStep*1e-7; v += xStep) xTicks.push(v);
  const yTicks: number[] = [];
  for (let v = y0; v <= y1 + yStep*1e-7; v += yStep) yTicks.push(v);

  return (
    <figure style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`Graph of ${yLabel} against ${xLabel}`} style={{ display: 'block', overflow: 'visible' }}>
        <defs>
          <clipPath id={clip}>
            <rect x={pad.l} y={pad.t - 2} width={W - pad.l - pad.r} height={H - pad.t - pad.b + 4} />
          </clipPath>
        </defs>
        {yTicks.map((v) => (
          <g key={`y${v}`}>
            <line x1={pad.l} x2={W - pad.r} y1={Y(v)} y2={Y(v)} stroke="var(--chart-grid)" strokeWidth={Math.abs(v) < 1e-9 ? 1.5 : 1} />
            <text x={pad.l - 8} y={Y(v) + 4} textAnchor="end" fontSize="11" fill="var(--text-3)">
              {fmt(v)}
            </text>
          </g>
        ))}
        {xTicks.map((v) => (
          <g key={`x${v}`}>
            <line x1={X(v)} x2={X(v)} y1={pad.t} y2={H - pad.b} stroke="var(--chart-grid)" />
            <text x={X(v)} y={H - pad.b + 16} textAnchor="middle" fontSize="11" fill="var(--text-3)">
              {fmt(v)}
            </text>
          </g>
        ))}
        <text x={(pad.l + W - pad.r) / 2} y={H - 4} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text-2)">
          {xLabel}
        </text>
        <text transform={`translate(13 ${(pad.t + H - pad.b) / 2}) rotate(-90)`} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text-2)">
          {yLabel}
        </text>
        <g clipPath={`url(#${clip})`}>
          {series.map((s, i) => {
            if (!s.points.length) return null;
            const color = s.color ?? PALETTE[i % PALETTE.length];
            if (s.dots) return null; // drawn after the clipped group so points on the axes are not cut in half
            const d = s.points.map((p, j) => `${j ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
            return (
              <g key={i}>
                {s.area && (
                  <path d={`${d}L${X(s.points[s.points.length - 1][0])},${Y(0)}L${X(s.points[0][0])},${Y(0)}Z`} fill={color} opacity={0.12} />
                )}
                <path d={d} fill="none" stroke={color} strokeWidth={2.5} strokeDasharray={s.dashed ? '6 5' : undefined} strokeLinejoin="round" strokeLinecap="round" />
                {s.label && !legend && s.points.length > 0 && (
                  <text x={X(s.points[s.points.length - 1][0]) - 4} y={Y(s.points[s.points.length - 1][1]) - 8} textAnchor="end" fontSize="13" fontWeight="800" fill={color}>
                    {s.label}
                  </text>
                )}
              </g>
            );
          })}
          {marker && (
            <>
              <line x1={X(marker.x)} x2={X(marker.x)} y1={pad.t} y2={H - pad.b} stroke="var(--text-3)" strokeDasharray="3 4" />
              {marker.y !== undefined && <circle cx={X(marker.x)} cy={Y(marker.y)} r={5} fill="var(--chart-1)" stroke="var(--surface)" strokeWidth={2} />}
            </>
          )}
        </g>
        {series.map((s, i) =>
          s.dots ? (
            <g key={'d' + i}>
              {s.points
                .filter((p) => p[0] >= -1e-9 && p[0] <= x1 * (1 + 1e-9) && p[1] >= y0 - 1e-9 && p[1] <= y1 + 1e-9)
                .map((p, j) => (
                  <circle key={j} cx={X(p[0])} cy={Y(p[1])} r={5} fill={s.color ?? PALETTE[i % PALETTE.length]} stroke="var(--surface)" strokeWidth={1.5} />
                ))}
            </g>
          ) : null,
        )}
      </svg>
      {legend && (
        <figcaption className="row-wrap tiny" style={{ justifyContent: 'center', marginTop: 4 }}>
          {series.map((s, i) =>
            s.label ? (
              <span key={i} className="row" style={{ gap: 6 }}>
                <span style={{ width: 14, height: 3, borderRadius: 2, background: s.color ?? PALETTE[i % PALETTE.length], display: 'inline-block' }} />
                {s.label}
              </span>
            ) : null,
          )}
        </figcaption>
      )}
    </figure>
  );
}
