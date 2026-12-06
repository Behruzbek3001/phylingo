import { BadgeRow } from '../data/badges';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleAlert, Crown, LogIn, LogOut, RefreshCw, Wifi } from 'lucide-react';
import { actions, session, useProgress } from '../state/store';
import { AUTH_CONFIG, mountGoogleButton } from '../services/auth';
import { checkLive, fetchArchive, fetchBoard, leaveLeague, liveOptedOut, liveToken, setLiveOptOut, type ArchivedPeriod, type BoardType, type LiveBoard, type LiveStatus } from '../services/liveApi';
import { syncLiveNow } from '../services/liveSync';
import { countdown, periodLabel, periodOf } from '../utils/periods';
import { MONTHS } from '../utils/date';
import { Avatar } from './Avatar';
import { Piko } from './Piko';
import { useLang, useT } from '../i18n';

/** Whether the leaderboard server is reachable here. `null` while checking. */
export function useLiveStatus(): LiveStatus | null {
  const [status, setStatus] = useState<LiveStatus | null>(null);
  useEffect(() => {
    let alive = true;
    void checkLive().then((s) => alive && setStatus(s));
    return () => {
      alive = false;
    };
  }, []);
  return status;
}

/** Google's button, used to join the leaderboards (a fresh Google sign-in is what the server verifies). */
export function LiveJoinButton() {
  const t = useT();
  const lang = useLang();
  const el = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const dark = typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark';
  useEffect(() => {
    if (!el.current || !AUTH_CONFIG.googleClientId) return;
    let cancelled = false;
    void mountGoogleButton(
      el.current,
      {
        text: 'continue_with',
        theme: dark ? 'filled_black' : 'outline',
        locale: lang,
      },
      (a, cred) => void actions.signIn(a, cred),
      (e) => !cancelled && setError(e.message),
    );
    return () => {
      cancelled = true;
    };
  }, [lang, dark]);
  if (!AUTH_CONFIG.googleClientId) return <p className="small muted">{t('Google sign-in is not available here, so you cannot join the leaderboard on this copy of PhyLingo.')}</p>;
  return (
    <div className="stack-sm" style={{ alignItems: 'flex-start' }}>
      <div ref={el} className="provider-slot" aria-label={t('Continue with Google to join the live league')} />
      {error && (
        <p className="small" role="alert" style={{ color: 'var(--danger)' }}>
          {t(error)}
        </p>
      )}
    </div>
  );
}

const TABS: { id: BoardType; label: string; blurb: string; reset: string }[] = [
  { id: 'week', label: 'Weekly', blurb: 'Earn XP and see how you rank this week.', reset: 'Resets every Monday at 00:00' },
  { id: 'month', label: 'Monthly', blurb: 'Earn XP and see how you rank this month.', reset: 'Resets on the 1st of every month at 00:00' },
  { id: 'year', label: 'Yearly', blurb: 'Earn XP and see how you rank this year.', reset: 'Resets on 1 January at 00:00' },
];
const TAB_KEY = 'phylingo:leaderboard-tab';

function savedTab(): BoardType {
  try {
    const v = localStorage.getItem(TAB_KEY);
    return v === 'month' || v === 'year' ? v : 'week';
  } catch {
    return 'week';
  }
}

function useNow(ms = 30_000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}

/** "4 days, 6 hours" / "6 hours, 12 minutes" / "12 minutes". */
export function useResetText(end: number, now: number) {
  const t = useT();
  const c = countdown(end, now);
  if (c.days > 0) return t('Resets in {d} [[day|days]], {h} [[hour|hours]]', { d: c.days, h: c.hours });
  if (c.hours > 0) return t('Resets in {h} [[hour|hours]], {m} [[minute|minutes]]', { h: c.hours, m: c.minutes });
  return t('Resets in {m} [[minute|minutes]]', { m: Math.max(1, c.minutes) });
}

