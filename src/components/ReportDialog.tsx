import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Flag } from 'lucide-react';
import { Modal } from './Modal';
import { useLang, useT } from '../i18n';
import { liveToken } from '../services/liveApi';
import { sendReport, type ReportItem, type ReportType, type StudentTicket } from '../services/support';
import { actions } from '../state/store';
import { heartsInfo } from '../state/selectors';
import { trustedNow } from '../utils/clock';

/**
 * A short, readable summary of the app's state on this device, attached to reports about lessons,
 * hearts or the app (the student can untick it). Hearts and lesson progress live on the device, so
 * this is what lets staff check a reported heart or daily-lesson problem.
 */
export function appStateSummary(): string {
  const s = actions.snapshot();
  const now = trustedNow();
  const h = heartsInfo(s, now);
  const d = s.daily;
  const iso = (n?: number | string) => (n ? new Date(n).toISOString() : '—');
  return [
    `time ${new Date(now).toISOString()} (device clock ${Math.round((Date.now() - now) / 1000)} s off)`,
    `hearts ${h.current}/${h.max}, last refill ${iso(s.hearts.lastRegenAt)}, next in ${Math.round(h.msToNext / 60000)} min`,
    d ? `daily ${d.day} ${d.tz}: ${d.lessonId} reserved ${iso(d.reservedAt)}${d.completedAt ? `, completed ${iso(d.completedAt)}` : ''} (${d.source})` : 'daily: none',
    `course ${s.currentCourseId}, language ${s.settings.language}, path ${location.pathname}`,
  ].join('\n');
}
const STATE_TYPES: ReportType[] = ['physics', 'broken', 'question', 'narration', 'translation'];

/** What a student can say is wrong, for each thing they can report. */
const TYPES_FOR: Record<string, ReportType[]> = {
  tutor: ['tutor', 'physics', 'translation'],
  question: ['physics', 'question', 'translation', 'narration', 'broken'],
  user: ['user'],
  message: ['message'],
  general: ['physics', 'broken', 'translation', 'narration', 'tutor', 'question'],
};
export const REPORT_TYPE_LABEL: Record<ReportType, string> = {
  physics: 'Wrong physics or answer',
  broken: 'Something does not work',
  translation: 'Translation problem',
  narration: 'Narration problem',
  tutor: 'Unhelpful or wrong tutor answer',
  question: 'Unclear question',
  user: 'Inappropriate profile or behaviour',
  message: 'Inappropriate message',
};

/** A small flag button that opens the report form for one item. */
export function ReportFlag({ type, item, label }: { type: keyof typeof TYPES_FOR | ReportType; item?: ReportItem; label?: string }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="btn btn-ghost btn-xs report-flag" onClick={() => setOpen(true)} aria-label={label ?? t('Report a problem')} title={label ?? t('Report a problem')}>
        <Flag size={14} />
      </button>
      {open && <ReportDialog type={type} item={item} onClose={() => setOpen(false)} />}
    </>
  );
}

/**
 * One report form for everything a student can report: a tutor answer, a question, a profile or a
 * chat message. The item is attached automatically (for a message the server re-reads it from the
 * conversation, so a report cannot misquote it). The student gets a reference to follow.
 */
export function ReportDialog({ type, item, onClose }: { type: keyof typeof TYPES_FOR | ReportType; item?: ReportItem; onClose: () => void }) {
  const t = useT();
  const lang = useLang();
  const options = TYPES_FOR[type] ?? [type as ReportType];
  const [choice, setChoice] = useState<ReportType>(options[0]);
  const [details, setDetails] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<StudentTicket | null>(null);
  const [withState, setWithState] = useState(true);
  const offerState = STATE_TYPES.includes(choice);
  const signedIn = !!liveToken();

  const submit = async () => {
    setSending(true);
    setError('');
    try {
      const full = offerState && withState ? `${details}\n\n[App state]\n${appStateSummary()}`.trim() : details;
      setDone(await sendReport({ type: choice, title: t(REPORT_TYPE_LABEL[choice]), details: full, item, lang }));
    } catch (e) {
      setError((e as Error).message || t('Could not send. Check your connection and try again.'));
    } finally {
      setSending(false);
    }
  };

  return (
    <Modal onClose={onClose} label={t('Report a problem')}>
      {done ? (
        <div className="stack report-receipt" role="status">
          <CheckCircle2 size={36} className="text-success" aria-hidden="true" />
          <h2>{t('Thanks — we received your report')}</h2>
          <p>
            {t('Your reference is')} <strong className="mono">{done.ref}</strong>.{' '}
            {t('You can follow its status in My reports.')}
          </p>
          <div className="row-wrap">
            <Link className="btn btn-secondary" to="/help/reports" onClick={onClose}>
              {t('My reports')}
            </Link>
            <button className="btn btn-primary" onClick={onClose}>
              {t('Done')}
            </button>
          </div>
        </div>
      ) : (
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            void submit();
          }}
        >
          <h2>
            <Flag size={20} aria-hidden="true" /> {t('Report a problem')}
          </h2>
          {item?.label && <p className="small muted report-item">{item.label}</p>}
          {item?.text && <blockquote className="report-quote">{item.text.length > 300 ? item.text.slice(0, 300) + '…' : item.text}</blockquote>}
          {options.length > 1 && (
            <fieldset className="report-types">
              <legend className="small">{t('What is wrong?')}</legend>
              {options.map((o) => (
                <label key={o} className="radio-row">
                  <input type="radio" name="report-type" checked={choice === o} onChange={() => setChoice(o)} /> {t(REPORT_TYPE_LABEL[o])}
                </label>
              ))}
            </fieldset>
          )}
          <label className="stack-sm">
            <span className="small">{t('Details (optional)')}</span>
            <textarea className="input" rows={4} maxLength={2000} value={details} onChange={(e) => setDetails(e.target.value)} placeholder={t('What did you expect, and what happened?')} />
          </label>
          {offerState && (
            <label className="radio-row small">
              <input type="checkbox" checked={withState} onChange={(e) => setWithState(e.target.checked)} /> {t('Include app details (hearts, today’s lesson, time) to help us check')}
            </label>
          )}
          {(type === 'user' || type === 'message') && <p className="tiny muted">{t('Reports about people are reviewed by a moderator. The student is not told who reported them.')}</p>}
          {!signedIn && <p className="small">{t('Sign in to send reports, so we can tell you what happened.')}</p>}
          {error && (
            <p className="small text-danger" role="alert">
              {error}
            </p>
          )}
          <button className="btn btn-primary" type="submit" disabled={sending || !signedIn}>
            {sending ? t('Sending…') : t('Send report')}
          </button>
        </form>
      )}
    </Modal>
  );
}
