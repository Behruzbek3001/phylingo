import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, Clock, Copy, Link2, RotateCcw, Swords, Users, WifiOff, X } from 'lucide-react';
import { useT } from '../i18n';
import { getQuestion, COURSES } from '../data/curriculum';
import { MathText } from '../components/MathText';
import { ProfileAvatar, ProfileName } from './Friends';
import {
  answerRoom,
  battleUrl,
  configRoom,
  fetchFriends,
  inviteToRoom,
  joinRoom,
  rematchRoom,
  roomState,
  setReady,
  shareLink,
  socialAvailable,
  type BattleState,
  type Friend,
} from '../services/social';
import type { Question } from '../types';

const LEVELS = [
  { id: 'easy', label: 'Relaxed' },
  { id: 'medium', label: 'Balanced' },
  { id: 'hard', label: 'Challenging' },
] as const;

const optionsOf = (q: Question, t: (k: string) => string) => (q.type === 'truefalse' ? [t('True'), t('False')] : q.type === 'mcq' || q.type === 'formula' ? q.options : []);
/** The server marks choices by index and true/false as a boolean. */
const toAnswer = (q: Question, i: number): number | boolean => (q.type === 'truefalse' ? i === 0 : i);
const fromAnswer = (q: Question, a: number | boolean | null | undefined): number | null => (a === null || a === undefined ? null : q.type === 'truefalse' ? (a ? 0 : 1) : Number(a));

/**
 * A live battle between two friends. The server picks the five questions, keeps the answers and
 * marks them; this page only shows them. It asks the server for the room every 1.5 s, which also
 * tells the server this player is still here (a dropped connection can rejoin within 90 s).
 */
