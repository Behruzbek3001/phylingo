import { GroupPhoto } from '../components/ChatParts';
import { BadgeRow } from '../data/badges';
import { FriendsPiko } from '../components/PikoContexts';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { BookOpen, Check, CircleCheck, Circle, Clock, Copy, Flame, Flag, Hand, Link2, MessageCircle, MoreHorizontal, Search, Share2, ShieldBan, Swords, UserMinus, UserPlus, Users, X } from 'lucide-react';
import { formatDate, formatDuration, resetTime } from '../utils/date';
import { dailyLesson } from '../state/daily';
import { nextLesson } from '../state/selectors';
import { actions, useProgress } from '../state/store';
import { ReportDialog } from '../components/ReportDialog';
import { Avatar } from '../components/Avatar';
import { Modal } from '../components/Modal';
import { useLang, useT, type TFn } from '../i18n';
import {
  acceptInvite,
  blockFriend,
  createInvite,
  followUser,
  listInvites,
  revokeInvite,
  type SentInvite,
  createRoom,
  chatUnread,
  fetchFriends,
  inviteToRoom,
  inviteUrl,
  nudgeFriend,
  removeFriend,
  requestFriend,
  respondFriend,
  shareLink,
  socialAvailable,
  type Friend,
  type FriendsData,
  type PublicProfile,
  listGroups,
  createGroup,
  type GroupSummary,
} from '../services/social';

/** A student's name, @handle and badges; with `link`, the name opens their profile (v8). */
export const ProfileName = ({ p, link = false }: { p: PublicProfile; link?: boolean }) => (
  <span className="friend-name">
    <strong className="friend-display">
      {link && p.username ? (
        <Link to={`/u/${encodeURIComponent(p.username)}`} className="profile-link" data-profile-link={p.username}>
          {p.displayName || p.username}
        </Link>
      ) : (
        p.displayName || p.username
      )}
      <BadgeRow ids={p.badges} compact />
    </strong>
    {p.username && <span className="friend-handle">@{p.username}</span>}
  </span>
);
export const ProfileAvatar = ({ p, size = 44 }: { p: PublicProfile; size?: number }) => <Avatar size={size} avatarId={p.avatar?.id} avatarUrl={p.avatar?.url} glyph={(p.displayName || p.username || '?').slice(0, 1).toUpperCase()} />;

/** "You're done · waiting for your friend", "Both complete · 4 days together"… */
/** The four friend-streak states, e.g. "You’re done. Waiting for your friend · 4-day streak." */
export function streakLine(s: Friend['streak'], t: TFn, name?: string) {
  const run = s.days > 0 ? ' · ' + t('{n}-day streak', { n: s.days }) : '';
  if (s.meToday && s.friendToday) return t('Both finished today') + run;
  if (s.meToday) return (name ? t('You’re done. Waiting for {name}', { name }) : t('You’re done. Waiting for your friend')) + run;
  if (s.friendToday) return (name ? t('{name} is done. Your turn', { name }) : t('Your friend is done. Your turn')) + run;
  return t('Neither of you has finished today’s lesson') + run;
}

/** Who has finished the shared day: two named marks, "You ✓" and "Bobur ○". */
function StreakMarks({ streak, name }: { streak: Friend['streak']; name: string }) {
  const t = useT();
  const mark = (done: boolean, who: string) => (
    <span className={`streak-mark ${done ? 'done' : ''}`} data-done={done}>
      {done ? <CircleCheck size={14} aria-hidden="true" /> : <Circle size={14} aria-hidden="true" />} {who}
      <span className="sr-only">: {done ? t('finished today') : t('not yet')}</span>
    </span>
  );
  return (
    <span className="streak-marks">
      {mark(streak.meToday, t('You'))}
      {mark(streak.friendToday, name)}
    </span>
  );
}

