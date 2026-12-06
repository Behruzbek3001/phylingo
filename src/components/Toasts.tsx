import { dismissToast, useToasts } from '../state/store';
import { Icon } from './Icon';
import { Piko } from './Piko';
import { useT } from '../i18n';

const TONE: Record<string, [string, string]> = {
  achievement: ['var(--mastered)', 'var(--mastered-soft)'],
  xp: ['var(--xp)', 'var(--xp-soft)'],
  quest: ['var(--primary)', 'var(--primary-soft)'],
  league: ['var(--info)', 'var(--info-soft)'],
  info: ['var(--streak)', 'var(--streak-soft)'],
  certificate: ['var(--mastered)', 'var(--mastered-soft)'],
};

export function Toasts() {
  const toasts = useToasts();
  const t = useT();
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((x) => {
        const [c, s] = TONE[x.kind] ?? TONE.info;
        return (
          <button key={x.id} className="toast" onClick={() => dismissToast(x.id)} aria-label={`${t(x.title, x.vars)} — ${t('dismiss')}`}>
            {x.kind === 'achievement' || x.kind === 'certificate' ? (
              <Piko mood="celebrating" size={48} />
            ) : (
              <div className="stat-icon" style={{ color: c, background: s }}>
                <Icon name={x.icon ?? 'Star'} size={20} />
              </div>
            )}
            <div>
              {x.kind === 'achievement' && <div className="eyebrow">{t('Achievement unlocked')}</div>}
              <div style={{ fontWeight: 750 }}>{t(x.title, x.vars)}</div>
              {x.body && <div className="small muted">{t(x.body, x.vars)}</div>}
            </div>
          </button>
        );
      })}
    </div>
  );
}