export function BattleRoom() {
  const { roomId = '' } = useParams();
  const t = useT();
  const navigate = useNavigate();
  const [st, setSt] = useState<BattleState | null>(null);
  const [error, setError] = useState<{ code?: string; message: string } | null>(null);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [offline, setOffline] = useState(false);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const joined = useRef(false);

  const refresh = useCallback(async () => {
    try {
      const s = await roomState(roomId);
      setOffline(false);
      // Not a player yet: take the open place (an explicit "Join" for a link opened by a stranger is the invite page's job).
      if (s.spectator && !joined.current && (s.status === 'waiting' || s.status === 'lobby')) {
        joined.current = true;
        setSt(await joinRoom(roomId));
      } else setSt(s);
      setError(null);
    } catch (e) {
      const err = e as { code?: string; status?: number; message: string };
      if (!err.status) setOffline(true);
      else setError({ code: err.code, message: err.message });
    }
  }, [roomId]);

  useEffect(() => {
    void socialAvailable().then((r) => {
      setSignedIn(r === 'ready');
      if (r === 'ready') {
        void refresh();
        void fetchFriends()
          .then((d) => setFriends(d.friends))
          .catch(() => undefined);
      }
    });
  }, [refresh]);
  const live = !!st && ['waiting', 'lobby', 'playing'].includes(st.status);
  useEffect(() => {
    if (!signedIn || (st && !live)) return;
    const id = setInterval(() => void refresh(), 1500);
    return () => clearInterval(id);
  }, [signedIn, live, st, refresh]);
  const now = useTick(st?.status === 'playing' || st?.status === 'waiting' || st?.status === 'lobby');

  if (signedIn === false) {
    return (
      <div className="page" style={{ maxWidth: 560 }}>
        <div className="card stack" style={{ textAlign: 'center' }}>
          <Swords size={40} color="var(--primary)" style={{ margin: '0 auto' }} />
          <h1>{t('Friendly battle')}</h1>
          <p className="muted">{t('Sign in to join this battle. Live battles need PhyLingo’s online service.')}</p>
          <Link className="btn btn-primary" to={`/account?next=${encodeURIComponent(`/battle/room/${roomId}`)}`}>{t('Sign in or sign up')}</Link>
          <Link className="btn btn-ghost" to="/battle">{t('Battle Piko instead')}</Link>
        </div>
      </div>
    );
  }
  if (error) {
    const msg = error.code === 'room-full' ? t('Two players are already in this room.') : error.code === 'room-closed' ? t('This battle has already started or has closed.') : error.code === 'no-room' ? t('This battle room does not exist or has closed.') : error.message;
    return (
      <div className="page" style={{ maxWidth: 560 }}>
        <div className="card stack" style={{ textAlign: 'center' }}>
          <p>{msg}</p>
          <Link className="btn btn-primary" to="/friends">{t('Back to Friends')}</Link>
        </div>
      </div>
    );
  }
  if (!st) return <div className="page"><p className="muted">{t('Loading…')}</p></div>;

  const me = st.players.find((p) => p.uid === st.me);
  const other = st.players.find((p) => p.uid !== st.me);
  const host = me?.host;
  const share = async () => {
    const r = await shareLink(battleUrl(st.id), t('Battle me on PhyLingo'));
    setNote(r === 'copied' ? t('Room link copied.') : r === 'shared' ? t('Room link shared.') : t('Copy the room code: {code}', { code: st.id }));
  };
  const act = async (fn: () => Promise<BattleState>) => {
    setBusy(true);
    try {
      setSt(await fn());
    } catch (e) {
      const err = e as { body?: { state?: BattleState }; message: string };
      if (err.body?.state) setSt(err.body.state);
      else setNote(err.message);
    } finally {
      setBusy(false);
    }
  };

  // ── waiting room ──
  if (st.status === 'waiting' || st.status === 'lobby') {
    return (
      <div className="page battle-room" style={{ maxWidth: 640 }}>
        <h1>{t('Friendly battle')}</h1>
        <p className="muted">{t('Five questions, the same for both of you. Accuracy decides; an equal score is a draw. Battles never change your lessons, mastery or streak.')}</p>
        {offline && (
          <p className="chat-banner" role="status">
            <WifiOff size={16} /> {t('Connection lost — reconnecting. You keep your seat for a short while.')}
          </p>
        )}
        <div className="card stack">
          {st.expiresAt && (
            <p className="small muted battle-expiry" role="timer">
              {t('Room {code} · closes in {time} if the battle has not started', { code: st.id, time: fmtLeft(st.expiresAt - now) })}
            </p>
          )}
          <div className="battle-players">
            {[me, other].map((p, i) =>
              p ? (
                <div key={p.uid} className="battle-player" data-host={p.host || undefined}>
                  <ProfileAvatar p={p} size={56} />
                  <ProfileName p={p} />
                  <span className="tiny muted">{p.host ? t('Host') : t('Guest')}{p.uid === st.me ? ` · ${t('you')}` : ''}</span>
                  {p.connected ? (
                    <span className={`badge ${p.ready ? 'success' : ''}`}>{p.ready ? t('Ready') : t('Not ready')}</span>
                  ) : (
                    <span className="badge warning">
                      <WifiOff size={14} /> {t('Reconnecting…')}
                    </span>
                  )}
                </div>
              ) : (
                <div key={i} className="battle-player empty">
                  <span className="battle-slot" aria-hidden="true"><Users size={24} /></span>
                  <strong className="small">{t('Empty seat')}</strong>
                  <span className="tiny muted">{t('Waiting for your friend…')}</span>
                </div>
              ),
            )}
          </div>
          <div className="grid-2" style={{ gap: 12 }}>
            <label className="stack-sm">
              <span className="small" style={{ fontWeight: 700 }}>{t('Topic')}</span>
              <select className="input" value={st.topic} disabled={!host || busy} onChange={(e) => void act(() => configRoom(st.id, e.target.value, st.level))}>
                <option value="mixed">{t('Mixed')}</option>
                {COURSES.map((c) => (
                  <option key={c.id} value={c.id}>{t(c.title)}</option>
                ))}
              </select>
            </label>
            <label className="stack-sm">
              <span className="small" style={{ fontWeight: 700 }}>{t('Difficulty')}</span>
              <select className="input" value={st.level} disabled={!host || busy} onChange={(e) => void act(() => configRoom(st.id, st.topic, e.target.value))}>
                {LEVELS.map((l) => (
                  <option key={l.id} value={l.id}>{t(l.label)}</option>
                ))}
              </select>
            </label>
          </div>
          {!host && <p className="tiny muted">{t('The player who made the room chooses the topic. Changing it asks both of you to confirm again.')}</p>}
          <button className={`btn btn-lg ${me?.ready ? 'btn-secondary' : 'btn-primary'}`} disabled={busy || !other} onClick={() => void act(() => setReady(st.id, !me?.ready))}>
            {me?.ready ? (other?.ready ? t('Starting…') : t('Ready — waiting for your friend')) : !other ? t('Waiting for your friend…') : t('I’m ready')}
          </button>
        </div>
        {!other && (
          <div className="card stack-sm">
            <h2 className="section-title">{t('Invite a friend')}</h2>
            <button className="btn btn-secondary" onClick={() => void share()}>
              <Copy size={16} /> {t('Copy room link')}
            </button>
            {friends.map((f) => (
              <button key={f.uid} className="friend-row friend-pick" onClick={() => void inviteToRoom(st.id, f.uid).then(() => setNote(t('Invitation sent to {name}.', { name: f.displayName || f.username || '' }))).catch((e) => setNote((e as Error).message))}>
                <ProfileAvatar p={f} size={36} />
                <ProfileName p={f} />
                <Link2 size={16} style={{ marginLeft: 'auto' }} />
              </button>
            ))}
            <p className="tiny muted">{t('Room code: {code}. Unstarted rooms close after 15 minutes.', { code: st.id })}</p>
          </div>
        )}
        {note && <p className="small" role="status">{note}</p>}
      </div>
    );
  }

  if (st.status === 'expired') {
    return (
      <div className="page" style={{ maxWidth: 560 }}>
        <div className="card stack" style={{ textAlign: 'center' }}>
          <Clock size={36} style={{ margin: '0 auto' }} />
          <p>{t('This room closed because the battle did not start within 15 minutes.')}</p>
          <Link className="btn btn-primary" to="/friends">{t('Back to Friends')}</Link>
        </div>
      </div>
    );
  }

  const questions = st.questions.map((id) => getQuestion(id)?.question).filter(Boolean) as Question[];

  // ── playing ──
  if (st.status === 'playing') {
    const i = st.my.findIndex((x) => !x);
    const q = i >= 0 ? questions[i] : null;
    const left = Math.max(0, Math.ceil(((st.endsAt ?? now) - now) / 1000));
    return (
      <div className="page battle-room" style={{ maxWidth: 720 }}>
        <div className="battle-score">
          {[me, other].map((p) =>
            p ? (
              <div key={p.uid} className="battle-score-side">
                <ProfileAvatar p={p} size={36} />
                <div style={{ flex: 1 }}>
                  <div className="small" style={{ fontWeight: 700 }}>{p.uid === st.me ? t('You') : p.displayName || p.username}</div>
                  <div className="progress" aria-label={t('{n} of {total} answered', { n: p.answered, total: st.questions.length })}>
                    <div style={{ width: `${(p.answered / st.questions.length) * 100}%` }} />
                  </div>
                </div>
                {!p.connected && (
                  <span className="badge" title={t('Reconnecting…')}>
                    <WifiOff size={14} /> {t('Reconnecting…')}
                  </span>
                )}
              </div>
            ) : null,
          )}
          <span className="badge battle-timer" aria-live="off">
            <Clock size={14} /> {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
          </span>
        </div>
        {offline && <p className="small" role="status"><WifiOff size={14} /> {t('Connection lost — trying again. Your answers so far are saved.')}</p>}
        {q ? (
          <div className="card stack">
            <div className="eyebrow">{t('Question {n} of {total}', { n: i + 1, total: questions.length })}</div>
            <h2 className="question-prompt"><MathText text={q.prompt} /></h2>
            <div className="choices">
              {optionsOf(q, t).map((o, k) => (
                <button key={k} className="choice" disabled={busy} onClick={() => void act(() => answerRoom(st.id, i, toAnswer(q, k)))}>
                  <span className="choice-key">{k + 1}</span>
                  <span><MathText text={o} /></span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="card stack" style={{ textAlign: 'center' }}>
            <Check size={36} color="var(--success)" style={{ margin: '0 auto' }} />
            <p>{t('All answered. Waiting for {name} to finish…', { name: other?.displayName || other?.username || '' })}</p>
          </div>
        )}
      </div>
    );
  }

  // ── result ──
  const resultText = st.status === 'abandoned' ? t('{name} left the battle. No result is recorded.', { name: st.players.find((p) => p.uid === st.leftBy)?.displayName || '' }) : st.result === 'won' ? t('You won!') : st.result === 'lost' ? t('{name} won this time.', { name: other?.displayName || other?.username || '' }) : t('A draw!');
  return (
    <div className="page battle-room" style={{ maxWidth: 720 }}>
      <div className="card stack" style={{ textAlign: 'center' }}>
        <h1>{resultText}</h1>
        <div className="battle-players">
          {[me, other].map((p) =>
            p ? (
              <div key={p.uid} className="battle-player">
                <ProfileAvatar p={p} size={56} />
                <ProfileName p={p} />
                <strong className="battle-final">{t('{n} of {total}', { n: p.score, total: st.questions.length })}</strong>
              </div>
            ) : null,
          )}
        </div>
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          {other && st.status === 'finished' && (
            <button className="btn btn-primary" disabled={busy} onClick={() => void rematchRoom(st.id).then((r) => navigate(`/battle/room/${r.room}`))}>
              <RotateCcw size={16} /> {t('Rematch')}
            </button>
          )}
          <Link className="btn btn-secondary" to="/friends">{t('Back to Friends')}</Link>
        </div>
      </div>
      <h2 className="section-title" style={{ marginTop: 20 }}>{t('Review')}</h2>
      <ol className="battle-review">
        {questions.map((q, i) => {
          const mine = fromAnswer(q, st.my[i]?.answer);
          const right = fromAnswer(q, st.reveal[i]);
          const ok = st.my[i]?.correct;
          const opts = optionsOf(q, t);
          return (
            <li key={q.id} className={`card stack-sm ${ok ? 'is-right' : 'is-wrong'}`}>
              <div className="row" style={{ gap: 8, alignItems: 'flex-start' }}>
                {ok ? <Check size={18} color="var(--success)" /> : <X size={18} color="var(--danger)" />}
                <strong><MathText text={q.prompt} /></strong>
              </div>
              <div className="small">
                {t('Your answer')}: {mine === null ? t('No answer') : <MathText text={opts[mine] ?? ''} />}
              </div>
              {!ok && right !== null && (
                <div className="small">
                  {t('Correct answer')}: <MathText text={opts[right] ?? ''} />
                </div>
              )}
              <p className="small muted"><MathText text={q.explanation} /></p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Re-renders every half second while a round is running (for the clock). */
const fmtLeft = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

function useTick(on: boolean) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [on]);
  return now;
}