/** The shared day's deadline (midnight in Tashkent, shown in the student's own time) and their own lesson. */
function SharedDay({ nextDayAt, meToday }: { nextDayAt: number; meToday: boolean }) {
  const t = useT();
  const s = useProgress();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);
  const daily = dailyLesson(s);
  const lessonId = daily.lessonId && !daily.done ? daily.lessonId : nextLesson(s)?.id;
  const resumable = !!lessonId && !!s.lessons[lessonId]?.resume;
  return (
    <div className="card shared-day" data-shared-day>
      <span className="row" style={{ gap: 8, flex: '1 1 240px' }}>
        <Clock size={18} aria-hidden="true" />
        <span className="small">
          {t('Shared streak day ends at {time} your time (midnight in Tashkent) · {left} left', { time: resetTime(nextDayAt), left: formatDuration(Math.max(0, Math.round((nextDayAt - now) / 1000))) })}
        </span>
      </span>
      {!meToday && lessonId && (
        <Link className="btn btn-primary btn-sm" to={`/lesson/${lessonId}`} data-resume-lesson>
          <BookOpen size={16} /> {resumable ? t('Resume my lesson') : t('Start my lesson')}
        </Link>
      )}
    </div>
  );
}

export function Friends() {
  const t = useT();
  const navigate = useNavigate();
  const [ready, setReady] = useState<'checking' | 'ready' | 'signed-out' | 'unavailable'>('checking');
  const [data, setData] = useState<FriendsData | null>(null);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);
  const [battleFor, setBattleFor] = useState<'pick' | null>(null);
  const [menu, setMenu] = useState<Friend | null>(null);
  const [notice, setNotice] = useState('');
  const [reportUser, setReportUser] = useState<Friend | null>(null);
  const [nudging, setNudging] = useState<Friend | null>(null);
  const [invites, setInvites] = useState<SentInvite[]>([]);

  const [unread, setUnread] = useState<Record<string, number>>({});
  const [params, setParams] = useSearchParams();
  const load = useCallback(async () => {
    try {
      void chatUnread().then((u) => setUnread(u.unread)).catch(() => undefined);
      setData(await fetchFriends());
      void listInvites().then((r) => setInvites(r.invites)).catch(() => undefined);
      setError('');
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);
  useEffect(() => {
    void socialAvailable().then((r) => {
      setReady(r);
      if (r === 'ready') void load();
    });
  }, [load]);
  // Friends' progress changes during the day: refresh while the page is open.
  useEffect(() => {
    if (ready !== 'ready') return;
    const id = setInterval(() => void load(), 30_000);
    return () => clearInterval(id);
  }, [ready, load]);

  // "Invite to battle" from a chat opens the battle for that friend here.
  const battleWith = params.get('battle');
  useEffect(() => {
    if (!battleWith || !data) return;
    const f = data.friends.find((x) => x.uid === battleWith);
    setParams({}, { replace: true });
    if (f) void startBattleRef.current?.(f);
  }, [battleWith, data, setParams]);
  const startBattleRef = useRef<((f?: Friend) => Promise<void>) | null>(null);

  if (ready === 'checking') return <div className="page"><p className="muted">{t('Loading…')}</p></div>;
  if (ready !== 'ready') return <FriendsUnavailable why={ready} />;

  const startBattle = async (friend?: Friend) => {
    try {
      const { room } = await createRoom('mixed', 'medium');
      if (friend) await inviteToRoom(room, friend.uid).catch(() => undefined);
      navigate(`/battle/room/${room}`);
    } catch (e) {
      setNotice((e as Error).message);
    }
  };
  startBattleRef.current = startBattle;

  const reset = data ? resetTime(data.nextDayAt) : '';
  const personalReset = resetTime(dailyLesson(actions.snapshot()).nextDayAt);

  return (
    <div className="page friends-page">
      <header className="friends-header">
        <h1>{t('Friends')}</h1>
        <div className="friends-actions">
          <button className="btn btn-primary" onClick={() => setAdding(true)}>
            <UserPlus size={18} /> {t('Add friend')}
          </button>
          <button className="btn btn-secondary" onClick={() => (data?.friends.length ? setBattleFor('pick') : void startBattle())}>
            <Swords size={18} /> {t('Invite to battle')}
          </button>
        </div>
      </header>
      {notice && <p className="small" role="status">{notice}</p>}
      {error && <p className="small" style={{ color: 'var(--danger)' }}>{error}</p>}

      {data && data.battleInvites.length > 0 && (
        <section className="card stack-sm" aria-label={t('Battle invitations')}>
          {data.battleInvites.map((b) => (
            <div key={b.room} className="friend-row">
              <ProfileAvatar p={b.from} size={40} />
              <span style={{ flex: 1 }}>{t('{name} invited you to a battle', { name: b.from.displayName || b.from.username || '' })}</span>
              <Link className="btn btn-primary btn-sm" to={`/battle/room/${b.room}`}>
                <Swords size={16} /> {t('Join')}
              </Link>
            </div>
          ))}
        </section>
      )}
      {data && data.nudges.length > 0 && (
        <p className="friends-status" role="status">
          <Hand size={18} /> <span>{t('{names} nudged you today. One lesson completes your goal.', { names: data.nudges.map((n) => n.from.displayName || n.from.username).join(', ') })}</span>
        </p>
      )}

      <section aria-labelledby="friend-list">
        <h2 id="friend-list" className="section-title">{t('Your friends')}</h2>
        {data && data.friends.length === 0 && (
          <div className="card empty-state">
            <Users size={32} />
            <p>{t('No friends yet. Share your invite link or search for a username.')}</p>
          </div>
        )}
        {data && <GroupChats friends={data.friends} />}
        {data && data.friends.length > 0 && <SharedDay nextDayAt={data.nextDayAt} meToday={data.friends.some((f) => f.streak.meToday)} />}
        {data && reset && personalReset !== reset && <p className="small muted">{t('Friend streaks reset at {time} (midnight in Tashkent) for both friends; your personal day resets at {own}.', { time: reset, own: personalReset })}</p>}
        <ul className="friend-list">
          {data?.friends.map((f) => (
            <li key={f.uid} className="friend-card card" data-friend={f.username ?? f.uid}>
              <ProfileAvatar p={f} size={48} />
              <span className="friend-main">
                <ProfileName p={f} link />
                <span className={`friend-streak ${f.streak.meToday && f.streak.friendToday ? 'both' : ''}`}>
                  <Flame size={14} fill={f.streak.days > 0 ? 'currentColor' : 'none'} aria-hidden="true" /> {streakLine(f.streak, t, f.displayName || f.username || '')}
                </span>
                <StreakMarks streak={f.streak} name={f.displayName || f.username || ''} />
              </span>
              <span className="friend-buttons">
                <Link className="btn btn-primary btn-sm friend-message" to={`/friends/chat/${f.uid}`} aria-label={t('Message {name}', { name: f.displayName || f.username || '' })}>
                  <MessageCircle size={16} /> <span>{t('Message')}</span>
                  {unread[f.uid] ? <span className="unread-badge" aria-label={t('{n} unread', { n: unread[f.uid] })}>{unread[f.uid]}</span> : null}
                </Link>
                <button className="btn btn-secondary btn-sm" onClick={() => void startBattle(f)} aria-label={t('Battle {name}', { name: f.displayName || f.username || '' })}>
                  <Swords size={16} /> <span>{t('Battle')}</span>
                </button>
                {!f.streak.friendToday && (
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => setNudging(f)}
                    aria-label={t('Nudge {name}', { name: f.displayName || f.username || '' })}
                  >
                    <Hand size={16} /> <span>{t('Nudge')}</span>
                  </button>
                )}
                <button className="btn btn-ghost btn-sm" onClick={() => setMenu(f)} aria-label={t('More for {name}', { name: f.displayName || f.username || '' })}>
                  <MoreHorizontal size={16} />
                </button>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {data && (data.incoming.length > 0 || data.outgoing.length > 0) && (
        <section aria-labelledby="pending">
          <h2 id="pending" className="section-title">{t('Pending requests')}</h2>
          <ul className="friend-list">
            {data.incoming.map((p) => (
              <li key={p.uid} className="friend-card card">
                <ProfileAvatar p={p} size={48} />
                <span className="friend-main">
                  <ProfileName p={p} />
                  <span className="small muted">{t('Wants to be your friend')}</span>
                </span>
                <span className="friend-buttons">
                  <button className="btn btn-primary btn-sm" onClick={() => void respondFriend(p.uid, true).then(load)}>
                    <Check size={16} /> {t('Accept')}
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => void respondFriend(p.uid, false).then(load)} aria-label={t('Decline')}>
                    <X size={16} />
                  </button>
                </span>
              </li>
            ))}
            {data.outgoing.map((p) => (
              <li key={p.uid} className="friend-card card">
                <ProfileAvatar p={p} size={48} />
                <span className="friend-main">
                  <ProfileName p={p} />
                  <span className="small muted">{t('Request sent')}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {invites.length > 0 && <Invitations invites={invites} onChanged={load} />}

      <details className="card friends-help">
        <summary>{t('How friend streaks work')}</summary>
        <FriendsPiko />
        <p className="small">
          {t('A friend streak counts the days on which BOTH of you complete your own daily lesson. Each day counts once. The shared day ends at {time} your time (midnight in Tashkent), the same moment for both of you.', { time: reset })}
        </p>
        <p className="small">{t('Your personal streak is yours alone: a friend missing a day never breaks it.')}</p>
        <p className="small">
          <Link to="/settings#friends">{t('Privacy: who can find you and invite you to battles')}</Link>
        </p>
      </details>

      {adding && <AddFriend onClose={() => setAdding(false)} onChanged={load} />}
      {reportUser && <ReportDialog type="user" item={{ kind: 'profile', id: reportUser.uid, label: `${reportUser.displayName || ''} @${reportUser.username || ''}` }} onClose={() => setReportUser(null)} />}
      {battleFor && data && (
        <Modal onClose={() => setBattleFor(null)} label={t('Invite to battle')}>
          <div className="stack">
            <h2>{t('Invite to battle')}</h2>
            <p className="small muted">{t('Five questions, the same for both of you. Accuracy decides; an equal score is a draw.')}</p>
            {data.friends.map((f) => (
              <button key={f.uid} className="friend-row friend-pick" onClick={() => void startBattle(f)}>
                <ProfileAvatar p={f} size={36} />
                <ProfileName p={f} />
              </button>
            ))}
            <button className="btn btn-secondary" onClick={() => void startBattle()}>
              <Link2 size={16} /> {t('Make a room and share its link')}
            </button>
          </div>
        </Modal>
      )}
      {nudging && (
        <NudgeDialog
          friend={nudging}
          onClose={() => setNudging(null)}
          onSent={(msg) => {
            setNudging(null);
            setNotice(msg);
          }}
        />
      )}
      {menu && (
        <Modal onClose={() => setMenu(null)} label={menu.displayName || menu.username || ''} initialFocus="heading">
          <div className="stack">
            <h2 className="row" style={{ gap: 12, margin: 0 }}>
              <ProfileAvatar p={menu} size={48} />
              <ProfileName p={menu} />
            </h2>
            <button className="btn btn-secondary" onClick={() => void removeFriend(menu.uid).then(() => (setMenu(null), load()))}>
              <UserMinus size={16} /> {t('Remove friend')}
            </button>
            <button className="btn btn-ghost" style={{ color: 'var(--danger)' }} onClick={() => void blockFriend(menu.uid).then(() => (setMenu(null), load()))}>
              <ShieldBan size={16} /> {t('Block')}
            </button>
            <p className="tiny muted">{t('Blocking removes the friendship. They cannot find you by username or invite you again.')}</p>
            <button className="btn btn-ghost btn-sm" onClick={() => (setReportUser(menu), setMenu(null))}>
              <Flag size={14} /> {t('Report this student')}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/** Nudge explained before it is sent: what the friend sees, and that it is once a day. */
function NudgeDialog({ friend, onClose, onSent }: { friend: Friend; onClose: () => void; onSent: (msg: string) => void }) {
  const t = useT();
  const name = friend.displayName || friend.username || '';
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const send = () => {
    setBusy(true);
    void nudgeFriend(friend.uid)
      .then(() => onSent(t('Nudge sent to {name}.', { name })))
      .catch((e) => {
        if ((e as { code?: string }).code === 'nudged-today') onSent(t('You already nudged {name} today.', { name }));
        else setErr((e as Error).message);
      })
      .finally(() => setBusy(false));
  };
  return (
    <Modal onClose={onClose} label={t('Nudge {name}', { name })} initialFocus="heading">
      <div className="stack" data-nudge-dialog>
        <h2>{t('Nudge {name}?', { name })}</h2>
        <p className="small">{t('A nudge is a friendly reminder. {name} will see on their Friends page that you nudged them today, with the note “One lesson completes your goal.”', { name })}</p>
        <p className="small muted">{t('You can nudge each friend once a day. It does not change anyone’s streak, and no message or notification is sent outside PhyLingo.')}</p>
        {err && <p className="small" style={{ color: 'var(--danger)' }}>{err}</p>}
        <div className="row-wrap">
          <button className="btn btn-primary" disabled={busy} onClick={send} data-nudge-send>
            <Hand size={16} /> {t('Send nudge')}
          </button>
          <button className="btn btn-ghost" onClick={onClose}>
            {t('Cancel')}
          </button>
        </div>
      </div>
    </Modal>
  );
}

const INVITE_STATE: Record<SentInvite['status'], string> = {
  pending: 'Pending · works until {date}',
  accepted: '{friend} accepted · no lesson finished yet',
  completed: '{friend} accepted and finished a lesson',
  expired: 'Expired on {date}',
  revoked: 'Switched off',
};

/** The student's own invitations and where each one stands. */
function Invitations({ invites, onChanged }: { invites: SentInvite[]; onChanged: () => void }) {
  const t = useT();
  const lang = useLang();
  return (
    <section aria-labelledby="sent-invites">
      <h2 id="sent-invites" className="section-title">{t('Your invitations')}</h2>
      <ul className="invite-list">
        {invites.slice(0, 8).map((x) => (
          <li key={x.token} className="friend-card card invite-row" data-invite-status={x.status}>
            <span className="friend-main">
              <strong>{x.name ? t('Invite {name}', { name: x.name }) : t('Invite link')}</strong>
              <span className={`badge invite-${x.status}`}>{t(INVITE_STATE[x.status], { date: formatDate(new Date(x.expiresAt), lang), friend: x.friend?.displayName || x.friend?.username || x.name || '' })}</span>
            </span>
            {x.status === 'pending' && (
              <span className="friend-buttons">
                <button className="btn btn-ghost btn-sm" onClick={() => void shareLink(inviteUrl(x.token), t('Be my friend on PhyLingo'))}>
                  <Copy size={14} /> {t('Copy link')}
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => void revokeInvite(x.token).then(onChanged)} aria-label={t('Switch off this invitation')}>
                  <X size={14} />
                </button>
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function AddFriend({ onClose, onChanged }: { onClose: () => void; onChanged: () => void }) {
  const t = useT();
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const lang = useLang();
  const [link, setLink] = useState<{ token: string; expiresAt: number; name: string } | null>(null);
  const [forName, setForName] = useState('');
  const search = async () => {
    if (!name.trim()) return;
    setBusy(true);
    try {
      const r = await requestFriend(name.trim());
      const who = r.friend.displayName || r.friend.username || '';
      setMsg(r.status === 'requested' ? t('Request sent to {name}.', { name: who }) : t('You and {name} are friends.', { name: who }));
      onChanged();
    } catch (e) {
      const code = (e as { code?: string }).code;
      setMsg(code === 'no-such-user' ? t('Nobody with that username can be found.') : code === 'self' ? t('That is your own username.') : (e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  const share = async () => {
    try {
      // A new name makes a new personal link; the same name reuses the link already made.
      const l = link && link.name === forName.trim() ? link : await createInvite(forName.trim() || undefined);
      setLink(l);
      onChanged();
      const r = await shareLink(inviteUrl(l.token), t('Be my friend on PhyLingo'));
      const until = formatDate(new Date(l.expiresAt), lang);
      setMsg(r === 'copied' ? t('Invite link copied. It works until {date}.', { date: until }) : r === 'shared' ? t('Invite link shared. It works until {date}.', { date: until }) : t('Copy the link below.'));
    } catch (e) {
      setMsg((e as Error).message);
    }
  };
  return (
    <Modal onClose={onClose} label={t('Add friend')}>
      <div className="stack">
        <h2>{t('Add friend')}</h2>
        <label className="small" htmlFor="invite-for">
          {t('Who is it for? (optional)')}
        </label>
        <input id="invite-for" className="input" value={forName} maxLength={40} onChange={(e) => setForName(e.target.value)} placeholder={t('For example: Bobur')} autoComplete="off" />
        <p className="tiny muted" style={{ margin: 0 }}>{t('With a name, the link is personal: it works once, and you can see when {name} accepts and finishes a first lesson.', { name: forName.trim() || t('your friend') })}</p>
        <div className="row-wrap" style={{ alignItems: 'center' }}>
          <button className="btn btn-primary" onClick={() => void share()} data-invite-create>
            {'share' in navigator ? <Share2 size={16} /> : <Copy size={16} />} {forName.trim() ? t('Invite {name}', { name: forName.trim() }) : t('Copy invite link')}
          </button>
          <span className="small muted">{t('Works for 7 days')}</span>
        </div>
        {link && (
          <>
            <input className="input" readOnly value={inviteUrl(link.token)} onFocus={(e) => e.currentTarget.select()} aria-label={t('Invite link')} />
            <p className="small muted" style={{ margin: 0 }} data-invite-expiry>
              {t('This link works until {date}.', { date: formatDate(new Date(link.expiresAt), lang) })}
            </p>
          </>
        )}
        <div className="divider-text small muted">{t('or find a username')}</div>
        <form
          className="row"
          style={{ gap: 8 }}
          onSubmit={(e) => {
            e.preventDefault();
            void search();
          }}
        >
          <label className="sr-only" htmlFor="friend-username">{t('Username')}</label>
          <input id="friend-username" className="input" placeholder="@username" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} />
          <button className="btn btn-secondary" disabled={busy || !name.trim()}>
            <Search size={16} /> {t('Add')}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            disabled={busy || !name.trim()}
            data-follow
            onClick={() =>
              void followUser({ username: name.trim() })
                .then((r) => setMsg(t('You now follow {name}.', { name: r.profile?.displayName || r.profile?.username || name.trim() })))
                .catch((e) => setMsg((e as { code?: string }).code === 'no-such-user' ? t('Nobody with that username can be found.') : (e as Error).message))
            }
          >
            {t('Follow')}
          </button>
        </form>
        {msg && <p className="small" role="status">{msg}</p>}
      </div>
    </Modal>
  );
}

function FriendsUnavailable({ why }: { why: 'signed-out' | 'unavailable' }) {
  const t = useT();
  return (
    <div className="page friends-page">
      <h1>{t('Friends')}</h1>
      <div className="card stack" style={{ maxWidth: 560 }}>
        <Users size={36} color="var(--primary)" />
        {why === 'signed-out' ? (
          <>
            <p>{t('Sign in to add friends, keep a friend streak and play live battles. Your lessons and progress on this device stay as they are.')}</p>
            <Link className="btn btn-primary" to="/account?next=/friends">{t('Sign in or sign up')}</Link>
          </>
        ) : (
          <p>{t('Friends need PhyLingo’s online service, which is not connected here. Everything else works as usual.')}</p>
        )}
        <Link className="btn btn-secondary" to="/battle">
          <Swords size={16} /> {t('Battle Piko instead')}
        </Link>
      </div>
    </div>
  );
}

/** /invite/:token — who invited you, and an explicit Accept. */
export function InvitePage({ token }: { token: string }) {
  const t = useT();
  const lang = useLang();
  const navigate = useNavigate();
  const [state, setState] = useState<{ status: string; inviter?: PublicProfile; expiresAt?: number } | null>(null);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    void socialAvailable().then(async (r) => {
      setSignedIn(r === 'ready');
      if (r === 'unavailable') return setState({ status: 'offline' });
      try {
        const { readInvite } = await import('../services/social');
        setState(await readInvite(token));
      } catch {
        setState({ status: 'offline' });
      }
    });
  }, [token]);
  // Remember the invitation so it can be resumed after signing in.
  useEffect(() => {
    try {
      sessionStorage.setItem('phylingo:pending-invite', token);
    } catch {
      /* private mode */
    }
  }, [token]);
  const accept = async () => {
    setBusy(true);
    try {
      await acceptInvite(token);
      try {
        sessionStorage.removeItem('phylingo:pending-invite');
      } catch {
        /* ignore */
      }
      navigate('/friends', { replace: true });
    } catch (e) {
      setState((s) => ({ ...s, status: ((e as { body?: { status?: string } }).body?.status as string) ?? 'error' }));
    } finally {
      setBusy(false);
    }
  };
  if (!state || signedIn === null) return <div className="page"><p className="muted">{t('Loading…')}</p></div>;
  const name = state.inviter?.displayName || state.inviter?.username || '';
  const MESSAGES: Record<string, string> = {
    expired: 'This invitation has expired. Ask {name} for a new link.',
    used: 'This personal invitation has already been used. Ask {name} for a new link.',
    revoked: '{name} has withdrawn this invitation.',
    self: 'This is your own invitation. Share it with a friend.',
    'already-friends': 'You and {name} are already friends.',
    'not-found': 'This invitation link is not valid.',
    unavailable: 'This invitation cannot be used.',
    offline: 'Invitations need PhyLingo’s online service, which is not connected here.',
    error: 'Something went wrong. Try again.',
  };
  return (
    <div className="page" style={{ maxWidth: 520 }}>
      <div className="card stack" style={{ textAlign: 'center', alignItems: 'center' }}>
        {state.inviter && <ProfileAvatar p={state.inviter} size={88} />}
        {state.status === 'valid' ? (
          <>
            <h1>{t('{name} invited you to be friends', { name })}</h1>
            <p className="muted">{t('Friends can see each other’s username, avatar and friend streak — never your email or answers.')}</p>
            {state.expiresAt && <p className="small muted" data-invite-expiry>{t('This link works until {date}.', { date: formatDate(new Date(state.expiresAt), lang) })}</p>}
            {signedIn ? (
              <button className="btn btn-primary btn-lg" disabled={busy} onClick={() => void accept()}>
                <Check size={18} /> {t('Accept')}
              </button>
            ) : (
              <Link className="btn btn-primary btn-lg" to={`/account?next=${encodeURIComponent(`/invite/${token}`)}`}>
                {t('Sign in to accept')}
              </Link>
            )}
            <Link className="btn btn-ghost" to="/">{t('Not now')}</Link>
          </>
        ) : (
          <>
            <p>{t(MESSAGES[state.status] ?? MESSAGES.error, { name })}</p>
            <Link className="btn btn-secondary" to="/friends">{t('Go to Friends')}</Link>
          </>
        )}
      </div>
    </div>
  );
}

/** v8: group chats with 3–8 friends: the list, and making a new group. */
function GroupChats({ friends }: { friends: PublicProfile[] }) {
  const t = useT();
  const navigate = useNavigate();
  const [groups, setGroups] = useState<GroupSummary[] | null>(null);
  const [making, setMaking] = useState(false);
  const [name, setName] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    void listGroups().then(setGroups, () => setGroups([]));
  }, []);
  const make = async () => {
    setError('');
    try {
      const g = await createGroup(name.trim(), picked);
      navigate(`/friends/group/${g.id}`);
    } catch (e) {
      setError((e as { message?: string }).message ?? t('Something went wrong. Try again.'));
    }
  };
  return (
    <section className="card stack-sm" data-group-chats>
      <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
        <h3 style={{ margin: 0 }}>{t('Group chats')}</h3>
        <button className="btn btn-secondary btn-sm" onClick={() => setMaking((v) => !v)} disabled={friends.length < 2} data-group-new>
          {t('New group')}
        </button>
      </div>
      {friends.length < 2 && <p className="small muted" style={{ margin: 0 }}>{t('Add at least two friends to start a group chat.')}</p>}
      {making && (
        <div className="stack-sm" data-group-form>
          <input className="input" placeholder={t('Group name, e.g. Physics squad')} value={name} maxLength={40} onChange={(e) => setName(e.target.value)} aria-label={t('Group name')} />
          <span className="small muted">{t('Choose 2 to 7 friends')}</span>
          <div className="row-wrap" style={{ gap: 6 }}>
            {friends.map((f) => {
              const on = picked.includes(f.uid);
              return (
                <button key={f.uid} type="button" className={`chip ${on ? 'active' : ''}`} aria-pressed={on} onClick={() => setPicked((p) => (on ? p.filter((x) => x !== f.uid) : p.length < 7 ? [...p, f.uid] : p))}>
                  {f.displayName || f.username}
                </button>
              );
            })}
          </div>
          {error && <p className="small error-text" role="alert" style={{ margin: 0 }}>{error}</p>}
          <button className="btn btn-primary btn-sm" disabled={!name.trim() || picked.length < 2} onClick={() => void make()} data-group-create>
            {t('Create group')}
          </button>
        </div>
      )}
      {groups && groups.length > 0 && (
        <ul className="friend-list">
          {groups.map((g) => (
            <li key={g.id}>
              <Link to={`/friends/group/${g.id}`} className="row" style={{ gap: 10, padding: '6px 0' }} data-group-link={g.id}>
                {g.photo ? (
                  <GroupPhoto photo={g.photo} name={g.name} size={36} />
                ) : (
                  <span className="row" style={{ gap: 0 }}>
                    {g.members.slice(0, 3).map((m) => (
                      <ProfileAvatar key={m.uid} p={m} size={28} />
                    ))}
                  </span>
                )}
                <span style={{ flex: 1, minWidth: 0 }}>
                  <strong>{g.name}</strong>
                  <span className="tiny muted" style={{ display: 'block' }}>{g.members.map((m) => m.displayName || m.username).join(', ')}</span>
                </span>
                {!!g.unread && <span className="badge primary">{g.unread}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

