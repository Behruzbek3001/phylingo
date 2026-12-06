import { tNow } from '../i18n';
import type { ReactNode } from 'react';

/** SVG arrow drawn with a computed head so it needs no <marker> ids. */
export function Arrow({ x1, y1, x2, y2, color, width = 3, label, labelOffset = 14, head = 10 }: { x1: number; y1: number; x2: number; y2: number; color: string; width?: number; label?: ReactNode; labelOffset?: number; head?: number }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return null;
  const ux = dx / len;
  const uy = dy / len;
  const h = Math.min(head, len * 0.6);
  const bx = x2 - ux * h;
  const by = y2 - uy * h;
  const px = -uy * h * 0.55;
  const py = ux * h * 0.55;
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`} fill={color} />
      {label && (
        <text x={x2 + ux * labelOffset} y={y2 + uy * labelOffset + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={color}>
          {typeof label === 'string' ? tNow(label) : label}
        </text>
      )}
    </g>
  );
}

export function VizControls({ children }: { children: ReactNode }) {
  return <div className="viz-controls">{children}</div>;
}

export function Readouts({ items }: { items: { label: string; value: ReactNode; tone?: string }[] }) {
  return (
    <div className="readouts">
      {items.map((i) => (
        <div key={i.label} className="readout">
          <span className="readout-label">{tNow(i.label)}</span>
          <span className="readout-value" style={i.tone ? { color: i.tone } : undefined}>
            {i.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export const C = {
  primary: 'var(--primary)',
  blue: 'var(--chart-2)',
  amber: 'var(--chart-3)',
  red: 'var(--danger)',
  green: 'var(--success)',
  text: 'var(--text)',
  text2: 'var(--text-2)',
  text3: 'var(--text-3)',
  grid: 'var(--chart-grid)',
  surface: 'var(--surface)',
  surface2: 'var(--surface-2)',
  surface3: 'var(--surface-3)',
  border: 'var(--border-strong)',
};

export const fmt = (v: number, d = 2) => (Math.abs(v) >= 1000 ? Math.round(v).toLocaleString() : `${+v.toFixed(d)}`);
