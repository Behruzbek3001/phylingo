import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Flag, Inbox, Lightbulb } from 'lucide-react';
import { signInPath } from '../utils/nav';
import { useLang, useT } from '../i18n';
import { HelpTabs } from './Help';
import { ReportDialog, REPORT_TYPE_LABEL } from '../components/ReportDialog';
import { liveToken } from '../services/liveApi';
import { myTickets, sendSuggestion, type StudentTicket, type SuggestionCategory, type TicketStatus } from '../services/support';
import { formatDate } from '../utils/date';

export const CATEGORY_LABEL: Record<SuggestionCategory, string> = {
  lessons: 'Lessons',
  avatars: 'Avatars',
  labs: 'Laboratory',
  accessibility: 'Accessibility',
  other: 'Something else',
};
export const STATUS_LABEL: Record<TicketStatus, string> = {
  new: 'Received',
  triaged: 'Being looked at',
  'in-progress': 'In progress',
  resolved: 'Resolved',
  declined: 'Closed',
};

function SignInFirst({ next }: { next: string }) {
  const t = useT();
  return (
    <div className="card stack-sm">
      <p>{t('Sign in so that we can give you a reference and tell you what happens next.')}</p>
      <Link className="btn btn-primary" to={signInPath(next)}>
        {t('Sign in')}
      </Link>
    </div>
  );
}

/** /help/suggest — send an idea with a category, title and description; get a reference. */
export function Suggestions() {
  const t = useT();
  const lang = useLang();
  const [category, setCategory] = useState<SuggestionCategory>('lessons');
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<StudentTicket | null>(null);
  const signedIn = !!liveToken();

  const submit = async () => {
    setSending(true);
    setError('');
    try {
      setDone(await sendSuggestion({ category, title: title.trim(), details: details.trim(), lang }));
    } catch (e) {
      setError((e as Error).message || t('Could not send. Check your connection and try again.'));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="page help-page" style={{ maxWidth: 680 }}>
      <h1 className="row" style={{ gap: 10 }}>
        <Lightbulb size={28} /> {t('Suggestions')}
      </h1>
      <HelpTabs />
      <p className="muted">{t('Ideas for new lessons, avatars, labs or making PhyLingo easier to use are welcome. Each idea is read by a person.')}</p>
      {!signedIn ? (
        <SignInFirst next="/help/reports" />
      ) : done ? (
        <div className="card stack report-receipt" role="status">
          <CheckCircle2 size={36} className="text-success" aria-hidden="true" />
          <h2>{t('Thank you for your idea')}</h2>
          <p>
            {t('Your reference is')} <strong className="mono">{done.ref}</strong>. {t('You can follow its status in My reports.')}
          </p>
          <div className="row-wrap">
            <Link className="btn btn-secondary" to="/help/reports">
              {t('My reports')}
            </Link>
            <button className="btn btn-ghost" onClick={() => (setDone(null), setTitle(''), setDetails(''))}>
              {t('Send another idea')}
            </button>
          </div>
        </div>
      ) : (
        <form
          className="card stack"
          onSubmit={(e) => {
            e.preventDefault();
            void submit();
          }}
        >
          <fieldset className="report-types">
            <legend className="small" style={{ fontWeight: 700 }}>
              {t('Category')}
            </legend>
            <div className="chip-row">
              {(Object.keys(CATEGORY_LABEL) as SuggestionCategory[]).map((c) => (
                <button type="button" key={c} className={`chip ${category === c ? 'active' : ''}`} aria-pressed={category === c} onClick={() => setCategory(c)}>
                  {t(CATEGORY_LABEL[c])}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="stack-sm">
            <span className="small" style={{ fontWeight: 700 }}>
              {t('Short title')}
            </span>
            <input className="input" value={title} maxLength={120} onChange={(e) => setTitle(e.target.value)} placeholder={t('For example: a lab about lenses')} required minLength={3} />
          </label>
          <label className="stack-sm">
            <span className="small" style={{ fontWeight: 700 }}>
              {t('Describe your idea')}
            </span>
            <textarea className="input" rows={5} maxLength={2000} value={details} onChange={(e) => setDetails(e.target.value)} />
          </label>
          {error && (
            <p className="small text-danger" role="alert">
              {error}
            </p>
          )}
          <button className="btn btn-primary" type="submit" disabled={sending || title.trim().length < 3}>
            {sending ? t('Sending…') : t('Send idea')}
          </button>
        </form>
      )}
    </div>
  );
}

/** /help/reports — the student's own reports and suggestions, with their status and replies. */
export function MyReports() {
  const t = useT();
  const lang = useLang();
  const [list, setList] = useState<StudentTicket[] | null>(null);
  const [error, setError] = useState('');
  const [report, setReport] = useState(false);
  const signedIn = !!liveToken();
  const load = () =>
    myTickets()
      .then(setList)
      .catch((e) => setError((e as Error).message));
  useEffect(() => {
    if (signedIn) void load();
  }, [signedIn]);

  return (
    <div className="page help-page" style={{ maxWidth: 680 }}>
      <h1 className="row" style={{ gap: 10 }}>
        <Inbox size={28} /> {t('My reports')}
      </h1>
      <HelpTabs />
      <div className="row-wrap" style={{ marginBottom: 12 }}>
        <button className="btn btn-primary" onClick={() => setReport(true)} disabled={!signedIn}>
          <Flag size={16} /> {t('Report a problem')}
        </button>
        <Link className="btn btn-secondary" to="/help/suggest">
          <Lightbulb size={16} /> {t('Suggest an idea')}
        </Link>
      </div>
      {!signedIn ? (
        <SignInFirst next="/help/reports" />
      ) : error ? (
        <p className="small text-danger">{error}</p>
      ) : !list ? (
        <p className="muted">{t('Loading…')}</p>
      ) : !list.length ? (
        <p className="muted">{t('You have not sent any reports or suggestions yet.')}</p>
      ) : (
        <ul className="ticket-list">
          {list.map((x) => (
            <li key={x.ref} className="card ticket" data-ref={x.ref}>
              <div className="ticket-head">
                <strong className="mono">{x.ref}</strong>
                <span className={`badge status-${x.status}`}>{t(STATUS_LABEL[x.status])}</span>
              </div>
              <p className="ticket-title">{x.kind === 'suggestion' ? t(CATEGORY_LABEL[x.category ?? 'other']) + ' · ' + x.title : t(REPORT_TYPE_LABEL[x.type ?? 'broken'])}</p>
              <p className="tiny muted">{t('Sent {date}', { date: formatDate(new Date(x.createdAt), lang) })}</p>
              {x.updates.map((u) => (
                <div key={u.at} className="ticket-reply">
                  <span className="tiny muted">{t('Reply from PhyLingo · {date}', { date: formatDate(new Date(u.at), lang) })}</span>
                  <p className="small">{u.text}</p>
                </div>
              ))}
            </li>
          ))}
        </ul>
      )}
      {report && <ReportDialog type="general" onClose={() => (setReport(false), void load())} />}
    </div>
  );
}