/** Weekly, monthly and yearly leaderboards between real learners. */
export function LiveLeaderboards() {
  const t = useT();
  const lang = useLang();
  const s = useProgress();
  const status = useLiveStatus();
  const now = useNow();
  const [type, setTypeState] = useState<BoardType>(savedTab);
  const [board, setBoard] = useState<LiveBoard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [optedOut, setOptedOut] = useState(liveOptedOut());
  const joined = !!session && session.provider === 'google' && !!liveToken() && !optedOut;
  const tab = TABS.find((x) => x.id === type)!;
  const setType = (v: BoardType) => {
    setTypeState(v);
    setBoard((b) => (b?.type === v ? b : null));
    try {
      localStorage.setItem(TAB_KEY, v);
    } catch {
      /* the tab is only remembered when storage works */
    }
  };

  const load = useCallback(async () => {
    setLoading(true);
    try {
      if (joined) await syncLiveNow(true);
      setBoard(await fetchBoard(type));
      setError(null);
    } catch {
      setError(t('The leaderboard could not be loaded. Check your connection and try again.'));
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [joined, type]);

  useEffect(() => {
    if (status !== 'ready') return;
    void load();
    const id = setInterval(() => document.visibilityState === 'visible' && void load(), 60_000);
    const onVisible = () => document.visibilityState === 'visible' && void load();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [status, load]);

  // The period shown comes from the server once loaded; until then from the same rule in the app.
  const period = board && board.type === type ? board : periodOf(type, now);
  const resetText = useResetText(period.end, now);
  // A new period started while the page was open: fetch the fresh board.
  useEffect(() => {
    if (board && board.type === type && now >= board.end) void load();
  }, [now, board, type, load]);

  if (status === null) {
    return (
      <div className="card" aria-busy="true">
        <p className="small muted">{t('Connecting to the leaderboard…')}</p>
      </div>
    );
  }
  if (status === 'unavailable') {
    return (
      <div className="card empty-piko" data-live="unavailable">
        <Piko mood="thinking" size={72} />
        <p>{t('The live leaderboard is not available here.')}</p>
        <p className="small muted">{t('It works on the PhyLingo website. Your own progress is not affected.')}</p>
      </div>
    );
  }

  const leave = async () => {
    try {
      await leaveLeague();
    } catch {
      /* removed locally anyway: nothing more is sent */
    }
    setLiveOptOut(true);
    setOptedOut(true);
    void load();
  };
  const rejoin = () => {
    setLiveOptOut(false);
    setOptedOut(false);
  };
  const shown = board && board.type === type ? board : null;

  return (
    <div className="card" data-live="ready" data-board={type}>
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
        <div>
          <h2 className="row" style={{ gap: 8 }}>
            <Wifi size={20} color="var(--success)" /> {t('Live Leaderboard')}
          </h2>
          <p className="small muted">{t(tab.blurb)}</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => void load()} disabled={loading} aria-label={t('Refresh')}>
          <RefreshCw size={15} className={loading ? 'spin' : ''} /> {t('Refresh')}
        </button>
      </div>

      <div className="segmented board-tabs" role="tablist" aria-label={t('Leaderboard period')}>
        {TABS.map((x) => (
          <button key={x.id} role="tab" aria-selected={type === x.id} className={type === x.id ? 'active' : ''} onClick={() => setType(x.id)} data-tab={x.id}>
            {t(x.label)}
          </button>
        ))}
      </div>

      <p className="small period-line" data-period={'period' in period ? period.period : period.id}>
        <strong>{periodLabel(period, lang, MONTHS)}</strong> · {t('Tashkent time')} · <span className="muted">{resetText}</span>
      </p>

      {!session || session.provider !== 'google' ? (
        <div className="viz-note row" style={{ gap: 10, alignItems: 'flex-start', marginBottom: 12 }}>
          <LogIn size={18} style={{ flex: 'none', marginTop: 2 }} />
          <span className="small">
            {t('Sign in with Google to appear on the leaderboard.')} <Link to="/account?next=%2Fcompete">{t('Sign in')}</Link>
          </span>
        </div>
      ) : optedOut ? (
        <div className="viz-note row" style={{ gap: 10, alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap' }}>
          <span className="small">{t('You left the leaderboard. Your progress is still here.')}</span>
          <button className="btn btn-secondary btn-sm" onClick={rejoin}>
            {t('Join again')}
          </button>
        </div>
      ) : !liveToken() ? (
        <div className="viz-note stack-sm" style={{ marginBottom: 12 }}>
          <span className="small">{t('Confirm your Google account once to join.')}</span>
          <LiveJoinButton />
        </div>
      ) : null}

      {error && (
        <div className="row small" role="alert" style={{ color: 'var(--danger)', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
          <CircleAlert size={15} /> {error}
          <button className="btn btn-secondary btn-sm" onClick={() => void load()}>
            {t('Try again')}
          </button>
        </div>
      )}

      {shown && shown.entries.length === 0 && (
        <div className="empty-piko" style={{ padding: '20px 8px' }}>
          <Piko mood="excited" size={64} />
          <p>{t('No rankings yet. Complete an activity to earn XP.')}</p>
        </div>
      )}

      {shown && shown.entries.length > 0 && (
        <ol className="board">
          {shown.entries.map((e) => (
            <li key={e.rank}>
              <div className={`board-row ${e.you ? 'you' : ''}`}>
                <span className={`board-rank ${e.rank <= 3 ? `top${e.rank}` : ''}`}>{e.rank}</span>
                <Avatar glyph={e.glyph} color={e.color} avatarId={e.avatar?.id} avatarUrl={e.avatar?.url} size={38} />
                <span className="board-name">
                  {e.username ? (
                    <Link to={`/u/${encodeURIComponent(e.username)}`} className="board-profile-link" data-profile-link={e.username}>
                      {e.name}
                    </Link>
                  ) : (
                    e.name
                  )}
                  <BadgeRow ids={e.badges} compact />
                  {e.you && <span className="badge primary">{t('You')}</span>}
                </span>
                <span className="board-xp">{e.xp} XP</span>
              </div>
            </li>
          ))}
        </ol>
      )}

      {shown?.me && !shown.entries.some((e) => e.you) && (
        <p className="small" style={{ marginTop: 10 }}>
          {t('Your place: #{rank} with {xp} XP', { rank: shown.me.rank, xp: shown.me.xp })}
        </p>
      )}

      <details className="board-how">
        <summary>{t('How it works')}</summary>
        <ul className="small muted">
          <li>{t('Only learners who sign in with Google appear here, with the name and avatar they chose.')}</li>
          <li>{t('XP is checked before it appears on the leaderboard.')}</li>
          <li>
            {t(tab.reset)} ({t('Tashkent time')}). {t('If two learners have the same XP, the one who reached it first ranks higher.')}
          </li>
          <li>{t('The top three of every finished week, month and year receive a certificate.')}</li>
        </ul>
        {joined && (
          <button className="btn btn-ghost btn-sm" onClick={() => void leave()}>
            <LogOut size={14} /> {t('Leave the leaderboard')}
          </button>
        )}
      </details>
      {s.profile.username === 'Learner' && joined && (
        <p className="tiny muted" style={{ marginTop: 6 }}>
          <Link to="/settings">{t('Choose a display name in Settings')}</Link>
        </p>
      )}
      <PastWinners type={type} />
    </div>
  );
}

/** Winners of finished periods, loaded when asked for. */
function PastWinners({ type }: { type: BoardType }) {
  const t = useT();
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<{ type: BoardType; periods: ArchivedPeriod[] } | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!open || data?.type === type) return;
    let alive = true;
    setError(false);
    fetchArchive(type)
      .then((r) => alive && setData({ type, periods: r.periods }))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, [open, type, data]);
  return (
    <details className="board-how" onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)} data-archive>
      <summary>{t('Past winners')}</summary>
      {error && <p className="small" role="alert">{t('Past winners could not be loaded.')}</p>}
      {data?.type === type && data.periods.length === 0 && <p className="small muted">{t('No finished periods yet.')}</p>}
      {data?.type === type && (
        <div className="stack-sm">
          {data.periods.map((p) => (
            <div key={p.period} className="archive-row">
              <span className="small" style={{ fontWeight: 700 }}>
                {periodLabel({ type, start: p.start, end: p.end }, lang, MONTHS)}
              </span>
              <span className="archive-top">
                {p.top.length === 0 && <span className="small muted">{t('No winners')}</span>}
                {p.top.map((e) => (
                  <span key={e.rank} className="row small" style={{ gap: 4 }}>
                    <Crown size={13} className={`medal-${e.rank}`} /> {e.name} · {e.xp} XP
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      )}
    </details>
  );
}
