import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Clock, Users } from 'lucide-react';
import { useT } from '../i18n';
import { signInPath } from '../utils/nav';
import { GroupPhoto } from '../components/ChatParts';
import { previewGroup, requestJoinGroup, socialAvailable, type GroupPreview } from '../services/social';

/** v9: a group invite link (/join/:token). The student asks to join; the owner accepts or declines. */
export function GroupJoin() {
  const { token = '' } = useParams();
  const t = useT();
  const navigate = useNavigate();
  const [state, setState] = useState<'loading' | 'signed-out' | 'unavailable' | 'ready'>('loading');
  const [preview, setPreview] = useState<GroupPreview | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    void socialAvailable().then(async (s) => {
      if (s !== 'ready') return setState(s);
      try {
        setPreview(await previewGroup(token));
        setState('ready');
      } catch {
        setState('unavailable');
      }
    });
  }, [token]);

  if (state === 'loading') return <div className="page page-narrow"><p className="muted">{t('Loading…')}</p></div>;
  if (state === 'signed-out')
    return (
      <div className="page page-narrow stack" data-group-join="signed-out">
        <h1>{t('Join a group')}</h1>
        <p>{t('Sign in to ask to join this group.')}</p>
        <Link className="btn btn-primary" to={signInPath(`/join/${token}`)}>{t('Sign in')}</Link>
      </div>
    );
  if (state === 'unavailable' || !preview || preview.status === 'invalid')
    return (
      <div className="page page-narrow stack" data-group-join="invalid">
        <h1>{t('Join a group')}</h1>
        <p className="muted">{t('This invite link is no longer valid. Ask a member of the group for a new one.')}</p>
        <Link className="btn btn-secondary" to="/friends">{t('Back to friends')}</Link>
      </div>
    );
  const g = preview.group;
  const owner = g.owner.displayName || g.owner.username || '';
  return (
    <div className="page page-narrow" data-group-join={preview.status}>
      <div className="card stack" style={{ alignItems: 'center', textAlign: 'center' }}>
        <GroupPhoto photo={g.photo} name={g.name} size={88} />
        <h1 style={{ margin: 0 }}>{g.name}</h1>
        <p className="muted row" style={{ gap: 6 }}>
          <Users size={16} /> {t('{n} members', { n: g.size })} · {t('Owner: {name}', { name: owner })}
        </p>
        {preview.status === 'member' && (
          <button className="btn btn-primary" onClick={() => navigate(`/friends/group/${g.id}`)}>{t('Open the group')}</button>
        )}
        {preview.status === 'requested' && (
          <p className="row" style={{ gap: 6 }} data-join-requested>
            <Clock size={16} /> {t('Your request has been sent. You will see the group in Friends once {name} accepts it.', { name: owner })}
          </p>
        )}
        {preview.status === 'full' && <p className="muted">{t('This group is full.')}</p>}
        {preview.status === 'open' && (
          <>
            <p className="small">{t('Ask to join this group. {name} will accept or decline your request.', { name: owner })}</p>
            <button
              className="btn btn-primary"
              disabled={busy}
              data-join-request
              onClick={async () => {
                setBusy(true);
                setError('');
                try {
                  const r = await requestJoinGroup(token);
                  setPreview({ ...preview, status: r.status });
                } catch (e) {
                  setError((e as Error).message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              {t('Ask to join')}
            </button>
          </>
        )}
        {error && <p className="small" role="alert" style={{ color: 'var(--danger-strong)' }}>{error}</p>}
      </div>
    </div>
  );
}
