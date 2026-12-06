import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Trophy, UserCheck, UserPlus } from 'lucide-react';
import { useT } from '../i18n';
import { BadgeRow } from '../data/badges';
import { ProfileAvatar } from './Friends';
import { fetchPublicProfile, followUser, unfollowUser, type PublicProfileView } from '../services/social';
import { liveToken } from '../services/liveApi';

/** v8: another student's profile — avatar, name, badges, followers, this year's XP and rank. */
export function UserProfile() {
  const { name = '' } = useParams();
  const t = useT();
  const [view, setView] = useState<PublicProfileView | null>(null);
  const [state, setState] = useState<'loading' | 'ok' | 'missing' | 'signed-out'>(liveToken() ? 'loading' : 'signed-out');
  const [busy, setBusy] = useState(false);
  const load = () =>
    fetchPublicProfile(name).then(
      (v) => {
        setView(v);
        setState('ok');
      },
      () => setState('missing'),
    );
  useEffect(() => {
    if (liveToken()) void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name]);

  if (state === 'ok' && view?.relation.me) return <Navigate to="/profile" replace />;
  const p = view?.profile;
  const toggleFollow = async () => {
    if (!view || !p) return;
    setBusy(true);
    try {
      if (view.relation.following) await unfollowUser(p.uid);
      else await followUser({ uid: p.uid });
      await load();
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="page page-narrow" style={{ maxWidth: 720 }} data-user-profile={name}>
      <Link to="/compete" className="btn btn-ghost btn-sm" style={{ marginBottom: 8, marginLeft: -10 }}>
        <ArrowLeft size={16} /> {t('Back')}
      </Link>
      {state === 'loading' && <p className="muted">{t('Loading…')}</p>}
      {state === 'signed-out' && (
        <div className="card">
          <p>{t('Sign in to see other students’ profiles.')}</p>
          <Link to={`/account?next=${encodeURIComponent(`/u/${name}`)}`} className="btn btn-primary">{t('Sign in')}</Link>
        </div>
      )}
      {state === 'missing' && <div className="card muted">{t('No student with that name.')}</div>}
      {state === 'ok' && view && p && (
        <>
          <div className="card row" style={{ gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
            <ProfileAvatar p={p} size={96} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <h1 style={{ margin: 0 }}>{p.displayName || p.username}</h1>
              {p.username && <p className="muted" style={{ margin: '2px 0 8px' }}>@{p.username}</p>}
              <BadgeRow ids={p.badges} />
              <p className="small" style={{ margin: '10px 0 0' }} data-user-counts>
                <strong>{view.counts.followers}</strong> {t(view.counts.followers === 1 ? 'follower' : 'followers')} · <strong>{view.counts.following}</strong> {t('following')}
                {view.relation.followsYou && <span className="badge" style={{ marginLeft: 8 }}>{t('Follows you')}</span>}
              </p>
            </div>
            <div className="stack-sm">
              <button className={`btn ${view.relation.following ? 'btn-secondary' : 'btn-primary'}`} disabled={busy} onClick={() => void toggleFollow()} data-user-follow>
                {view.relation.following ? <UserCheck size={18} /> : <UserPlus size={18} />} {view.relation.following ? t('Following') : view.relation.followsYou ? t('Follow back') : t('Follow')}
              </button>
              {view.relation.friend && (
                <Link to={`/friends/chat/${p.uid}`} className="btn btn-ghost">
                  <MessageCircle size={18} /> {t('Message')}
                </Link>
              )}
            </div>
          </div>
          <div className="card row" style={{ gap: 12, marginTop: 14 }} data-user-year>
            <Trophy size={22} color="var(--xp)" />
            <span>
              <strong>{t('{xp} XP this year', { xp: view.year.xp })}</strong>
              {view.year.rank && <span className="muted"> · {t('#{n} on the yearly leaderboard', { n: view.year.rank })}</span>}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
