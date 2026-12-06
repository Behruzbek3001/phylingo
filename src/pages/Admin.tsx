import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Ban, CircleCheck, CircleX, CreditCard, ClipboardList, Search, UserCog, Eye, Inbox, Lightbulb, Lock, RefreshCw, ScrollText, ShieldCheck, Stethoscope, Users } from 'lucide-react';
import { call, liveToken } from '../services/liveApi';
import { Modal } from '../components/Modal';
import {
  adminAudit,
  adminDiagnostics,
  adminMe,
  adminOverview,
  adminRoles,
  adminSaveHelp,
  adminSetRole,
  adminTicket,
  adminTicketAction,
  adminTickets,
  helpOverrides,
  type DiagQuery,
  type Diagnostics,
  type Overview,
  type Role,
  type StaffTicket,
  type TicketStatus,
  adminBilling,
  type BillingCheck,
  adminUsers,
  adminBlockUser,
  type AdminUser,
} from '../services/support';
import { REPORT_TYPE_LABEL } from '../components/ReportDialog';
import { CATEGORY_LABEL, STATUS_LABEL } from './Support';
import { HELP_ARTICLES } from '../data/helpArticles';
import { translate } from '../i18n';

/*
 * /admin — the staff dashboard. It is an internal tool, written in English. The page only shows
 * what the server allows: every admin/* route checks the caller's role on the server, so hiding a
 * tab here is a convenience, not the protection.
 *   moderator: Overview, Reports, Suggestions, Diagnostics
 *   admin:     also Help content, Roles and the Audit log
 * Private conversations cannot be read here; a message report carries only that message.
 */
type Tab = 'overview' | 'analytics' | 'users' | 'report' | 'suggestion' | 'diagnostics' | 'help' | 'roles' | 'audit';
const STATUSES: TicketStatus[] = ['new', 'triaged', 'in-progress', 'resolved', 'declined'];
const when = (at: number) => new Date(at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
/** The time zone every time on this page is shown in (the staff member's device). */
const TZ = (() => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
})();
type QueueFilter = TicketStatus | 'open' | 'all';
const inFilter = (x: { status: TicketStatus }, f: QueueFilter) => (f === 'all' ? true : f === 'open' ? x.status !== 'resolved' && x.status !== 'declined' : x.status === f);
const FILTER_LABEL = (f: QueueFilter) => (f === 'open' ? 'Open' : f === 'all' ? 'All' : STATUS_LABEL[f]);
const errText = (e: unknown) => (e as Error).message || 'Something went wrong.';

export function Admin() {
  const [me, setMe] = useState<{ role: Role; uid: string } | null | 'signed-out' | 'error'>(null);
  const [tab, setTab] = useState<Tab>('overview');
  // v7: an Overview total opens its queue already filtered; Diagnose carries the ticket's context.
  const [filters, setFilters] = useState<Record<'report' | 'suggestion', QueueFilter>>({ report: 'open', suggestion: 'open' });
  const [diag, setDiag] = useState<Partial<DiagQuery> | null>(null);
  useEffect(() => {
    if (!liveToken()) return setMe('signed-out');
    adminMe()
      .then(setMe)
      .catch(() => setMe('error'));
  }, []);

  if (me === null) return <div className="page"><p className="muted">Checking your access…</p></div>;
  if (me === 'signed-out')
    return (
      <div className="page" style={{ maxWidth: 560 }}>
        <h1>Staff dashboard</h1>
        <p>Sign in with your staff account.</p>
        <Link className="btn btn-primary" to="/account?next=%2Fadmin">Sign in</Link>
      </div>
    );
  if (me === 'error')
    return (
      <div className="page" style={{ maxWidth: 560 }}>
        <h1>Staff dashboard</h1>
        <p>The server could not be reached. Try again later.</p>
      </div>
    );
  if (!me.role)
    return (
      <div className="page" style={{ maxWidth: 560 }} data-admin="forbidden">
        <h1>Staff dashboard</h1>
        <p>This page is for PhyLingo staff, and this account has no staff role.</p>
        <p className="small muted">
          If you run this PhyLingo, add this account’s player id to <code>ADMIN_PLAYER_IDS</code> in the server’s environment settings, then sign in again.
          Your player id: <code className="mono">{me.uid}</code>
        </p>
      </div>
    );

  const tabs: { id: Tab; label: string; icon: typeof Inbox; admin?: boolean }[] = [
    { id: 'overview', label: 'Overview', icon: ClipboardList },
    { id: 'analytics', label: 'Learning funnel', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: UserCog },
    { id: 'report', label: 'Reports', icon: Inbox },
    { id: 'suggestion', label: 'Suggestions', icon: Lightbulb },
    { id: 'diagnostics', label: 'Diagnostics', icon: Stethoscope },
    { id: 'help', label: 'Help content', icon: ScrollText, admin: true },
    { id: 'roles', label: 'Roles', icon: Users, admin: true },
    { id: 'audit', label: 'Audit log', icon: ShieldCheck, admin: true },
  ];
  const openQueue = (kind: 'report' | 'suggestion', status: QueueFilter) => {
    setFilters((f) => ({ ...f, [kind]: status }));
    setTab(kind);
  };
  return (
    <div className="page admin-page" data-admin={me.role}>
      <div className="page-header">
        <div>
          <h1>Staff dashboard</h1>
          <p className="small muted">
            Signed in as <code className="mono">{me.uid}</code> · role <strong>{me.role}</strong> · times shown in <strong>{TZ}</strong>
          </p>
        </div>
      </div>
      <nav className="help-tabs admin-tabs" aria-label="Dashboard sections">
        {tabs
          .filter((x) => !x.admin || me.role === 'admin')
          .map(({ id, label, icon: I }) => (
            <button key={id} className={tab === id ? 'active' : ''} aria-pressed={tab === id} onClick={() => setTab(id)}>
              <I size={16} /> {label}
            </button>
          ))}
      </nav>
      {tab === 'overview' && me.role === 'admin' && <BillingCard />}
      {tab === 'overview' && <OverviewTab onOpenQueue={openQueue} />}
      {(tab === 'report' || tab === 'suggestion') && (
        <Queue
          key={tab}
          kind={tab}
          me={me.uid}
          filter={filters[tab]}
          setFilter={(f) => setFilters((x) => ({ ...x, [tab]: f }))}
          onDiagnose={(q) => {
            setDiag(q);
            setTab('diagnostics');
          }}
        />
      )}
      {tab === 'diagnostics' && <DiagnosticsTab initial={diag} />}
      {tab === 'users' && <UsersTab admin={me.role === 'admin'} onDiagnose={(uid) => (setDiag({ uid }), setTab('diagnostics'))} />}
      {tab === 'help' && <HelpTab />}
      {tab === 'roles' && <RolesTab me={me.uid} />}
      {tab === 'audit' && <AuditTab />}
      {tab === 'analytics' && <AnalyticsTab />}
    </div>
  );
}

