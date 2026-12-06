import { providerName, SIGNED_OUT_NOTICE_KEY, type Account as SessionAccount } from '../services/auth';
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { Cloud, Info, LogOut, ShieldCheck, UserCircle } from 'lucide-react';
import { actions, session, useProgress } from '../state/store';
import { mountAppleButton, mountGoogleButton, providerAvailability, type AuthProviderId } from '../services/auth';
import { Avatar } from '../components/Avatar';
import { LiveJoinButton } from '../components/LiveLeague';
import { liveOptedOut, liveToken, storeLiveToken } from '../services/liveApi';
import { useT, useLang } from '../i18n';
import { safeNext } from '../utils/nav';
export { signInPath } from '../utils/nav';

type Tab = 'signin' | 'signup';

const PAGE_NAMES: [RegExp, string][] = [
  [/^\/help\/reports/, 'My reports'],
  [/^\/help\/suggest/, 'Suggestions'],
  [/^\/help/, 'Help Center'],
  [/^\/friends\/chat/, 'your chat'],
  [/^\/friends/, 'Friends'],
  [/^\/invite\//, 'the invitation'],
  [/^\/battle/, 'the battle'],
  [/^\/admin/, 'the staff dashboard'],
  [/^\/settings/, 'Settings'],
  [/^\/compete/, 'the league'],
];
const pageName = (path: string, t: ReturnType<typeof useT>) => t(PAGE_NAMES.find(([re]) => re.test(path))?.[1] ?? 'the page you were on');

function ProviderButton({ provider, tab, onError }: { provider: AuthProviderId; tab: Tab; onError: (m: string) => void }) {
  const t = useT();
  const lang = useLang();
  const el = useRef<HTMLDivElement>(null);
  const availability = providerAvailability(provider);
  const name = provider === 'google' ? 'Google' : 'Apple';
  const dark = typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark';

  useEffect(() => {
    if (!availability.available || !el.current) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const fail = (e: Error) => !cancelled && onError(e.message);
    if (provider === 'google') {
      void mountGoogleButton(el.current, { text: tab === 'signup' ? 'signup_with' : 'signin_with', theme: dark ? 'filled_black' : 'outline', locale: lang }, actions.signIn, fail);
    } else {
      void mountAppleButton(el.current, { type: tab === 'signup' ? 'sign-up' : 'sign-in', dark, locale: lang }, actions.signIn, fail).then((c) => {
        // The provider script loads asynchronously: if this effect was already torn down
        // (tab switched, page left), remove the listeners straight away instead of leaking them.
        if (cancelled) c();
        else cleanup = c;
      });
    }
    return () => {
      cancelled = true;
      cleanup?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provider, tab, availability.available, lang, dark]);

  if (availability.available) return <div ref={el} className="provider-slot" aria-label={t(tab === 'signup' ? 'Sign up with {provider}' : 'Sign in with {provider}', { provider: name })} />;

  // Not usable in this build: say so plainly rather than showing a button that cannot work.
  return (
    <div className="provider-unavailable">
      <button className="btn btn-secondary btn-block" disabled aria-describedby={`why-${provider}`}>
        {t(tab === 'signup' ? 'Sign up with {provider}' : 'Sign in with {provider}', { provider: name })}
      </button>
      <p className="tiny faint" id={`why-${provider}`}>
        {availability.reason === 'needs-web-origin'
          ? t('{provider} sign-in only works when PhyLingo is opened from a web address (https), not from a file on disk.', { provider: name })
          : t('{provider} sign-in is not available here yet.', { provider: name })}
      </p>
    </div>
  );
}

const signedOutNotice = () => {
  try {
    return localStorage.getItem(SIGNED_OUT_NOTICE_KEY) === '1';
  } catch {
    return false;
  }
};

/** v8: a Google or Apple student adds an email/username and password that open the same account. */
function AddPassword({ account }: { account: SessionAccount }) {
  const t = useT();
  const [login, setLogin] = useState(account.email ?? '');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const token = liveToken();
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch('/api/auth/password', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ login, password, acct: { provider: account.provider, sub: account.sub } }) });
      const j = (await res.json().catch(() => ({}))) as { error?: { message?: string } };
      setMsg(res.ok ? { ok: true, text: t('Password added. You can now sign in with {login} and your password.', { login }) } : { ok: false, text: t(j.error?.message ?? 'Something went wrong. Try again.') });
      if (res.ok) setPassword('');
    } catch {
      setMsg({ ok: false, text: t('Could not reach PhyLingo. Check your connection and try again.') });
    } finally {
      setBusy(false);
    }
  };
  return (
    <form className="stack-sm password-form" onSubmit={(e) => void submit(e)} data-add-password>
      <strong>{t('Add a password')}</strong>
      <p className="small muted" style={{ margin: 0 }}>{t('Sign in with an email or username and a password as well as {provider}. It opens this same account, with all your progress.', { provider: providerName(account.provider) })}</p>
      {!token && <p className="small muted" style={{ margin: 0 }}>{t('This needs PhyLingo’s online service. Sign out and sign in again, then try once more.')}</p>}
      <label className="stack-xs">
        <span className="small">{t('Email or username')}</span>
        <input className="input" value={login} onChange={(e) => setLogin(e.target.value)} autoComplete="username" autoCapitalize="none" spellCheck={false} required />
      </label>
      <label className="stack-xs">
        <span className="small">{t('New password')}</span>
        <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required minLength={8} />
      </label>
      <button className="btn btn-primary" disabled={busy || !token}>{busy ? t('Saving…') : t('Add password')}</button>
      {msg && <p className={`small ${msg.ok ? '' : 'error-text'}`} role="status" style={{ margin: 0 }}>{msg.text}</p>}
    </form>
  );
}

