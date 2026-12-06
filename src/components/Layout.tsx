import { PLANS, usePlan } from '../services/plans';
import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { scheduleReminder, scheduleStreakNudge } from '../services/reminders';
import { liveToken } from '../services/liveApi';
import { Trophy, Award, BarChart3, Bell, Gem, Dumbbell, House, LogIn, Search, Settings as SettingsIcon, User, UserCircle, Users, ChevronDown } from 'lucide-react';
import { Logo } from './Logo';
import { StatsBar } from './StatsBar';
import { MyAvatar } from './Avatar';
import { SearchModal } from './SearchModal';
import { Icon } from './Icon';
import { actions, session, useProgress } from '../state/store';
import { courseProgress, levelInfo, notifications } from '../state/selectors';
import { COURSES, getCourse } from '../data/curriculum';
import { useT } from '../i18n';
import { earnedBadges } from '../data/badges';
import { fetchFriends, saveProfile } from '../services/social';

/**
 * v5: four clearly labelled destinations. Everything deeper lives inside them: the laboratory,
 * solver, tutor, Olympiad prep and battles in Practice; certificates, leaderboards and progress in
 * Profile; settings and help behind the account menu.
 */
const LINKS = [
  { to: '/', label: 'Home', icon: House, end: true, also: ['/lesson'] },
  { to: '/practice', label: 'Practice', icon: Dumbbell, also: ['/lab', '/solver', '/formulas', '/tutor', '/battle', '/projects', '/create', '/olympiad'] },
  // v8: the leaderboard has its own place, between Practice and Friends.
  { to: '/compete', label: 'Leaderboard', icon: Trophy, also: ['/certificates/lb'] },
  // Chat and battle lobbies are reached from Friends, so the bottom bar stays on Friends there.
  { to: '/friends', label: 'Friends', icon: Users, also: ['/invite', '/battle/room'] },
  { to: '/profile', label: 'Profile', icon: UserCircle, also: ['/progress', '/achievements', '/certificates', '/plans', '/account', '/settings', '/help'] },
];
const under = (path: string, p: string) => path === p || path.startsWith(p + '/');
/** The one section a page belongs to: the most specific prefix wins (/battle/room is Friends, /battle is Practice). */
function sectionOf(path: string): string | null {
  let best: { to: string; len: number } | null = null;
  for (const l of LINKS) for (const p of [l.to, ...l.also]) if ((p === '/' ? path === '/' : under(path, p)) && (!best || p.length > best.len)) best = { to: l.to, len: p.length };
  return best?.to ?? null;
}
const inSection = (path: string, to: string) => sectionOf(path) === to;

/** Closes a popover when the user clicks elsewhere, presses Escape or navigates. */
function usePopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);
  return { open, setOpen, ref };
}

/**
 * v11: friend requests, battle invites and nudges from friends, in the notification bell (signed-in
 * learners; checked every 2 minutes and when the tab comes back).
 */