/** What each Overview number counts, so nobody has to guess. */
const METRICS: { key: 'students' | 'newStudents' | 'dailyLessonsCompleted' | 'reports' | 'suggestions'; label: string; define: string }[] = [
  { key: 'students', label: 'Students with a profile', define: 'All time: signed-in students who saved a username. Guests are not counted.' },
  { key: 'newStudents', label: 'New profiles', define: 'Profiles first saved inside the range.' },
  { key: 'dailyLessonsCompleted', label: 'Daily lessons completed', define: 'Counted lessons (one per student per learning day) finished inside the range. Reviews and practice are not counted.' },
  { key: 'reports', label: 'Reports', define: 'Problem reports sent inside the range, whatever their status now.' },
  { key: 'suggestions', label: 'Suggestions', define: 'Ideas sent inside the range, whatever their status now.' },
];

function OverviewTab({ onOpenQueue }: { onOpenQueue: (kind: 'report' | 'suggestion', status: QueueFilter) => void }) {
  const [days, setDays] = useState(30);
  const [o, setO] = useState<Overview | null>(null);
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const to = Date.now();
    setError('');
    adminOverview(to - days * 86_400_000, to)
      .then(setO)
      .catch((e) => setError(errText(e)));
  }, [days, tick]);
  if (error) return <p className="text-danger">{error}</p>;
  if (!o) return <p className="muted">Loading…</p>;
  const byKind = o.byKind ?? { report: {}, suggestion: {} };
  return (
    <section className="stack" data-admin-overview>
      <div className="row-wrap admin-range">
        <label className="row" style={{ gap: 8 }}>
          <span className="small">Date range</span>
          <select className="input" style={{ width: 'auto' }} value={days} onChange={(e) => setDays(Number(e.target.value))}>
            <option value={1}>Last 24 hours</option>
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
            <option value={365}>Last 365 days</option>
          </select>
        </label>
        <button className="btn btn-ghost btn-sm" onClick={() => setTick((n) => n + 1)}>
          <RefreshCw size={14} /> Refresh
        </button>
      </div>
      <p className="tiny muted" data-overview-meta>
        Range {when(o.from)} – {when(o.to)} ({TZ}). A rolling window ending when the numbers were read. Updated {when(o.generatedAt ?? o.to)}; the numbers do not refresh by themselves.
      </p>
      <div className="admin-tiles">
        {METRICS.map((m) => (
          <div key={m.key} className="card admin-tile" data-metric={m.key}>
            <span className="admin-tile-n">{o[m.key]}</span>
            <span className="small">
              {m.label}
              {m.key !== 'students' && <span className="muted"> · in range</span>}
            </span>
            <span className="tiny muted">{m.define}</span>
          </div>
        ))}
      </div>
      {(['report', 'suggestion'] as const).map((kind) => {
        const counts = byKind[kind];
        const total = Object.values(counts).reduce((a, b) => a + b, 0);
        return (
          <div key={kind} className="card">
            <h2 className="section-title">{kind === 'report' ? 'Reports' : 'Suggestions'} sent in range, by status now</h2>
            {total ? (
              <div className="chip-row">
                {STATUSES.filter((s) => counts[s]).map((s) => (
                  <button key={s} className="chip" data-open-queue={`${kind}:${s}`} onClick={() => onOpenQueue(kind, s)} title={`Open the ${kind} queue filtered to “${STATUS_LABEL[s]}”`}>
                    {STATUS_LABEL[s]}: <strong>{counts[s]}</strong>
                  </button>
                ))}
              </div>
            ) : (
              <p className="small muted">None in this range.</p>
            )}
            <p className="tiny muted" style={{ marginTop: 6 }}>Select a total to open that queue with the same filter. The queue lists all tickets, not only this range.</p>
          </div>
        );
      })}
    </section>
  );
}

