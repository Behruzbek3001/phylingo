import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { signInPath } from '../utils/nav';
import { AlertCircle, ArrowLeft, Flag, MoreHorizontal, RotateCw, ShieldBan, Swords, WifiOff } from 'lucide-react';
import { Composer, ForwardDialog, MessageActions, MessageBody, draftToSend, type Draft } from '../components/ChatParts';
import { useLang, useT } from '../i18n';
import { formatDate } from '../utils/date';
import { Modal } from '../components/Modal';
import { ReportDialog } from '../components/ReportDialog';
import { ProfileAvatar } from './Friends';
import { blockFriend, chatRead, chatSend, newClientId, socialAvailable, type ChatMessage, type ForwardSource, type PublicProfile, type SendExtra } from '../services/social';

/** A message as shown: from the server, or one of ours still on its way (or failed). */
interface Shown extends ChatMessage {
  state: 'sent' | 'sending' | 'failed';
  /** What the send carries (kept for a retry). */
  extra?: SendExtra;
}
const POLL_MS = 3000;
const draftKey = (uid: string) => `phylingo:chat-draft:${uid}`;
const readDraft = (uid: string) => {
  try {
    return localStorage.getItem(draftKey(uid)) ?? '';
  } catch {
    return '';
  }
};
const writeDraft = (uid: string, text: string) => {
  try {
    if (text) localStorage.setItem(draftKey(uid), text);
    else localStorage.removeItem(draftKey(uid));
  } catch {
    /* private mode: the draft lives only in this page */
  }
};
/** Joins server messages into what is shown, once each: a message we sent is matched by its client id. */
function merge(prev: Shown[], incoming: ChatMessage[]): Shown[] {
  if (!incoming.length) return prev;
  const out = [...prev];
  for (const m of incoming) {
    const i = out.findIndex((x) => x.id === m.id || (x.cid && x.cid === m.cid));
    if (i >= 0) out[i] = { ...m, state: 'sent' };
    else out.push({ ...m, state: 'sent' });
  }
  // Pending messages stay at the end, in the order they were written.
  return [...out.filter((m) => m.state === 'sent').sort((a, b) => a.at - b.at), ...out.filter((m) => m.state !== 'sent')];
}

/**
 * v6 private chat between two accepted friends. Messages are stored on the server, delivered by
 * short polling (every 3 s while the page is visible), and marked read when the thread is open.
 * A message is shown at once as "Sending…"; if it fails it stays with a Retry button, and a retry
 * re-sends the same client id, so the server stores it once. The unsent draft is kept per friend.
 */
