import { tNow } from '../i18n';
import { useEffect, type MutableRefObject, type ReactNode } from 'react';
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import type { ExperimentTrial } from '../types';
import { useT } from '../i18n';

export const PLANETS = [
  { name: 'Earth', g: 9.81 },
  { name: 'Moon', g: 1.62 },
  { name: 'Mars', g: 3.71 },
  { name: 'Jupiter', g: 24.79 },
];

/** One row of measurements, or a message (translation key) explaining why nothing can be recorded yet. */
export type Snapshot = Record<string, number> | string;

/**
 * Contract between a simulation and the Laboratory workspace. The simulation exposes its current
 * measurements through `bridge`; the workspace owns the recorded trials and passes them back so a
 * simulation can plot them.
 */
export interface SimProps {
  guided?: boolean;
  bridge: MutableRefObject<(() => Snapshot) | null>;
  trials: ExperimentTrial[];
}

export function useSnapshot(bridge: SimProps['bridge'], fn: () => Snapshot) {
  useEffect(() => {
    bridge.current = fn;
  });
  useEffect(() => () => void (bridge.current = null), [bridge]);
}

export function PlanetPicker({ value, onChange }: { value: number; onChange: (i: number) => void }) {
  const t = useT();
  return (
    <div>
      <span className="label">
        {t('Gravity')} g = {PLANETS[value].g} m/s²
      </span>
      <div className="segmented">
        {PLANETS.map((p, i) => (
          <button key={p.name} className={i === value ? 'active' : ''} onClick={() => onChange(i)}>
            {t(p.name)}
          </button>
        ))}
      </div>
    </div>
  );
}

export const SPEEDS = [0.25, 0.5, 1, 2];

/** Play / pause / single-step / speed / reset — shared by every time-based simulation. */
export function Transport({ running, onToggle, onStep, onReset, speed, onSpeed, disabled, startLabel, children }: { running: boolean; onToggle: () => void; onStep?: () => void; onReset: () => void; speed?: number; onSpeed?: (s: number) => void; disabled?: boolean; startLabel?: string; children?: ReactNode }) {
  const t = useT();
  return (
    <div className="row-wrap transport" style={{ justifyContent: 'center' }}>
      <button className="btn btn-primary" onClick={onToggle} disabled={disabled}>
        {running ? <Pause size={18} /> : <Play size={18} />} {running ? t('Pause') : (startLabel ?? t('Play'))}
      </button>
      {onStep && (
        <button className="btn btn-secondary" onClick={onStep} disabled={running || disabled} title={t('Advance one small time step')}>
          <StepForward size={16} /> {t('Step')}
        </button>
      )}
      {children}
      {onSpeed && (
        <div className="segmented" role="group" aria-label={t('Playback speed')}>
          {SPEEDS.map((s) => (
            <button key={s} className={s === speed ? 'active' : ''} onClick={() => onSpeed(s)}>
              {s}×
            </button>
          ))}
        </div>
      )}
      <button className="btn btn-ghost" onClick={onReset}>
        <RotateCcw size={16} /> {t('Reset')}
      </button>
    </div>
  );
}

export function Toggle({ label, checked, onChange, note }: { label: string; checked: boolean; onChange: (v: boolean) => void; note?: string }) {
  return (
    <div className="row" style={{ justifyContent: 'space-between' }}>
      <span className="label" style={{ margin: 0 }}>
        {tNow(label)} {note && <span className="faint">{tNow(note)}</span>}
      </span>
      <button className="switch" role="switch" aria-checked={checked} aria-label={tNow(label)} onClick={() => onChange(!checked)} />
    </div>
  );
}
