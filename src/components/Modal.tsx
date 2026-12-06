import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useT } from '../i18n';

/**
 * Accessible dialog: Escape closes, focus moves in on open, is trapped while open, and returns on close.
 *
 * It is rendered at the end of <body>, not where it is used. A dialog opened from the top bar would
 * otherwise be positioned relative to the bar (its backdrop blur creates a containing block) and open
 * partly above the screen. On small screens it becomes a bottom sheet that scrolls, with a close
 * button that stays at the top.
 */
/**
 * initialFocus: 'action' (default) focuses the first real action; 'heading' focuses the dialog's
 * heading (or Close when there is none) so nothing is triggered by an accidental Enter — used for
 * menus whose actions are destructive (Remove friend, Block).
 */
export function Modal({ onClose, children, label, initialFocus = 'action' }: { onClose: () => void; children: ReactNode; label: string; initialFocus?: 'action' | 'heading' }) {
  const ref = useRef<HTMLDivElement>(null);
  const t = useT();
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const focusables = () => Array.from(ref.current?.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])') ?? []).filter((el) => !el.hasAttribute('disabled'));
    const heading = ref.current?.querySelector<HTMLElement>('h1, h2, h3');
    if (initialFocus === 'heading') {
      if (heading) {
        heading.tabIndex = -1;
        heading.focus();
      } else ref.current?.querySelector<HTMLElement>('.modal-close')?.focus();
    }
    // Otherwise the first real action, not the corner close button.
    else (focusables().find((el) => !el.classList.contains('modal-close')) ?? focusables()[0])?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose();
      if (e.key !== 'Tab') return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last.focus());
      else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first.focus());
    };
    window.addEventListener('keydown', onKey);
    // The page behind does not scroll while a dialog is open.
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return createPortal(
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={label} ref={ref}>
        <button type="button" className="modal-close" onClick={onClose} aria-label={t('Close')}>
          <X size={20} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