export function Chat() {
  const { uid = '' } = useParams();
  const t = useT();
  const lang = useLang();
  const navigate = useNavigate();
  const [peer, setPeer] = useState<PublicProfile | null>(null);
  const [msgs, setMsgs] = useState<Shown[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'offline' | 'closed' | 'signed-out'>('loading');
  const [draft, setDraft] = useState(() => readDraft(uid));
  const [menu, setMenu] = useState(false);
  const [report, setReport] = useState<Shown | null>(null);
  const [notice, setNotice] = useState('');
  const [replyTo, setReplyTo] = useState<Shown | null>(null);
  const [forward, setForward] = useState<ForwardSource | null>(null);
  const lastId = useRef<string | undefined>(undefined);
  const listRef = useRef<HTMLDivElement>(null);
  const stick = useRef(true);

  const poll = useCallback(async () => {
    try {
      const r = await chatRead(uid, lastId.current);
      setPeer(r.with);
      if (r.messages.length) {
        lastId.current = r.messages[r.messages.length - 1].id;
        setMsgs((p) => merge(p, r.messages));
      }
      setStatus('ready');
    } catch (e) {
      const code = (e as { status?: number }).status;
      if (code === 403 || code === 404) setStatus('closed');
      else if (code === 401) setStatus('signed-out');
      else setStatus((s) => (s === 'closed' ? s : 'offline'));
    }
  }, [uid]);

  useEffect(() => {
    let alive = true;
    lastId.current = undefined;
    setMsgs([]);
    setDraft(readDraft(uid));
    void socialAvailable().then((r) => {
      if (!alive) return;
      if (r === 'signed-out') return setStatus('signed-out');
      void poll();
    });
    const timer = setInterval(() => document.visibilityState === 'visible' && void poll(), POLL_MS);
    const onVisible = () => document.visibilityState === 'visible' && void poll();
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('online', onVisible);
    return () => {
      alive = false;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('online', onVisible);
    };
  }, [uid, poll]);

  // Keep the newest message in view, unless the student has scrolled up to read history.
  useLayoutEffect(() => {
    const el = listRef.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, [msgs]);

  const deliver = async (m: Shown) => {
    setMsgs((p) => p.map((x) => (x.cid === m.cid ? { ...x, state: 'sending' } : x)));
    try {
      const r = await chatSend(uid, m.text, m.cid, m.extra);
      if (r.message) setMsgs((p) => merge(p, [r.message!]));
      else setMsgs((p) => p.map((x) => (x.cid === m.cid ? { ...x, state: 'sent' } : x)));
    } catch (e) {
      const code = (e as { status?: number }).status;
      if (code === 403) setStatus('closed');
      setNotice(code === 429 ? (e as Error).message : '');
      setMsgs((p) => p.map((x) => (x.cid === m.cid ? { ...x, state: 'failed' } : x)));
    }
  };

  const send = (d: Draft) => {
    const { extra, file, reply } = draftToSend(d, replyTo);
    const m: Shown = { id: '', cid: newClientId(), from: 'me', text: d.text, at: Date.now(), state: 'sending', extra, ...(file ? { file } : {}), ...(reply ? { replyTo: reply } : {}) };
    stick.current = true;
    setMsgs((p) => [...p, m]);
    setDraft('');
    setReplyTo(null);
    writeDraft(uid, '');
    void deliver(m);
  };
  const jumpTo = (id: string) => document.querySelector(`[data-msg-id="${CSS.escape(id)}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const name = peer?.displayName || peer?.username || t('Friend');
  const nameOf = (from: string) => (from === uid ? name : t('You'));
  // Two people in a conversation: anything not from the friend is the student's own.
  const mine = (m: Shown) => m.from !== uid;
  let lastDay = '';

  if (status === 'signed-out')
    return (
      <div className="page chat-page">
        <p>{t('Sign in to message your friends.')}</p>
        <Link className="btn btn-primary" to={signInPath(`/friends/chat/${uid}`)}>
          {t('Sign in')}
        </Link>
      </div>
    );

  return (
    <div className="page chat-page">
      <header className="chat-header">
        <Link className="btn btn-ghost btn-sm" to="/friends" aria-label={t('Back to friends')}>
          <ArrowLeft size={18} />
        </Link>
        {peer && <ProfileAvatar p={peer} size={40} />}
        <span className="chat-peer">
          <strong>{name}</strong>
          {peer?.username && <span className="friend-handle">@{peer.username}</span>}
        </span>
        <button className="btn btn-ghost btn-sm" onClick={() => setMenu(true)} aria-label={t('More')}>
          <MoreHorizontal size={18} />
        </button>
      </header>

      {status === 'offline' && (
        <p className="chat-banner" role="status">
          <WifiOff size={16} /> {t('Reconnecting… Messages you write will be sent when you are back online.')}
        </p>
      )}
      {status === 'closed' && (
        <p className="chat-banner danger" role="status">
          <AlertCircle size={16} /> {t('This conversation is not available. You can only message friends, and not after either of you blocks the other.')}
        </p>
      )}
      {notice && (
        <p className="chat-banner" role="alert">
          {notice}
        </p>
      )}

      <div
        className="chat-list"
        ref={listRef}
        role="log"
        aria-live="polite"
        aria-label={t('Messages with {name}', { name })}
        onScroll={(e) => {
          const el = e.currentTarget;
          stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
        }}
      >
        {status === 'loading' && <p className="small muted chat-empty">{t('Loading messages…')}</p>}
        {status !== 'loading' && !msgs.length && <p className="small muted chat-empty">{t('No messages yet. Say hello, or invite {name} to a battle.', { name })}</p>}
        {msgs.map((m) => {
          const day = formatDate(new Date(m.at), lang);
          const showDay = day !== lastDay;
          lastDay = day;
          const own = mine(m);
          return (
            <div key={m.cid || m.id} className="chat-item">
              {showDay && <p className="chat-day tiny muted">{day}</p>}
              <div className={`chat-msg ${own ? 'own' : 'theirs'} ${m.state}`} data-state={m.state} data-msg-id={m.id || undefined}>
                <MessageBody m={m} nameOf={nameOf} onQuote={jumpTo} />
                <span className="chat-meta tiny">
                  {m.state === 'sending' ? t('Sending…') : m.state === 'failed' ? t('Not sent') : new Date(m.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  {m.state === 'failed' && (
                    <button className="btn btn-ghost btn-xs" onClick={() => void deliver(m)}>
                      <RotateCw size={12} /> {t('Retry')}
                    </button>
                  )}
                  {m.state === 'sent' && m.id && <MessageActions onReply={() => setReplyTo(m)} onForward={() => setForward({ from: 'chat', with: uid, msgId: m.id })} />}
                  {!own && m.state === 'sent' && (
                    <button className="btn btn-ghost btn-xs chat-report" onClick={() => setReport(m)} aria-label={t('Report this message')}>
                      <Flag size={12} />
                    </button>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <Composer
        inputId="chat-input"
        value={draft}
        disabled={status === 'closed'}
        placeholder={t('Write a message')}
        onChange={(v) => {
          setDraft(v);
          writeDraft(uid, v);
        }}
        onSend={send}
        reply={replyTo ? { name: nameOf(replyTo.from), text: replyTo.text || (replyTo.file?.kind === 'audio' ? t('Voice message') : replyTo.file?.name ?? '') } : null}
        onCancelReply={() => setReplyTo(null)}
      />
      <p className="tiny muted chat-privacy">{t('Only you and {name} can read this conversation. Reported messages are seen by a moderator.', { name })}</p>

      {menu && (
        <Modal onClose={() => setMenu(false)} label={name}>
          <div className="stack">
            <h2>{name}</h2>
            <Link className="btn btn-secondary" to={`/friends?battle=${uid}`} onClick={() => setMenu(false)}>
              <Swords size={16} /> {t('Invite to battle')}
            </Link>
            <button className="btn btn-secondary" onClick={() => (setMenu(false), setReport({ id: '', cid: '', from: uid, text: '', at: 0, state: 'sent' }))}>
              <Flag size={16} /> {t('Report this student')}
            </button>
            <button
              className="btn btn-danger"
              onClick={async () => {
                if (!confirm(t('Block {name}? The friendship ends and neither of you can message the other.', { name }))) return;
                await blockFriend(uid).catch(() => undefined);
                navigate('/friends');
              }}
            >
              <ShieldBan size={16} /> {t('Block')}
            </button>
          </div>
        </Modal>
      )}
      {forward && <ForwardDialog source={forward} onClose={() => setForward(null)} />}
      {report &&
        (report.id ? (
          <ReportDialog type="message" item={{ kind: 'message', id: report.id, with: uid, label: t('Message from {name}', { name }), text: report.text }} onClose={() => setReport(null)} />
        ) : (
          <ReportDialog type="user" item={{ kind: 'profile', id: uid, label: `${name}${peer?.username ? ' @' + peer.username : ''}` }} onClose={() => setReport(null)} />
        ))}
    </div>
  );
}
