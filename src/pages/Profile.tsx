import { TodayStats } from '../components/TodayStats';
import { BADGES, BadgeRow, earnedBadges } from '../data/badges';
import { providerName } from '../services/auth';
import { DailyTargetsSummary } from '../components/DailyTargets';
import { formatDate, formatMonth, formatDuration } from '../utils/date';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Settings as SettingsIcon, Lock, Zap, Flame, Target, Clock, BookOpen, FlaskConical, Star, GraduationCap, UserCircle, Award, Trophy, BarChart3, Gem, ChevronRight } from 'lucide-react';
import { actions, session, useProgress } from '../state/store';
import { MyAvatar } from '../components/Avatar';
import { Modal } from '../components/Modal';
import { ProfileAvatar, ProfileName } from './Friends';
import { followUser, listFollows, unfollowUser, fetchFriends } from '../services/social';
import { liveToken } from '../services/liveApi';
import { ACHIEVEMENTS } from '../data/achievements';
import { EXPERIMENTS } from '../lab/experiments';
import { FORMULAS, formulaSlug } from '../data/formulas';
import { coursesCompleted, experimentsCompleted, levelInfo, overallAccuracy, scoredAnswers, overallProgress, streakInfo, totalStudySeconds } from '../state/selectors';
import { Icon } from '../components/Icon';
import { StatTile } from '../components/StatTile';
import { useT, useLang } from '../i18n';
import { MathExpr } from '../components/MathText';

