import { useMemo, useState } from 'react';
import { Check, Shirt, Shuffle, Smile, Sparkles, Wand2 } from 'lucide-react';
import { useT } from '../i18n';
import { Modal } from './Modal';
import { DEFAULT_CHOICE, PARTS, decodeChoice, encodeChoice, isMakerId, makerArt, randomChoice, type Choice, type Part } from '../data/avatarMaker';

const GROUPS: { id: Part['group']; label: string; icon: typeof Smile }[] = [
  { id: 'face', label: 'Face', icon: Smile },
  { id: 'hair', label: 'Hair and hats', icon: Wand2 },
  { id: 'clothes', label: 'Clothes', icon: Shirt },
  { id: 'scene', label: 'Background and props', icon: Sparkles },
];

/** The avatar drawn at a given size from a choice (ids keep gradients apart). */
function Preview({ choice, size, uid }: { choice: Choice; size: number; uid: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" style={{ display: 'block' }}>
      {makerArt(uid, choice)}
    </svg>
  );
}

/**
 * v9: build your own avatar from parts — skin, eyes, mouth, glasses, hairstyle and colour, hats,
 * outfit, background, shapes and a physics prop. Every option shows a small preview of the
 * student's own avatar with that option, so they see what they pick.
 */
export function AvatarMaker({ current, onClose, onUse }: { current?: string | null; onClose: () => void; onUse: (id: string) => void }) {
  const t = useT();
  const [choice, setChoice] = useState<Choice>(() => (isMakerId(current) ? decodeChoice(current!) : { ...DEFAULT_CHOICE }));
  const [group, setGroup] = useState<Part['group']>('face');
  const id = useMemo(() => encodeChoice(choice), [choice]);
  const set = (k: Part['key'], i: number) => setChoice((c) => ({ ...c, [k]: i }));

  return (
    <Modal onClose={onClose} label={t('Make your own avatar')}>
      <div className="stack avatar-maker" data-avatar-maker>
        <h2>{t('Make your own avatar')}</h2>
        <div className="avatar-maker-top">
          <div className="avatar-maker-preview" data-maker-preview={id}>
            <Preview choice={choice} size={150} uid={`${id}-big`} />
          </div>
          <div className="stack-sm">
            <p className="small muted">{t('Pick each part. Every choice shows a little preview of your avatar.')}</p>
            <div className="row-wrap" style={{ gap: 8 }} aria-hidden="true">
              <Preview choice={choice} size={48} uid={`${id}-m`} />
              <Preview choice={choice} size={32} uid={`${id}-s`} />
            </div>
            <div className="row-wrap" style={{ gap: 8 }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setChoice(randomChoice())} data-maker-random>
                <Shuffle size={15} /> {t('Surprise me')}
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onUse(id)} data-maker-use>
                <Check size={15} /> {t('Use this avatar')}
              </button>
            </div>
          </div>
        </div>

        <div className="tabs avatar-maker-tabs" role="tablist">
          {GROUPS.map((g) => (
            <button key={g.id} type="button" role="tab" aria-selected={group === g.id} className={`chip ${group === g.id ? 'on' : ''}`} onClick={() => setGroup(g.id)} data-maker-tab={g.id}>
              <g.icon size={15} /> {t(g.label)}
            </button>
          ))}
        </div>

        {PARTS.filter((p) => p.group === group).map((p) => {
          const colour = p.options.every((o) => o.swatch);
          return (
            <section key={p.key} className="stack-sm" data-maker-part={p.key}>
              <div className="eyebrow">{t(p.label)}</div>
              <div className={colour ? 'maker-swatches' : 'maker-options'} role="radiogroup" aria-label={t(p.label)}>
                {p.options.map((o, i) => {
                  const on = choice[p.key] === i;
                  return colour ? (
                    <button
                      key={o.value + i}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      aria-label={t(o.label)}
                      title={t(o.label)}
                      className={`maker-swatch ${on ? 'on' : ''}`}
                      style={{ background: o.swatch }}
                      onClick={() => set(p.key, i)}
                    />
                  ) : (
                    <button key={o.value + i} type="button" role="radio" aria-checked={on} title={t(o.label)} className={`maker-option ${on ? 'on' : ''}`} onClick={() => set(p.key, i)}>
                      <Preview choice={{ ...choice, [p.key]: i }} size={52} uid={`mk-opt-${p.key}-${i}`} />
                      <span className="tiny">{t(o.label)}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </Modal>
  );
}