function useSocialNotes() {
  const [notes, setNotes] = useState<{ key: string; to: string; icon: string; text: string; vars?: Record<string, string | number> }[]>([]);
  useEffect(() => {
    if (!liveToken()) return;
    let alive = true;
    const load = () =>
      void fetchFriends()
        .then((f) => {
          if (!alive) return;
          setNotes([
            ...f.incoming.map((p) => ({ key: `req:${p.uid}`, to: '/friends', icon: 'UserPlus', text: '{name} wants to be your friend', vars: { name: p.displayName || p.username || '?' } })),
            ...f.battleInvites.map((b) => ({ key: `battle:${b.room}`, to: `/battle/room/${b.room}`, icon: 'Swords', text: '{name} invited you to a battle', vars: { name: b.from.displayName || b.from.username || '?' } })),
            ...f.nudges.filter((n) => n.day === f.today).map((n) => ({ key: `nudge:${n.from.uid}`, to: '/friends', icon: 'Hand', text: '{name} nudged you to keep your streak', vars: { name: n.from.displayName || n.from.username || '?' } })),
          ]);
        })
        .catch(() => {});
    load();
    const id = setInterval(load, 120_000);
    const onVis = () => document.visibilityState === 'visible' && load();
    document.addEventListener('visibilitychange', onVis);
    return () => {
      alive = false;
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
  return notes;
}

export function Layout() {
  const s = useProgress();
  const t = useT();
  // v8: the server's plan decides the perks (unlimited hearts, streak freezes); Free until billing is live.
  const plan = usePlan();
  useEffect(() => {
    if (!plan.loaded) return;
    const id = plan.billing ? plan.plan : 'free';
    // Server grants (Founder: unlimited hearts and the Founder badge) apply whatever the billing state.
    actions.setPlanPerks({ plan: id, unlimitedHearts: PLANS[id].unlimitedHearts || !!plan.grants?.unlimitedHearts, streakFreezes: PLANS[id].streakFreezes, checkedAt: Date.now(), badges: plan.grants?.badges ?? [], ...(plan.grants?.onlyGranted ? { onlyGranted: true } : {}) });
  }, [plan.loaded, plan.plan, plan.billing, plan.grants]);
  // v8: earned badges are shared with the server so friends and followers see them.
  const earned = earnedBadges(s).join(',');
  useEffect(() => {
    if (!liveToken()) return;
    try {
      if (localStorage.getItem('phylingo:badges-sent') === earned) return;
    } catch {}
    void saveProfile({ badges: earned ? earned.split(',') : [] }).then(
      () => {
        try {
          localStorage.setItem('phylingo:badges-sent', earned);
        } catch {}
      },
      () => undefined,
    );
  }, [earned]);
  const [search, setSearch] = useState(false);
  const menu = usePopover();
  const bell = usePopover();
  const courses = usePopover();
  const navigate = useNavigate();
  const activeCourse = getCourse(s.currentCourseId) ?? COURSES[0];
  const social = useSocialNotes();
  const notes = [...social, ...notifications(s)];
  const level = levelInfo(s.xp);
  const { pathname } = useLocation();
  useEffect(() => scheduleReminder(), [s.settings.reminderTime]);
  useEffect(() => scheduleStreakNudge(), [s.settings.timezone]);
  // Right after the first sign-in: choose a username and avatar before anything else. Students
  // whose online profile is complete never see it; offline, nothing happens.
  useEffect(() => {
    if (!liveToken() || pathname === '/meet' || pathname.startsWith('/invite/')) return;
    let asked = false;
    try {
      asked = sessionStorage.getItem('phylingo:profile-checked') === '1';
      sessionStorage.setItem('phylingo:profile-checked', '1');
    } catch {
      /* ignore */
    }
    if (asked) return;
    void import('../services/social').then(({ fetchMyProfile }) =>
      fetchMyProfile()
        .then((p) => {
          if (!p.complete) navigate(`/meet?next=${encodeURIComponent(pathname)}`, { replace: true });
          // Recover the public profile on a new device.
          else if (p.username) actions.updateProfile({ displayName: p.displayName ?? undefined, avatarId: p.avatar?.url ? 'upload' : p.avatar?.id, avatarUrl: p.avatar?.url });
        })
        .catch(() => undefined),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Ctrl/⌘+K or "/" opens search from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName);
      if ((e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">
        {t('Skip to content')}
      </a>
      <header className="topnav">
        <div className="topnav-inner">
          <Link to="/" aria-label={t('PhyLingo home')}>
            <Logo />
          </Link>
          <nav className="nav-links" aria-label={t('Main')}>
            {LINKS.map(({ to, label, icon: I, end }) => (
              <NavLink key={to} to={to} end={end} className={() => `nav-link ${inSection(pathname, to) ? 'active' : ''}`}>
                <I size={18} /> {t(label)}
              </NavLink>
            ))}
          </nav>
          <div className="nav-stats">
            <button className="icon-btn search-btn" onClick={() => setSearch(true)} aria-label={t('Search')} title={`${t('Search')} (Ctrl+K)`}>
              <Search size={20} />
            </button>
            {/* v10: the course switcher sits in the header, like Duolingo's language flag. */}
            <div className="popover-wrap" ref={courses.ref}>
              <button className="course-switch" onClick={() => courses.setOpen(!courses.open)} aria-label={t('Course: {title}. Change course', { title: t(activeCourse.title) })} aria-expanded={courses.open} style={{ ['--course' as string]: activeCourse.color }} data-course-switch>
                <Icon name={activeCourse.icon} size={18} />
                <span className="course-switch-name">{t(activeCourse.short)}</span>
                <ChevronDown size={14} />
              </button>
              {courses.open && (
                <div className="popover course-menu" role="menu">
                  <div className="eyebrow" style={{ padding: '4px 8px 8px' }}>
                    {t('My courses')}
                  </div>
                  {COURSES.map((c) => {
                    const p = courseProgress(s, c);
                    return (
                      <button
                        key={c.id}
                        className={`popover-item course-menu-item ${c.id === activeCourse.id ? 'active' : ''}`}
                        role="menuitemradio"
                        aria-checked={c.id === activeCourse.id}
                        style={{ ['--course' as string]: c.color }}
                        onClick={() => {
                          actions.setCourse(c.id);
                          courses.setOpen(false);
                          navigate('/');
                        }}
                      >
                        <span className="course-menu-icon"><Icon name={c.icon} size={17} /></span>
                        <span style={{ flex: 1, minWidth: 0 }}>{t(c.title)}</span>
                        <span className="tiny faint">{p.done}/{p.total}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <StatsBar />
            <div className="popover-wrap" ref={bell.ref}>
              <button className="icon-btn" onClick={() => bell.setOpen(!bell.open)} aria-label={t('{n} notifications', { n: notes.length })} aria-expanded={bell.open}>
                <Bell size={20} />
                {notes.length > 0 && <span className="dot-badge">{notes.length}</span>}
              </button>
              {bell.open && (
                <div className="popover" role="menu">
                  <div className="eyebrow" style={{ padding: '4px 8px 8px' }}>
                    {t('For you today')}
                  </div>
                  {notes.length ? (
                    notes.map((n) => (
                      <Link key={n.key} to={n.to} className="popover-item" role="menuitem">
                        <Icon name={n.icon} size={17} />
                        <span>{t(n.text, n.vars)}</span>
                      </Link>
                    ))
                  ) : (
                    <p className="small muted" style={{ padding: 8 }}>
                      {t('You are all caught up.')}
                    </p>
                  )}
                </div>
              )}
            </div>
            <div className="popover-wrap" ref={menu.ref}>
              <button className="avatar-btn" onClick={() => menu.setOpen(!menu.open)} aria-label={t('Account menu')} aria-expanded={menu.open}>
                <MyAvatar profile={s.profile} size={34} />
              </button>
              {menu.open && (
                <div className="popover" role="menu">
                  <div style={{ padding: '6px 8px 10px' }}>
                    <strong>{s.profile.username}</strong>
                    <div className="small muted">
                      {t('Level {n}', { n: level.level })} · {session ? (session.email ?? t('Signed in')) : t('Guest profile on this device')}
                    </div>
                  </div>
                  <Link to="/profile" className="popover-item" role="menuitem">
                    <User size={17} /> {t('Profile')}
                  </Link>
                  <Link to="/certificates" className="popover-item" role="menuitem">
                    <Award size={17} /> {t('Certificates and achievements')}
                  </Link>
                  <Link to="/progress" className="popover-item" role="menuitem">
                    <BarChart3 size={17} /> {t('Progress')}
                  </Link>
                  <Link to="/plans" className="popover-item" role="menuitem">
                    <Gem size={17} /> {t('Plans')}
                  </Link>
                  <Link to="/settings" className="popover-item" role="menuitem">
                    <SettingsIcon size={17} /> {t('Settings & Help')}
                  </Link>
                  <Link to="/account" className="popover-item" role="menuitem">
                    {session ? <UserCircle size={17} /> : <LogIn size={17} />} {session ? t('Account') : t('Sign in or sign up')}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      <SuspendedNotice />
      <main id="main">
        <Outlet />
      </main>
      <nav className="bottom-nav" aria-label={t('Main')}>
        {LINKS.map(({ to, label, icon: I, end }) => (
          <NavLink key={to} to={to} end={end} className={() => (inSection(pathname, to) ? 'active' : '')}>
            <I size={22} />
            {t(label)}
          </NavLink>
        ))}
      </nav>
      {search && <SearchModal onClose={() => setSearch(false)} />}
    </div>
  );
}

/** v9: shown when the server says this account has been blocked by PhyLingo staff. */
function SuspendedNotice() {
  const t = useT();
  const [on, setOn] = useState(false);
  useEffect(() => {
    const show = () => setOn(true);
    window.addEventListener('phylingo:suspended', show);
    return () => window.removeEventListener('phylingo:suspended', show);
  }, []);
  if (!on) return null;
  return (
    <div className="chat-banner danger" role="alert" data-suspended style={{ margin: '8px auto', maxWidth: 960 }}>
      {t('This account has been suspended by PhyLingo. Online features (friends, chat, battles, leaderboards and the tutor) are switched off. If you think this is a mistake, write to PhyLingo support from the Help page.')}
    </div>
  );
}