function Queue({ kind, me, filter, setFilter, onDiagnose }: { kind: 'report' | 'suggestion'; me: string; filter: QueueFilter; setFilter: (f: QueueFilter) => void; onDiagnose: (q: Partial<DiagQuery>) => void }) {
  const [list, setList] = useState<StaffTicket[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [error, setError] = useState('');
  const load = useCallback(
    () =>
      adminTickets(kind)
        .then(setList)
        .catch((e) => setError(errText(e))),
    [kind],
  );
  useEffect(() => {
    void load();
  }, [load]);
  if (error) return <p className="text-danger">{error}</p>;
  if (!list) return <p className="muted">Loading…</p>;
  const noun = kind === 'report' ? 'reports' : 'suggestions';
  // The ticket being worked on stays in view even after its status leaves the current filter.
  const shown = list.filter((x) => x.ref === open || inFilter(x, filter));
  const assignee = (x: StaffTicket) => (x.assignee ? (x.assignee === me ? 'you' : x.assigneeName || x.assignee) : null);
  return (
    <section className="stack" data-queue={kind} data-filter={filter}>
      <div className="chip-row" role="group" aria-label="Filter by status">
        {(['open', 'all', ...STATUSES] as const).map((s) => (
          <button key={s} className={`chip ${filter === s ? 'active' : ''}`} aria-pressed={filter === s} onClick={() => setFilter(s)}>
            {FILTER_LABEL(s)} ({list.filter((x) => inFilter(x, s)).length})
          </button>
        ))}
      </div>
      <p className="tiny muted">{kind === 'report' ? 'Ordered by urgency: reports about people and messages first, then wrong physics and broken features, oldest first within each.' : 'Newest ideas need triage; oldest first.'}</p>
      {!list.length ? (
        <div className="card empty-state" data-queue-empty="queue">
          <Inbox size={28} />
          <p>The {kind} queue is empty: no student has sent {kind === 'report' ? 'a report' : 'a suggestion'} yet.</p>
        </div>
      ) : !shown.length ? (
        <div className="card empty-state" data-queue-empty="filter">
          <p>
            No {noun} match the filter “{FILTER_LABEL(filter)}”. {list.length} {list.length === 1 ? kind : noun} exist in other statuses.
          </p>
          <button className="btn btn-secondary btn-sm" onClick={() => setFilter('all')}>
            Show all {list.length}
          </button>
        </div>
      ) : null}
      <ul className="ticket-list">
        {shown.map((x) => (
          <li key={x.ref} className="card ticket" data-ref={x.ref}>
            <button className="ticket-open" onClick={() => setOpen(open === x.ref ? null : x.ref)} aria-expanded={open === x.ref}>
              <span className="ticket-head">
                <strong className="mono">{x.ref}</strong>
                <span className={`badge status-${x.status}`}>{STATUS_LABEL[x.status]}</span>
              </span>
              <span className="ticket-title">
                {kind === 'report' ? REPORT_TYPE_LABEL[x.type ?? 'broken'] : `${CATEGORY_LABEL[x.category ?? 'other']} · ${x.title}`}
                {kind === 'report' && x.urgency >= 3 && <span className="badge warning" style={{ marginLeft: 6 }}>safety</span>}
              </span>
              <span className="tiny muted" data-assignee>
                {when(x.createdAt)} · {assignee(x) ? `assigned to ${assignee(x)}` : 'unassigned'}
              </span>
            </button>
            {open === x.ref && <TicketDetail ticketRef={x.ref} me={me} onChanged={load} onDiagnose={onDiagnose} />}
          </li>
        ))}
      </ul>
    </section>
  );
}

function TicketDetail({ ticketRef, me, onChanged, onDiagnose }: { ticketRef: string; me: string; onChanged: () => void; onDiagnose: (q: Partial<DiagQuery>) => void }) {
  const [t, setT] = useState<StaffTicket | null>(null);
  const [note, setNote] = useState('');
  const [reply, setReply] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    adminTicket(ticketRef)
      .then(setT)
      .catch((e) => setError(errText(e)));
  }, [ticketRef]);
  const act = async (action: 'assign' | 'note' | 'status' | 'reply', fields: Record<string, unknown>, after?: () => void) => {
    setBusy(true);
    setError('');
    try {
      setT(await adminTicketAction(ticketRef, action, fields));
      after?.();
      onChanged();
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(false);
    }
  };
  if (!t) return error ? <p className="text-danger small">{error}</p> : <p className="small muted">Loading…</p>;
  return (
    <div className="ticket-detail stack-sm">
      <dl className="admin-dl small">
        <dt>From</dt>
        <dd>
          <code className="mono">{t.uid}</code>{' '}
          <button
            className="btn btn-ghost btn-xs"
            data-diagnose
            // Three days before the ticket to one day after: the usual window for a lesson or streak problem.
            onClick={() => onDiagnose({ uid: t.uid, ticket: t.ref, reason: `Ticket ${t.ref}`, from: t.createdAt - 3 * 86_400_000, to: t.createdAt + 86_400_000 })}
          >
            Diagnose
          </button>
        </dd>
        <dt>Assigned to</dt>
        <dd data-assignee>{t.assignee ? (t.assignee === me ? 'You' : t.assigneeName || t.assignee) : 'Nobody yet'}</dd>
        <dt>Language</dt>
        <dd>{t.lang === 'uz' ? 'Uzbek' : 'English'}</dd>
        {t.details && (
          <>
            <dt>What they wrote</dt>
            <dd className="pre">{t.details}</dd>
          </>
        )}
        {t.item && (t.item.label || t.item.text) && (
          <>
            <dt>Reported item</dt>
            <dd>
              {t.item.kind && <span className="badge">{t.item.kind}</span>} {t.item.label} {t.item.id && <code className="mono tiny">{t.item.id}</code>}
              {t.item.from && <div className="tiny muted">Sent by {t.item.from}{t.item.at ? ` at ${when(t.item.at)}` : ''}</div>}
              {t.item.text && <blockquote className="report-quote">{t.item.text}</blockquote>}
            </dd>
          </>
        )}
      </dl>
      <div className="row-wrap">
        <button className="btn btn-secondary btn-sm" disabled={busy} onClick={() => void act('assign', { to: t.assignee === me ? null : 'me' })}>
          {t.assignee === me ? 'Unassign me' : t.assignee ? 'Take over (assign to me)' : 'Assign to me'}
        </button>
      </div>
      <fieldset className="admin-box">
        <legend className="small">Status (the reason goes to the audit log)</legend>
        <div className="row-wrap">
          <label className="sr-only" htmlFor={`reason-${t.ref}`}>Reason for the status change</label>
          <input id={`reason-${t.ref}`} className="input" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason, e.g. fixed in the lesson text" style={{ flex: '1 1 220px' }} />
          {STATUSES.filter((s) => s !== t.status).map((s) => (
            <button key={s} className="btn btn-ghost btn-sm" disabled={busy || reason.trim().length < 3} onClick={() => void act('status', { status: s, reason }, () => setReason(''))}>
              Mark {STATUS_LABEL[s].toLowerCase()}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="admin-box admin-internal" data-internal-notes>
        <legend className="small">
          <Lock size={13} /> Internal notes · staff only, never shown to the student
        </legend>
        {t.notes.length === 0 && <p className="tiny muted">No notes yet.</p>}
        {t.notes.map((n) => (
          <p key={n.at} className="small admin-note">
            <span className="tiny muted">
              {when(n.at)} · {n.by === me ? 'you' : n.byName || n.by}
            </span>
            <br />
            {n.text}
          </p>
        ))}
        <div className="row-wrap">
          <label className="sr-only" htmlFor={`note-${t.ref}`}>Internal note</label>
          <input id={`note-${t.ref}`} className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add an internal note (staff only)" style={{ flex: '1 1 220px' }} />
          <button className="btn btn-secondary btn-sm" disabled={busy || !note.trim()} onClick={() => void act('note', { text: note }, () => setNote(''))}>
            <Lock size={14} /> Save internal note
          </button>
        </div>
      </fieldset>
      <fieldset className="admin-box admin-public" data-student-replies>
        <legend className="small">
          <Eye size={13} /> Reply to the student · visible under their My reports
        </legend>
        {t.updates.length === 0 && <p className="tiny muted">No replies sent yet.</p>}
        {t.updates.map((u) => (
          <p key={u.at} className="small ticket-reply">
            <span className="tiny muted">{when(u.at)} · sent to the student</span>
            <br />
            {u.text}
          </p>
        ))}
        <label className="sr-only" htmlFor={`reply-${t.ref}`}>Reply to the student</label>
        <textarea id={`reply-${t.ref}`} className="input" rows={3} value={reply} onChange={(e) => setReply(e.target.value)} placeholder={t.lang === 'uz' ? 'Reply in Uzbek — the student will see this' : 'Reply in English — the student will see this'} />
        <button className="btn btn-primary btn-sm" disabled={busy || !reply.trim()} onClick={() => void act('reply', { text: reply }, () => setReply(''))}>
          <Eye size={14} /> Send reply to the student
        </button>
      </fieldset>
      {error && <p className="small text-danger">{error}</p>}
    </div>
  );
}

const dayInput = (ms?: number | null) => (ms ? new Date(ms - new Date(ms).getTimezoneOffset() * 60_000).toISOString().slice(0, 10) : '');
const fromDay = (v: string, end = false) => (v ? new Date(`${v}T${end ? '23:59:59' : '00:00:00'}`).getTime() : undefined);

function DiagnosticsTab({ initial }: { initial: Partial<DiagQuery> | null }) {
  const [uid, setUid] = useState(initial?.uid ?? '');
  const [ticket, setTicket] = useState(initial?.ticket ?? '');
  const [reason, setReason] = useState(initial?.reason ?? '');
  const [from, setFrom] = useState(dayInput(initial?.from));
  const [to, setTo] = useState(dayInput(initial?.to));
  const [d, setD] = useState<Diagnostics | null>(null);
  const [error, setError] = useState('');
  const run = async () => {
    setError('');
    try {
      setD(await adminDiagnostics({ uid: uid.trim(), reason: reason.trim(), ticket: ticket.trim() || undefined, from: fromDay(from), to: fromDay(to, true) }));
    } catch (e) {
      setError(errText(e));
    }
  };
  return (
    <section className="stack" data-diagnostics>
      <p className="small muted">Look up one student’s server events to check a reported lesson or friend-streak problem. Every lookup is written to the audit log with your reason and the ticket.</p>
      {initial?.ticket && (
        <p className="small" data-diag-context>
          Opened from ticket <code className="mono">{initial.ticket}</code>: the student and a range around the report are filled in.
        </p>
      )}
      <div className="admin-form-grid">
        <label className="stack-xs">
          <span className="small">Student (player id)</span>
          <input className="input" value={uid} onChange={(e) => setUid(e.target.value)} placeholder="p-…" />
        </label>
        <label className="stack-xs">
          <span className="small">Ticket (optional)</span>
          <input className="input" value={ticket} onChange={(e) => setTicket(e.target.value)} placeholder="R-…" />
        </label>
        <label className="stack-xs">
          <span className="small">From ({TZ})</span>
          <input className="input" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
        </label>
        <label className="stack-xs">
          <span className="small">To ({TZ})</span>
          <input className="input" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
        </label>
        <label className="stack-xs admin-form-wide">
          <span className="small">Reason (audit log)</span>
          <input className="input" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Ticket R-…: lesson did not count" />
        </label>
      </div>
      <div className="row-wrap">
        <button className="btn btn-primary" disabled={!uid.trim() || reason.trim().length < 3} onClick={() => void run()}>
          Look up
        </button>
      </div>
      {error && <p className="text-danger small">{error}</p>}
      {d && (
        <div className="card stack-sm" data-diag-result>
          <p className="small">
            <strong>{d.uid}</strong>
            {d.ticket ? <> · ticket <code className="mono">{d.ticket}</code></> : null}
            {d.from || d.to ? <> · {d.from ? when(d.from) : 'start'} – {d.to ? when(d.to) : 'now'}</> : null}
          </p>
          <p className="small">
            Friends: {d.friends} · friend-streak days: {d.friendStreakDays.length ? d.friendStreakDays.join(', ') : 'none'}
          </p>
          <p className="tiny muted">{d.note}</p>
          {d.events.length ? (
            <div className="admin-scroll">
              <table className="plan-table admin-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Event</th>
                    <th>Outcome</th>
                    <th>Details</th>
                    <th>Event id</th>
                  </tr>
                </thead>
                <tbody>
                  {d.events.map((e) => {
                    const { at, type, outcome, id, ...rest } = e as Record<string, unknown> & { at: number; type: string };
                    return (
                      <tr key={String(id)}>
                        <td>{when(at)}</td>
                        <td>{type}</td>
                        <td>{String(outcome ?? '')}</td>
                        <td className="tiny">{Object.entries(rest).map(([k, v]) => `${k}: ${v}`).join(' · ')}</td>
                        <td className="mono tiny">{String(id)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="small muted">{d.totalEvents ? `No events in this range (${d.totalEvents} outside it). Widen the dates.` : 'No server events recorded for this student.'}</p>
          )}
        </div>
      )}
    </section>
  );
}

type LangText = { q: string; a: string };
interface EditableArticle {
  id: string;
  link: string;
  /** Built-in text per language, and the text being edited. */
  builtin: Record<'en' | 'uz', LangText>;
  text: Record<'en' | 'uz', LangText>;
  /** Which languages carry saved (custom) text. */
  saved: Record<'en' | 'uz', boolean>;
}
const same = (a: LangText, b: LangText) => a.q.trim() === b.q.trim() && a.a.trim() === b.a.trim();

function HelpTab() {
  const [items, setItems] = useState<EditableArticle[] | null>(null);
  const [reason, setReason] = useState('');
  const [msg, setMsg] = useState('');
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => {
    void helpOverrides()
      .catch(() => null)
      .then((server) => {
        const saved = Array.isArray(server) ? (server as { id: string; en?: LangText; uz?: LangText; link?: string }[]) : [];
        const base: EditableArticle[] = HELP_ARTICLES.map((x) => {
          const p = (lang: 'en' | 'uz') => x.a.map((a) => (typeof a === 'string' ? translate(lang, a) : translate(lang, a.text, a.params))).join('\n\n');
          const builtin = { en: { q: x.q, a: p('en') }, uz: { q: translate('uz', x.q), a: p('uz') } };
          return { id: x.id, link: x.link?.to ?? '', builtin, text: { en: { ...builtin.en }, uz: { ...builtin.uz } }, saved: { en: false, uz: false } };
        });
        // Each language is loaded on its own: a saved English text never replaces the Uzbek one.
        for (const s of saved) {
          let i = base.findIndex((b) => b.id === s.id);
          if (i < 0) {
            const empty = { q: '', a: '' };
            base.push({ id: s.id, link: s.link ?? '', builtin: { en: empty, uz: empty }, text: { en: { ...empty }, uz: { ...empty } }, saved: { en: false, uz: false } });
            i = base.length - 1;
          }
          for (const l of ['en', 'uz'] as const) {
            if (s[l]?.q) {
              base[i].text[l] = { q: s[l]!.q, a: s[l]!.a };
              base[i].saved[l] = true;
            }
          }
        }
        setItems(base);
      });
  }, []);
  const changed = useMemo(() => (items ?? []).filter((x) => (['en', 'uz'] as const).some((l) => x.saved[l] || !same(x.text[l], x.builtin[l]))), [items]);
  if (!items) return <p className="muted">Loading…</p>;
  const set = (i: number, l: 'en' | 'uz', field: 'q' | 'a', v: string) => setItems((xs) => xs!.map((x, j) => (j !== i ? x : { ...x, text: { ...x.text, [l]: { ...x.text[l], [field]: v } } })));
  const restore = (i: number, l: 'en' | 'uz') => setItems((xs) => xs!.map((x, j) => (j !== i ? x : { ...x, text: { ...x.text, [l]: { ...x.builtin[l] } }, saved: { ...x.saved, [l]: false } })));
  const save = async () => {
    setMsg('');
    // Only languages that differ from the built-in text are sent; the other language keeps the
    // built-in translation (and picks up its future fixes).
    const payload = changed
      .map((x) => ({
        id: x.id,
        link: x.link,
        en: !same(x.text.en, x.builtin.en) ? x.text.en : undefined,
        uz: !same(x.text.uz, x.builtin.uz) ? x.text.uz : undefined,
      }))
      .filter((x) => x.en || x.uz);
    try {
      await adminSaveHelp(payload, reason);
      setItems((xs) => xs!.map((x) => ({ ...x, saved: { en: !same(x.text.en, x.builtin.en), uz: !same(x.text.uz, x.builtin.uz) } })));
      setMsg(`Saved ${payload.length} article${payload.length === 1 ? '' : 's'}. Students see the new text the next time they open Help.`);
      setReason('');
    } catch (e) {
      setMsg(errText(e));
    }
  };
  const paras = (s: string) => s.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return (
    <section className="stack" data-help-editor>
      <p className="small muted">Edit the Help Center in English and Uzbek. Each language is saved on its own: a language you do not change keeps the built-in text. Separate paragraphs with an empty line.</p>
      {items.map((a, i) => (
        <details key={a.id} className="card" data-help-article={a.id}>
          <summary>
            <code className="mono tiny">{a.id}</code> {a.text.en.q || a.text.uz.q}{' '}
            {(['en', 'uz'] as const).map((l) =>
              !same(a.text[l], a.builtin[l]) ? (
                <span key={l} className="badge warning" style={{ marginLeft: 4 }} data-custom={l}>
                  {l === 'en' ? 'English' : 'Uzbek'}: custom text
                </span>
              ) : null,
            )}
          </summary>
          <div className="grid-2" style={{ gap: 12, marginTop: 8 }}>
            {(['en', 'uz'] as const).map((l) => {
              const name = l === 'en' ? 'English' : 'Uzbek';
              return (
                <div key={l} className="stack-sm" lang={l} data-help-lang={l}>
                  <strong className="small">{name}</strong>
                  <label className="stack-xs">
                    <span className="small">{name} question</span>
                    <input className="input" value={a.text[l].q} onChange={(e) => set(i, l, 'q', e.target.value)} />
                  </label>
                  <label className="stack-xs">
                    <span className="small">{name} answer</span>
                    <textarea className="input" rows={6} value={a.text[l].a} onChange={(e) => set(i, l, 'a', e.target.value)} />
                  </label>
                  {!same(a.text[l], a.builtin[l]) && !!a.builtin[l].q && (
                    <button className="btn btn-ghost btn-xs" onClick={() => restore(i, l)}>
                      Restore the built-in {name} text
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          <button className="btn btn-ghost btn-sm" style={{ marginTop: 8 }} aria-expanded={preview === a.id} onClick={() => setPreview(preview === a.id ? null : a.id)}>
            <Eye size={14} /> {preview === a.id ? 'Hide preview' : 'Preview both languages'}
          </button>
          {preview === a.id && (
            <div className="grid-2 help-preview" style={{ gap: 12, marginTop: 8 }} data-help-preview>
              {(['en', 'uz'] as const).map((l) => (
                <div key={l} className="card faq" lang={l}>
                  <div className="eyebrow">{l === 'en' ? 'English' : 'Uzbek'} · as students see it</div>
                  <strong>{a.text[l].q}</strong>
                  {paras(a.text[l].a).map((p) => (
                    <p key={p} className="small">
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          )}
        </details>
      ))}
      <div className="row-wrap">
        <label className="sr-only" htmlFor="help-reason">Reason for the change</label>
        <input id="help-reason" className="input" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason for the change (audit log)" style={{ flex: '1 1 260px' }} />
        <button className="btn btn-primary" disabled={reason.trim().length < 3} onClick={() => void save()}>
          Publish Help content
        </button>
      </div>
      {msg && <p className="small" role="status">{msg}</p>}
    </section>
  );
}

function RolesTab({ me }: { me: string }) {
  const [roles, setRoles] = useState<Record<string, 'admin' | 'moderator'> | null>(null);
  const [uid, setUid] = useState('');
  const [reason, setReason] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const load = () =>
    adminRoles()
      .then(setRoles)
      .catch((e) => setMsg(errText(e)));
  useEffect(() => {
    void load();
  }, []);
  const apply = (who: string, role: 'moderator' | 'admin' | 'none') => {
    setBusy(true);
    void adminSetRole(who, role, reason)
      .then(() => {
        setMsg(role === 'none' ? `Removed the role from ${who}.` : `Granted the ${role === 'admin' ? 'administrator' : 'moderator'} role to ${who}.`);
        setReason('');
        if (who === uid) setUid('');
        return load();
      })
      .catch((e) => setMsg(errText(e)))
      .finally(() => setBusy(false));
  };
  const canAct = reason.trim().length >= 3 && !busy;
  return (
    <section className="stack" data-roles>
      <p className="small muted">The initial administrators are set in the server configuration (ADMIN_PLAYER_IDS) and are not listed here. Roles granted below are stored in the database. Moderators handle tickets and diagnostics; only administrators change Help content and roles.</p>
      <label className="stack-xs">
        <span className="small">Reason for any change below (written to the audit log)</span>
        <input className="input" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. New moderator for the Uzbek queue" />
      </label>
      <h2 className="section-title">Staff granted here</h2>
      {!roles ? (
        <p className="muted">Loading…</p>
      ) : Object.keys(roles).length ? (
        <ul className="admin-role-list">
          {Object.entries(roles).map(([u, r]) => (
            <li key={u} className="card admin-role" data-role-row={u}>
              <span>
                <code className="mono">{u}</code> {u === me && <span className="badge">you</span>}
                <br />
                <span className="small">{r === 'admin' ? 'Administrator' : 'Moderator'}</span>
              </span>
              <span className="row-wrap">
                {r === 'moderator' ? (
                  <button className="btn btn-secondary btn-sm" disabled={!canAct} onClick={() => apply(u, 'admin')}>
                    Make administrator
                  </button>
                ) : (
                  <button className="btn btn-secondary btn-sm" disabled={!canAct || u === me} onClick={() => apply(u, 'moderator')}>
                    Change to moderator
                  </button>
                )}
                <button className="btn btn-ghost btn-sm text-danger" disabled={!canAct || u === me} onClick={() => apply(u, 'none')}>
                  Remove role
                </button>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="small muted">No roles granted from the dashboard yet.</p>
      )}
      <h2 className="section-title">Give someone a role</h2>
      <div className="row-wrap">
        <label className="sr-only" htmlFor="role-uid">Player id</label>
        <input id="role-uid" className="input" value={uid} onChange={(e) => setUid(e.target.value)} placeholder="Player id, e.g. p-…" style={{ flex: '1 1 200px' }} />
        <button className="btn btn-primary btn-sm" disabled={!canAct || !uid.trim()} onClick={() => apply(uid.trim(), 'moderator')}>
          Grant moderator role
        </button>
        <button className="btn btn-secondary btn-sm" disabled={!canAct || !uid.trim()} onClick={() => apply(uid.trim(), 'admin')}>
          Grant administrator role
        </button>
      </div>
      {reason.trim().length < 3 && <p className="tiny muted">Write a reason first; every role change is audited.</p>}
      {msg && <p className="small" role="status">{msg}</p>}
    </section>
  );
}

function AuditTab() {
  const [rows, setRows] = useState<{ at: number; actor?: string; by?: string; action: string; target?: string; reason?: string }[] | null>(null);
  const [error, setError] = useState('');
  const [action, setAction] = useState('all');
  const [who, setWho] = useState('all');
  const [q, setQ] = useState('');
  useEffect(() => {
    adminAudit()
      .then((r) => setRows(r.entries))
      .catch((e) => setError(errText(e)));
  }, []);
  if (error) return <p className="text-danger">{error}</p>;
  if (!rows) return <p className="muted">Loading…</p>;
  if (!rows.length) return <p className="muted">No privileged actions recorded yet.</p>;
  const actor = (r: (typeof rows)[number]) => r.actor ?? r.by ?? '';
  const group = (a: string) => a.split('.')[0];
  const groups = [...new Set(rows.map((r) => group(r.action)))];
  const people = [...new Set(rows.map(actor))];
  const needle = q.trim().toLowerCase();
  const shown = rows.filter((r) => (action === 'all' || group(r.action) === action) && (who === 'all' || actor(r) === who) && (!needle || `${r.action} ${r.target ?? ''} ${r.reason ?? ''}`.toLowerCase().includes(needle)));
  return (
    <section className="stack" data-audit>
      <div className="admin-form-grid">
        <label className="stack-xs">
          <span className="small">Action</span>
          <select className="input" value={action} onChange={(e) => setAction(e.target.value)}>
            <option value="all">All actions</option>
            {groups.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
        <label className="stack-xs">
          <span className="small">Staff member</span>
          <select className="input" value={who} onChange={(e) => setWho(e.target.value)}>
            <option value="all">Everyone</option>
            {people.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <label className="stack-xs admin-form-wide">
          <span className="small">Search target or reason</span>
          <input className="input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. R-1A2B or p-…" />
        </label>
      </div>
      <p className="tiny muted" aria-live="polite">
        {shown.length} of {rows.length} entries (newest first, last 200). Times in {TZ}.
      </p>
      {shown.length === 0 && <p className="small muted">No entries match these filters.</p>}
      <ul className="audit-list">
        {shown.map((r, i) => (
          <li key={i} className="audit-row" data-audit-row>
            <span className="audit-when">{when(r.at)}</span>
            <span className="audit-who mono">{actor(r)}</span>
            <span className="audit-action">
              <span className="badge">{r.action}</span>
            </span>
            <span className="audit-target mono">{r.target}</span>
            <span className="audit-reason">{r.reason || <span className="muted">—</span>}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** v9: payments status — why checkout is on or off, setting by setting (no secret values shown). */
function BillingCard() {
  const [b, setB] = useState<BillingCheck | null>(null);
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0);
  useEffect(() => {
    setB(null);
    adminBilling().then(setB, (e) => setError(errText(e)));
  }, [tick]);
  const good = (s: string) => s === 'ok';
  return (
    <section className="card stack-sm" data-admin-billing style={{ marginBottom: 16 }}>
      <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
        <h3 className="row" style={{ gap: 6, margin: 0 }}>
          <CreditCard size={18} /> Payments
        </h3>
        <button className="btn btn-ghost btn-sm" onClick={() => setTick((n) => n + 1)}>
          <RefreshCw size={14} /> Check again
        </button>
      </div>
      {error && <p className="text-danger small">{error}</p>}
      {!b && !error && <p className="muted small">Checking…</p>}
      {b && (
        <>
          <p className="small" data-billing-state={b.configured ? 'on' : 'off'}>
            {b.configured && b.provider === 'payme' ? (
              <>
                <strong>Checkout is on with Payme</strong> ({b.payme?.mode === 'test' ? 'test mode: no real money' : 'live: real payments'}).
              </>
            ) : b.configured ? (
              <>
                <strong>Checkout is on</strong> ({b.mode === 'live' ? 'live mode: real cards are charged' : 'test mode: use card 4242 4242 4242 4242'}).
              </>
            ) : (
              <>
                <strong>Checkout is off.</strong> Fix the settings marked below in Vercel → Project → Settings → Environment Variables (Production), then redeploy.
              </>
            )}
          </p>
          {b.payme && (
            <div className="stack-sm" data-admin-payme>
              <strong className="small">
                Payme {b.provider === 'payme' ? '(used by the Plans page)' : '(not set up)'} · {b.payme.mode === 'test' ? 'test checkout (checkout.test.paycom.uz)' : 'live checkout'}
              </strong>
              <ul className="stack-sm" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {b.payme.vars.map((v) => (
                  <li key={v.name} className="row small" style={{ gap: 6 }} data-billing-var={v.name}>
                    {good(v.status) ? <CircleCheck size={16} color="var(--success, #16a34a)" /> : <CircleX size={16} color="var(--danger, #dc2626)" />}
                    <code className="mono">{v.name}</code> <span className={good(v.status) ? 'muted' : ''}>{v.status === 'ok' ? 'set' : v.status}</span>
                  </li>
                ))}
                {b.payme.prices && (
                  <li className="small muted">
                    Prices: Orbit · Explorer {b.payme.prices.plus?.monthly}, Pulsar · Scholar {b.payme.prices.pro?.monthly} (30 days per payment)
                  </li>
                )}
                <li className="small">
                  In the Payme cabinet set the cashbox endpoint to <code className="mono">{b.payme.endpoint}</code> and the account field to <code className="mono">order_id</code>.
                </li>
              </ul>
            </div>
          )}
          <strong className="small">Stripe {b.provider === 'stripe' ? '(used by the Plans page)' : b.provider === 'payme' ? '(not used while Payme is set up)' : ''}</strong>
          <ul className="stack-sm" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {b.vars.map((v) => (
              <li key={v.name} className="row small" style={{ gap: 6 }} data-billing-var={v.name}>
                {good(v.status) ? <CircleCheck size={16} color="var(--success, #16a34a)" /> : <CircleX size={16} color="var(--danger, #dc2626)" />}
                <code className="mono">{v.name}</code> <span className={good(v.status) ? 'muted' : ''}>{v.status === 'ok' ? 'set' : v.status}</span>
              </li>
            ))}
            {b.stripe && (
              <li className="row small" style={{ gap: 6 }}>
                {good(b.stripe.key) ? <CircleCheck size={16} color="var(--success, #16a34a)" /> : <CircleX size={16} color="var(--danger, #dc2626)" />}
                Stripe accepts the key: {b.stripe.key === 'ok' ? 'yes' : b.stripe.key}
              </li>
            )}
            {b.stripe?.prices.map((p) => (
              <li key={p.plan} className="row small" style={{ gap: 6 }}>
                {good(p.status) ? <CircleCheck size={16} color="var(--success, #16a34a)" /> : <CircleX size={16} color="var(--danger, #dc2626)" />}
                {p.plan === 'plus' ? 'Orbit · Explorer' : 'Pulsar · Scholar'} price: {p.status === 'ok' ? `${((p.amount ?? 0) / 100).toFixed(2)} ${(p.currency ?? '').toUpperCase()} a month` : p.status}
              </li>
            ))}
            {b.stripe?.checkout && b.stripe.checkout !== 'not tried' && (
              <li className="row small" style={{ gap: 6 }} data-billing-checkout>
                {good(b.stripe.checkout) ? <CircleCheck size={16} color="var(--success, #16a34a)" /> : <CircleX size={16} color="var(--danger, #dc2626)" />}
                Opens a payment page: {b.stripe.checkout === 'ok' ? 'yes' : b.stripe.checkout}
              </li>
            )}
          </ul>
        </>
      )}
    </section>
  );
}

const ago = (t: number | null) => {
  if (!t) return 'never';
  const m = Math.round((Date.now() - t) / 60_000);
  if (m < 2) return 'just now';
  if (m < 60) return `${m} min ago`;
  if (m < 48 * 60) return `${Math.round(m / 60)} h ago`;
  return `${Math.round(m / 1440)} days ago`;
};

/** v9: every student with an account — who is active, and blocking or unblocking (administrators). */
function UsersTab({ admin, onDiagnose }: { admin: boolean; onDiagnose: (uid: string) => void }) {
  const [q, setQ] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'' | 'active' | 'blocked'>('');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<Awaited<ReturnType<typeof adminUsers>> | null>(null);
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0);
  const [acting, setActing] = useState<AdminUser | null>(null);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    setError('');
    adminUsers({ q: query, page, filter }).then(setData, (e) => setError(errText(e)));
  }, [query, page, filter, tick]);
  const act = async () => {
    if (!acting) return;
    setBusy(true);
    try {
      await adminBlockUser(acting.uid, !acting.blocked, reason.trim());
      setActing(null);
      setReason('');
      setTick((n) => n + 1);
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(false);
    }
  };
  const pages = data ? Math.max(1, Math.ceil(data.total / data.size)) : 1;
  return (
    <section className="stack" data-admin-users>
      {data && (
        <div className="admin-tiles">
          <div className="card admin-tile"><span className="admin-tile-n">{data.activeLast15min}</span><span className="small">Active now</span><span className="tiny muted">used the app in the last 15 minutes</span></div>
          <div className="card admin-tile"><span className="admin-tile-n">{filter || query ? data.total : data.total}</span><span className="small">{filter === 'blocked' ? 'Blocked' : filter === 'active' ? 'Active today' : query ? 'Matching' : 'Students with an account'}</span></div>
          <div className="card admin-tile"><span className="admin-tile-n">{data.blockedCount}</span><span className="small">Blocked</span></div>
        </div>
      )}
      <form
        className="row-wrap"
        style={{ gap: 8 }}
        onSubmit={(e) => {
          e.preventDefault();
          setPage(0);
          setQuery(q.trim());
        }}
      >
        <input className="input" style={{ flex: 1, minWidth: 200 }} placeholder="Search by name, @username or player id" value={q} onChange={(e) => setQ(e.target.value)} data-users-search />
        <button className="btn btn-secondary"><Search size={15} /> Search</button>
        <select className="input" style={{ width: 'auto' }} value={filter} onChange={(e) => (setPage(0), setFilter(e.target.value as typeof filter))} aria-label="Show">
          <option value="">Everyone</option>
          <option value="active">Active in the last 24 hours</option>
          <option value="blocked">Blocked</option>
        </select>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTick((n) => n + 1)}><RefreshCw size={14} /> Refresh</button>
      </form>
      {error && <p className="text-danger small">{error}</p>}
      {!data && !error && <p className="muted">Loading…</p>}
      {data && !data.users.length && <p className="muted">No students match.</p>}
      {data && data.users.length > 0 && (
        <div className="admin-table-wrap">
          <table className="admin-table" data-users-table>
            <thead>
              <tr><th>Student</th><th>Joined</th><th>Last active</th><th>Status</th><th /></tr>
            </thead>
            <tbody>
              {data.users.map((u) => (
                <tr key={u.uid} data-user-row={u.uid} data-blocked={u.blocked || undefined}>
                  <td>
                    <strong>{u.displayName || u.username || '—'}</strong>
                    {u.username && <span className="muted"> @{u.username}</span>}
                    <div className="tiny muted mono">{u.uid}</div>
                  </td>
                  <td className="small">{when(u.joinedAt)}</td>
                  <td className="small">{ago(u.lastSeen)}</td>
                  <td className="small">
                    {u.blocked ? (
                      <span title={u.block ? `${u.block.reason} · ${when(u.block.at)}` : ''} style={{ color: 'var(--danger-strong, #b91c1c)', fontWeight: 700 }}>Blocked{u.block?.reason ? `: ${u.block.reason}` : ''}</span>
                    ) : u.role ? (
                      <span className="badge">{u.role}</span>
                    ) : (
                      'Active'
                    )}
                  </td>
                  <td className="row" style={{ gap: 4, justifyContent: 'flex-end' }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => onDiagnose(u.uid)} title="Open diagnostics"><Stethoscope size={14} /></button>
                    {admin && u.role !== 'admin' && (
                      <button className={`btn btn-sm ${u.blocked ? 'btn-secondary' : 'btn-danger'}`} onClick={() => (setActing(u), setReason(''))} data-user-block={u.uid}>
                        <Ban size={14} /> {u.blocked ? 'Unblock' : 'Block'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {data && pages > 1 && (
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-ghost btn-sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>Previous</button>
          <span className="small">Page {page + 1} of {pages}</span>
          <button className="btn btn-ghost btn-sm" disabled={page + 1 >= pages} onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
      )}
      {!admin && <p className="tiny muted">Only administrators can block students.</p>}
      {acting && (
        <Modal onClose={() => setActing(null)} label={acting.blocked ? 'Unblock student' : 'Block student'}>
          <div className="stack" data-block-dialog>
            <h2>{acting.blocked ? 'Unblock' : 'Block'} {acting.displayName || acting.username || acting.uid}?</h2>
            <p className="small">
              {acting.blocked
                ? 'They will be able to sign in and use PhyLingo again.'
                : 'They will be signed out of everything that needs an account: progress sync, chat, friends, battles, leaderboards and the tutor. They will see that the account is suspended. Their data is kept, so you can unblock them later.'}
            </p>
            <label className="field-label" htmlFor="block-reason">Reason {acting.blocked ? '(optional)' : '(required, written to the audit log)'}</label>
            <input id="block-reason" className="input" value={reason} maxLength={300} onChange={(e) => setReason(e.target.value)} placeholder={acting.blocked ? 'e.g. Appeal accepted' : 'e.g. Spam in group chats'} data-block-reason />
            <div className="row" style={{ gap: 8, justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost" onClick={() => setActing(null)}>Cancel</button>
              <button className={`btn ${acting.blocked ? 'btn-primary' : 'btn-danger'}`} disabled={busy || (!acting.blocked && reason.trim().length < 3)} onClick={() => void act()} data-block-confirm>
                {acting.blocked ? 'Unblock' : 'Block'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}

/**
 * v11: where learners stop. Anonymous daily counts only (no user ids): levels started, finished and
 * quit, lessons finished, practice sessions, and which sections are opened.
 */
function AnalyticsTab() {
  const [days, setDays] = useState<{ day: string; counts: Record<string, number> }[] | null>(null);
  const [span, setSpan] = useState(14);
  const [error, setError] = useState('');
  useEffect(() => {
    setDays(null);
    call<{ days: { day: string; counts: Record<string, number> }[] }>('GET', `admin/analytics?days=${span}`)
      .then((r) => setDays(r.days))
      .catch((e) => setError(errText(e)));
  }, [span]);
  if (error) return <p className="text-danger">{error}</p>;
  if (!days) return <p className="muted">Loading…</p>;
  const total = (e: string) => days.reduce((a, d) => a + Object.entries(d.counts).filter(([k]) => k.startsWith(`${e}|`)).reduce((x, [, n]) => x + n, 0), 0);
  const byKey = (e: string) => {
    const m = new Map<string, number>();
    for (const d of days) for (const [k, n] of Object.entries(d.counts)) if (k.startsWith(`${e}|`)) m.set(k.slice(e.length + 1), (m.get(k.slice(e.length + 1)) ?? 0) + n);
    return m;
  };
  const starts = byKey('level_start');
  const quits = byKey('level_quit');
  const dones = byKey('level_done');
  const levels = [...new Set([...starts.keys(), ...quits.keys()])]
    .map((k) => ({ k, start: starts.get(k) ?? 0, done: dones.get(k) ?? 0, quit: quits.get(k) ?? 0 }))
    .filter((x) => x.start >= 3)
    .sort((a, b) => b.quit / Math.max(1, b.start) - a.quit / Math.max(1, a.start))
    .slice(0, 15);
  const views = [...byKey('view').entries()].sort((a, b) => b[1] - a[1]);
  const funnel = [
    ['Levels started', total('level_start')],
    ['Levels finished', total('level_done')],
    ['Levels quit', total('level_quit')],
    ['Lessons finished', total('lesson_done')],
    ['Practice sessions finished', total('practice_done')],
  ] as const;
  return (
    <section className="stack" data-analytics>
      <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
        <p className="small muted" style={{ margin: 0 }}>Anonymous daily totals, kept 120 days. No user ids, IP addresses or cookies.</p>
        <select className="input" style={{ width: 'auto' }} value={span} onChange={(e) => setSpan(Number(e.target.value))} aria-label="Period">
          {[7, 14, 30, 60].map((n) => (
            <option key={n} value={n}>
              Last {n} days
            </option>
          ))}
        </select>
      </div>
      <div className="stats-row">
        {funnel.map(([label, n]) => (
          <div key={label} className="card card-tight">
            <div className="eyebrow">{label}</div>
            <strong style={{ fontSize: '1.5rem' }}>{n}</strong>
          </div>
        ))}
      </div>
      <div className="card">
        <h3>Where learners stop</h3>
        <p className="small muted">Levels started at least 3 times, highest quit rate first.</p>
        {levels.length ? (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Lesson : level</th>
                <th>Started</th>
                <th>Finished</th>
                <th>Quit</th>
                <th>Quit rate</th>
              </tr>
            </thead>
            <tbody>
              {levels.map((x) => (
                <tr key={x.k}>
                  <td className="mono">{x.k}</td>
                  <td>{x.start}</td>
                  <td>{x.done}</td>
                  <td>{x.quit}</td>
                  <td>{Math.round((x.quit / Math.max(1, x.start)) * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="muted">Not enough data yet.</p>
        )}
      </div>
      <div className="card">
        <h3>Sections opened</h3>
        {views.length ? (
          <ul className="try-list small">
            {views.map(([k, n]) => (
              <li key={k}>
                <span className="mono">{k}</span> — {n}
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">Not enough data yet.</p>
        )}
      </div>
    </section>
  );
}
