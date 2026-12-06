import { useT } from '../i18n';

interface Props {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}

export function Slider({ label: raw, value, min, max, step = 1, unit, onChange, format }: Props) {
  const label = useT()(raw);
  return (
    <label className="slider">
      <span className="slider-head">
        <span>{label}</span>
        <span className="slider-value">
          {format ? format(value) : value}
          {unit && <small> {unit}</small>}
        </span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} aria-label={label} />
    </label>
  );
}