/** v8: email or username + password. The password goes only to PhyLingo's server, which keeps a hash. */
function PasswordForm({ tab }: { tab: Tab }) {
  const t = useT();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const signup = tab === 'signup';
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (signup && password !== confirm) return setError(t('The two passwords are different.'));
    setBusy(true);
    try {
      const res = await fetch(`/api/auth/${signup ? 'signup' : 'login'}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login, password }) });
      const j = (await res.json().catch(() => ({}))) as { token?: string; expiresAt?: number; uid?: string; login?: string; acct?: { provider: 'google' | 'apple'; sub: string }; error?: { message?: string } };
      if (!res.ok || !j.token || !j.uid) {
        setError(t(j.error?.message ?? 'Something went wrong. Try again.'));
        return;
      }
      // A password added to a Google/Apple account opens that same account, with its saved progress.
      const base = { name: j.login!.split('@')[0], email: j.login!.includes('@') ? j.login : undefined, signedInAt: new Date().toISOString() };
      const account = j.acct ? { ...base, provider: j.acct.provider, sub: j.acct.sub } : { ...base, provider: 'password' as const, sub: j.uid };
      storeLiveToken(account, j.token, j.expiresAt!);
      await actions.signIn(account);
    } catch {
      setError(t('Could not reach PhyLingo. Check your connection and try again.'));
    } finally {
      setBusy(false);
    }
  };
  return (
    <form className="stack-sm password-form" onSubmit={(e) => void submit(e)} data-password-form={tab}>
      <label className="stack-xs">
        <span className="small">{t('Email or username')}</span>
        <input className="input" value={login} onChange={(e) => setLogin(e.target.value)} autoComplete={signup ? 'username' : 'username'} autoCapitalize="none" spellCheck={false} required />
      </label>
      <label className="stack-xs">
        <span className="small">{t('Password')}</span>
        <input className="input" type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={signup ? 'new-password' : 'current-password'} required minLength={signup ? 8 : 1} />
      </label>
      {signup && (
        <label className="stack-xs">
          <span className="small">{t('Repeat the password')}</span>
          <input className="input" type={show ? 'text' : 'password'} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" required />
        </label>
      )}
      <label className="row small" style={{ gap: 6 }}>
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> {t('Show password')}
      </label>
      {signup && <p className="tiny muted" style={{ margin: 0 }}>{t('At least 8 characters, with a letter and a number.')}</p>}
      {error && (
        <p className="small" role="alert" style={{ color: 'var(--danger)', margin: 0 }}>
          {error}
        </p>
      )}
      <button className="btn btn-primary" disabled={busy || !login.trim() || !password} data-password-submit>
        {busy ? t('Please wait…') : signup ? t('Create account') : t('Sign in')}
      </button>
    </form>
  );
}

export function AccountPanel({ compact }: { compact?: boolean }) {
  const t = useT();
  const [tab, setTab] = useState<Tab>('signin');
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="stack">
      <div className="segmented" role="tablist" style={{ alignSelf: 'center' }}>
        <button role="tab" aria-selected={tab === 'signin'} className={tab === 'signin' ? 'active' : ''} onClick={() => setTab('signin')}>
          {t('Sign in')}
        </button>
        <button role="tab" aria-selected={tab === 'signup'} className={tab === 'signup' ? 'active' : ''} onClick={() => setTab('signup')}>
          {t('Sign up')}
        </button>
      </div>
      <p className="small muted" style={{ textAlign: 'center' }}>
        {tab === 'signup' ? t('Create your PhyLingo account with your email or a username and a password, or with Google or Apple.') : t('Welcome back. Sign in the same way you signed up.')}
      </p>
      <PasswordForm tab={tab} />
      <div className="divider-text small muted">{t('or continue with')}</div>
      <div className="stack-sm provider-list">
        <ProviderButton provider="google" tab={tab} onError={setError} />
        <ProviderButton provider="apple" tab={tab} onError={setError} />
      </div>
      {error && (
        <p className="small" role="alert" style={{ color: 'var(--danger)', textAlign: 'center' }}>
          {t(error)}
        </p>
      )}
      {!compact && (
        <div className="viz-note" style={{ textAlign: 'left' }}>
          <strong className="row" style={{ gap: 6 }}>
            <Info size={15} /> {t('What an account does today')}
          </strong>
          <ul className="try-list small" style={{ marginTop: 6 }}>
            <li>{t('Saves your progress to your account, so it is there on any phone or computer you sign in on.')}</li>
            <li>{t('Your first sign-in keeps everything you have done as a guest.')}</li>
            <li>{t('With Google, lets you join the live league with real learners: only your display name, avatar and weekly XP are shared.')}</li>
            <li>{t('Clearing this browser no longer loses your streak and XP: they come back when you sign in.')}</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export function Account() {
  const t = useT();
  const s = useProgress();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));
  // Signing in reloads the page (same URL): once signed in, go on to where the student was going.
  if (session && next) return <Navigate to={next} replace />;
  return (
    <div className="page page-narrow" style={{ maxWidth: 560 }}>
      <div className="page-header">
        <div>
          <h1>{t('Account')}</h1>
          <p className="muted">{session ? t('You are signed in.') : t('Sign in or sign up with Google or Apple.')}</p>
        </div>
      </div>
      {!session && signedOutNotice() && (
        <div className="viz-note" role="status" data-signed-out-notice>
          {t('We signed everyone out once so you can add a password. Sign in again as before: all your progress is kept. Then you can add a password on this page.')}
        </div>
      )}
      {session ? (
        <div className="card stack">
          <div className="row" style={{ gap: 16 }}>
            {session.picture ? <img src={session.picture} alt="" width={64} height={64} style={{ borderRadius: '50%' }} referrerPolicy="no-referrer" /> : <Avatar glyph={s.profile.avatarGlyph} color={s.profile.avatarColor} size={64} />}
            <div style={{ minWidth: 0 }}>
              <h2>{session.name}</h2>
              {session.email && <p className="muted small" style={{ overflowWrap: 'anywhere' }}>{session.email}</p>}
              <span className="badge primary" style={{ marginTop: 6 }}>
                <ShieldCheck size={12} /> {t('Signed in with {provider}', { provider: t(providerName(session.provider)) })}
              </span>
            </div>
          </div>
          {session.provider !== 'password' && <AddPassword account={session} />}
          <div className="viz-note">
            <strong className="row" style={{ gap: 6 }}>
              <Cloud size={15} /> {t('Saved to your account')}
            </strong>
            <p className="small" style={{ marginTop: 4 }}>
              {t('Your progress is saved to your PhyLingo account and on this device, so it appears on any device you sign in on. If you join the live league, only your display name, avatar and weekly XP are shared.')}
            </p>
          </div>
          {session.provider === 'google' && (
            <div className="viz-note stack-sm" data-live-account={liveToken() && !liveOptedOut() ? 'joined' : 'not-joined'}>
              <strong>{t('Live league')}</strong>
              {liveToken() && !liveOptedOut() ? (
                <p className="small">
                  {t('You are in the live league.')} <Link to="/compete">{t('See the standings')}</Link>
                </p>
              ) : (
                <>
                  <p className="small">{t('To appear in the live league with real learners, confirm your Google account once more.')}</p>
                  <LiveJoinButton />
                </>
              )}
            </div>
          )}
          <div className="row-wrap">
            <Link to="/settings" className="btn btn-secondary">
              {t('Export or import progress')}
            </Link>
            <button className="btn btn-ghost" style={{ color: 'var(--danger)' }} onClick={actions.signOut}>
              <LogOut size={16} /> {t('Sign out')}
            </button>
          </div>
          <p className="tiny faint">{t('Signing out returns you to the guest profile on this device. This account’s progress stays saved here for the next time you sign in.')}</p>
        </div>
      ) : (
        <div className="card">
          <div className="stack" style={{ alignItems: 'center', marginBottom: 8 }}>
            <UserCircle size={44} color="var(--primary)" />
          </div>
          <AccountPanel />
          {next && (
            <p className="small" style={{ textAlign: 'center', marginTop: 10 }} data-signin-next={next}>
              {t('After signing in you will go straight back to {page}.', { page: pageName(next, t) })}
            </p>
          )}
          <p className="small muted" style={{ textAlign: 'center', marginTop: 14 }}>
            {t('You can keep learning as a guest — nothing is locked.')}
          </p>
        </div>
      )}
    </div>
  );
}
