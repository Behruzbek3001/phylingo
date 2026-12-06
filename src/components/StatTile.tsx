import type { ReactNode } from 'react';

export function StatTile({ icon, value, label, color, soft }: { icon: ReactNode; value: ReactNode; label: string; color: string; soft: string }) {
  return (
    <div className="card stat-tile">
      <div className="stat-icon" style={{ background: soft, color }}>
        {icon}
      </div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}