export function Profile() {
  const s = useProgress();
  const t = useT();
  const lang = useLang();
  const loc = useLocation();
  const [goal, setGoal] = useState(s.profile.goalNote ?? '');
  const unlocked = ACHIEVEMENTS.filter((a) => s.achievements[a.id]).length;
  useEffect(() => {
    if (loc.hash === '#achievements') document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' });
  }, [loc.hash]);
  const joined = formatMonth(s.profile.joinedAt, lang);
  const level = levelInfo(s.xp);
  const courses = coursesCompleted(s);
  const labs = EXPERIMENTS.filter((e) => (s.experiments[e.id]?.completions ?? 0) > 0);
  const favs = FORMULAS.filter((f) => s.formulaFavorites.includes(f.id));

  return (
    <div className="page">
      <div className="card profile-hero">
        <div className="profile-avatar-col">
          <MyAvatar profile={s.profile} size={96} />
          <Link to="/meet?next=/profile" className="btn btn-ghost btn-sm" data-change-avatar>
            {t('Change avatar')}
          </Link>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1>{s.profile.username}</h1>
          <BadgeRow ids={[...(s.planPerks?.badges ?? []), ...(s.planPerks?.onlyGranted ? [] : earnedBadges(s))]} />
          <p className="muted">
 {t('Joined {date}', { date: joined })} · {session ? t('Signed in with {provider}', { provider: t(providerName(session.provider)) }) : t('Guest profile on this device')}
          </p>
          <FollowCounts />
          <div className="row" style={{ gap: 10, marginTop: 10, maxWidth: 360, width: '100%', minWidth: 0 }}>
            <span className="level-num">{level.level}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="row small" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
                <strong>{t('Level {n}', { n: level.level })}</strong>
                <span className="faint">
                  {s.xp} / {level.next} XP
                </span>
              </div>
              <div className="progress xp" style={{ marginTop: 4 }}>
                <div style={{ width: `${level.pct * 100}%` }} />
              </div>
            </div>
          </div>
          <div className="row-wrap" style={{ marginTop: 10 }}>
            <span className="badge mastered">{t('{n}/{total} achievements', { n: unlocked, total: ACHIEVEMENTS.length })}</span>
          </div>
          <DailyTargetsSummary />
        </div>
        <div className="row-wrap">
          <Link to="/account" className="btn btn-secondary btn-sm">
            <UserCircle size={16} /> {session ? t('Account') : t('Sign in')}
          </Link>
          <Link to="/settings" className="btn btn-secondary btn-sm">
            <SettingsIcon size={16} /> {t('Settings & Help')}
          </Link>
        </div>
      </div>

      <section className="card today-card-profile" style={{ marginTop: 20 }} aria-label={t('Today')}>
        <h3 style={{ marginTop: 0 }}>{t('Today')}</h3>
        <TodayStats />
      </section>

      <nav className="practice-hub" aria-label={t('Your records')} style={{ marginTop: 20, marginBottom: 0 }}>
        {[
          { to: '/certificates', icon: Award, color: '#b8901c', title: 'Certificates and achievements', note: 'What you have demonstrated, grouped by kind' },
          { to: '/compete', icon: Trophy, color: '#2563eb', title: 'Leaderboards', note: 'Weekly, monthly and yearly' },
          { to: '/progress', icon: BarChart3, color: '#0f766e', title: 'Progress report', note: 'Activity, accuracy and mastery' },
          { to: '/plans', icon: Gem, color: '#7c3aed', title: 'Plans', note: 'Photon · Free, Orbit · Explorer, Pulsar · Scholar' },
        ].map((h) => (
          <Link key={h.to} to={h.to} className="hub-tile">
            <span className="hub-icon" style={{ color: h.color, background: `color-mix(in srgb, ${h.color} 14%, transparent)` }}>
              <h.icon size={22} />
            </span>
            <span className="hub-text">
              <strong>{t(h.title)}</strong>
              <span className="small muted">{t(h.note)}</span>
            </span>
            <ChevronRight size={18} className="hub-chevron" />
          </Link>
        ))}
      </nav>

      <div className="stats-row" style={{ marginTop: 20 }}>
        <StatTile icon={<Zap size={22} fill="currentColor" />} value={s.xp} label={t('Total XP')} color="var(--xp)" soft="var(--xp-soft)" />
        <StatTile icon={<Flame size={22} />} value={`${streakInfo(s).current} / ${s.streak.longest}`} label={t('Streak (current / longest)')} color="var(--streak)" soft="var(--streak-soft)" />
        <StatTile icon={<BookOpen size={22} />} value={overallProgress(s).done} label={t('Lessons completed')} color="var(--primary)" soft="var(--primary-soft)" />
        <StatTile icon={<FlaskConical size={22} />} value={experimentsCompleted(s)} label={t('Experiments completed')} color="var(--info)" soft="var(--info-soft)" />
        <StatTile icon={<Target size={22} />} value={scoredAnswers(s) ? `${Math.round(overallAccuracy(s) * 100)}%` : '—'} label={scoredAnswers(s) ? t('Accuracy') : t('No answers yet')} color="var(--success)" soft="var(--success-soft)" />
        <StatTile icon={<Clock size={22} />} value={formatDuration(totalStudySeconds(s))} label={t('Time learning')} color="var(--info)" soft="var(--info-soft)" />
      </div>

      <section className="card" style={{ marginTop: 20 }} data-badge-section>
        <h3 style={{ marginTop: 0 }}>{t('Badges')}</h3>
        <div className="badge-grid">
          {BADGES.filter((b) => (s.planPerks?.onlyGranted ? (s.planPerks?.badges ?? []).includes(b.id) : !b.granted || (s.planPerks?.badges ?? []).includes(b.id))).map((b) => {
            const has = (s.planPerks?.badges ?? []).includes(b.id) || earnedBadges(s).includes(b.id);
            return (
              <div key={b.id} className={`badge-tile ${has ? '' : 'locked'}`} data-badge-tile={b.id} data-earned={has}>
                <span className="badge-icon" aria-hidden="true">{b.icon}</span>
                <strong className="small">{t(b.name)}</strong>
                <span className="small muted">{t(b.rule)}</span>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid-2" style={{ marginTop: 20 }}>
        <div className="card stack-sm">
          <h3>{t('My learning goal')}</h3>
          <p className="small muted">{t('Write down why you are learning physics. It stays on this device.')}</p>
          <textarea className="input" rows={2} maxLength={160} value={goal} placeholder={t('For example: “Pass my physics exam in June” or “Understand how rockets work”.')} onChange={(e) => setGoal(e.target.value)} onBlur={() => actions.updateProfile({ goalNote: goal.trim() || undefined })} aria-label={t('My learning goal')} />
        </div>
        <div className="card stack-sm">
          <h3 className="row" style={{ gap: 8 }}>
            <GraduationCap size={18} /> {t('Completed courses')}
          </h3>
          {courses.length ? (
            <div className="row-wrap">
              {courses.map((c) => (
                <span key={c.id} className="badge" style={{ background: `color-mix(in srgb, ${c.color} 15%, transparent)`, color: c.color, fontSize: '0.85rem', padding: '6px 12px' }}>
                  <Icon name={c.icon} size={14} /> {t(c.title)}
                </span>
              ))}
            </div>
          ) : (
            <p className="small muted">{t('Finish every lesson in a course and it will be listed here.')}</p>
          )}
        </div>
        <div className="card stack-sm">
          <h3 className="row" style={{ gap: 8 }}>
            <FlaskConical size={18} /> {t('Completed experiments')}
          </h3>
          {labs.length ? (
            labs.map((e) => (
              <Link key={e.id} to={`/lab/${e.id}`} className="row small rec-item">
                <span style={{ flex: 1, fontWeight: 600 }}>{t(e.title)}</span>
                <span className="badge success">{t('best {n}%', { n: Math.round((s.experiments[e.id].bestScore ?? 0) * 100) })}</span>
              </Link>
            ))
          ) : (
            <p className="small muted">
              {t('No experiments completed yet.')} <Link to="/lab" className="card-link">{t('Open the Laboratory')}</Link>
            </p>
          )}
        </div>
        <div className="card stack-sm">
          <h3 className="row" style={{ gap: 8 }}>
            <Star size={18} /> {t('Favourite formulas')}
          </h3>
          {favs.length ? (
            favs.map((f) => (
              <Link key={f.id} to={`/formulas/${formulaSlug(f.id)}`} className="row small rec-item">
                <span style={{ color: 'var(--primary)', minWidth: 90 }}><MathExpr expr={f.expr} /></span>
                <span className="muted" style={{ flex: 1 }}>{f.name}</span>
              </Link>
            ))
          ) : (
            <p className="small muted">
              {t('Star a formula in the library to keep it here.')} <Link to="/formulas" className="card-link">{t('Formula Library')}</Link>
            </p>
          )}
        </div>
      </div>

      <section id="achievements" style={{ marginTop: 28 }}>
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 14 }}>
          <h2>{t('Achievements')}</h2>
          <span className="small muted">{t('{n} of {total} unlocked', { n: unlocked, total: ACHIEVEMENTS.length })}</span>
        </div>
        <div className="achievement-grid">
          {ACHIEVEMENTS.map((a) => {
            const at = s.achievements[a.id];
            const [cur, target] = a.progress(s);
            return (
              <div key={a.id} className={`card achievement ${at ? 'unlocked' : 'locked'}`}>
                <span className="achievement-icon">{at ? <Icon name={a.icon} size={26} /> : <Lock size={22} />}</span>
                <div style={{ fontWeight: 800 }}>{t(a.title)}</div>
                <div className="small muted">{t(a.description)}</div>
                {at ? (
                  <span className="tiny faint">{t('Unlocked {date}', { date: formatDate(at, lang) })}</span>
                ) : (
                  <div style={{ width: '100%' }}>
                    <div className="progress xp" style={{ height: 6 }}>
                      <div style={{ width: `${(cur / target) * 100}%` }} />
                    </div>
                    <span className="tiny faint">
                      {cur}/{target}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/** v8: followers and following (signed-in students), with the lists and Follow back / Unfollow. */
function FollowCounts() {
  const t = useT();
  const [data, setData] = useState<Awaited<ReturnType<typeof listFollows>> | null>(null);
  const [open, setOpen] = useState<'followers' | 'following' | null>(null);
  // v11: friends are counted too, so the profile agrees with the Friends tab.
  const [friends, setFriends] = useState<number | null>(null);
  const load = () => {
    if (!liveToken()) return;
    void listFollows()
      .then(setData)
      .catch(() => undefined);
    void fetchFriends()
      .then((f) => setFriends(f.friends.length))
      .catch(() => undefined);
  };
  useEffect(load, []);
  if (!data) return null;
  const list = open === 'followers' ? data.followers : open === 'following' ? data.following : [];
  return (
    <>
      <div className="row-wrap follow-counts" style={{ gap: 14, marginTop: 6 }} data-follow-counts>
        {friends !== null && (
          <Link className="link-btn" to="/friends" data-friend-count={friends}>
            <strong>{friends}</strong> {t(friends === 1 ? 'Friend' : 'Friends')}
          </Link>
        )}
        <button className="link-btn" onClick={() => setOpen('followers')}>
          <strong>{data.counts.followers}</strong> {t('Followers')}
        </button>
        <button className="link-btn" onClick={() => setOpen('following')}>
          <strong>{data.counts.following}</strong> {t('Following')}
        </button>
      </div>
      {open && (
        <Modal onClose={() => setOpen(null)} label={t(open === 'followers' ? 'Followers' : 'Following')} initialFocus="heading">
          <div className="stack">
            <h2>{t(open === 'followers' ? 'Followers' : 'Following')}</h2>
            {!list.length && <p className="muted">{t(open === 'followers' ? 'Nobody follows you yet.' : 'You do not follow anyone yet. Find students by username on the Friends page.')}</p>}
            <ul className="follow-list">
              {list.map((p) => (
                <li key={p.uid} className="row" style={{ gap: 10 }}>
                  <ProfileAvatar p={p} size={36} />
                  <ProfileName p={p} link />
                  <span style={{ flex: 1 }} />
                  {open === 'following' ? (
                    <button className="btn btn-ghost btn-sm" onClick={() => void unfollowUser(p.uid).then(load)}>
                      {t('Unfollow')}
                    </button>
                  ) : !p.followedBack ? (
                    <button className="btn btn-secondary btn-sm" onClick={() => void followUser({ uid: p.uid }).then(load)}>
                      {t('Follow back')}
                    </button>
                  ) : (
                    <span className="tiny muted">{t('You follow each other')}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Modal>
      )}
    </>
  );
}
