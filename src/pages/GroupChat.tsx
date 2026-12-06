import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Camera, Check, Copy, Link2, LogOut, RefreshCw, RotateCw, Settings, Trash2, UserPlus, X } from 'lucide-react';
import { useT } from '../i18n';
import { Modal } from '../components/Modal';
import { Composer, ForwardDialog, GroupPhoto, MessageActions, MessageBody, SysNotice, draftToSend, type Draft } from '../components/ChatParts';
import { ProfileAvatar, ProfileName } from './Friends';
import {
  addGroupMembers,
  fetchFriends,
  fetchMyProfile,
  groupLinkUrl,
  groupRead,
  groupSend,
  leaveGroup,
  makeGroupLink,
  newClientId,
  removeGroupLink,
  renameGroup,
  respondJoinGroup,
  setGroupPhoto,
  shareLink,
  type ChatMessage,
  type ForwardSource,
  type Friend,
  type GroupSummary,
  type SendExtra,
} from '../services/social';

interface Shown extends ChatMessage {
  state?: 'sending' | 'failed';
  extra?: SendExtra;
}

/** Makes a square JPEG of at most 256 px for a group photo. */
async function squarePhoto(file: File): Promise<string | null> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = url;
    });
    const side = Math.min(img.width, img.height);
    const c = document.createElement('canvas');
    c.width = c.height = Math.min(256, side);
    c.getContext('2d')!.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85);
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * v8 group conversation, v9 with pictures, files, voice messages, replies and forwards, and a settings
 * panel: rename, photo, invite link, requests to join, adding friends, members and leaving.
 * Polls every few seconds while open.
 */
export function GroupChat() {
  const { groupId = '' } = useParams();
  const t = useT();
  const navigate = useNavigate();
  const [me, setMe] = useState<string | null>(null);
  const [group, setGroup] = useState<GroupSummary | null>(null);
  const [msgs, setMsgs] = useState<Shown[]>([]);
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading');
  const [text, setText] = useState('');
  const [replyTo, setReplyTo] = useState<Shown | null>(null);
  const [forward, setForward] = useState<ForwardSource | null>(null);
  const [settings, setSettings] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const last = useRef<string | undefined>(undefined);

  useEffect(() => {
    void fetchMyProfile().then((p) => setMe(p.uid), () => undefined);
  }, []);
  const load = useCallback(async () => {
    try {
      const r = await groupRead(groupId, last.current);
      setGroup(r.group);
      if (r.messages.length) {
        last.current = r.messages[r.messages.length - 1].id;
        setMsgs((cur) => [...cur.filter((c) => !r.messages.some((m) => m.cid === c.cid)), ...(r.messages as Shown[])].sort((a, b) => Number(!!a.state) - Number(!!b.state) || a.at - b.at));
      }
      setStatus('ok');
    } catch {
      setStatus((s) => (s === 'loading' ? 'error' : s));
    }
  }, [groupId]);
  useEffect(() => {
    void load();
    const id = window.setInterval(() => document.visibilityState === 'visible' && void load(), 3000);
    return () => window.clearInterval(id);
  }, [load]);
  useLayoutEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [msgs.length]);

  const deliver = async (m: Shown) => {
    setMsgs((cur) => cur.map((x) => (x.cid === m.cid ? { ...x, state: 'sending' } : x)));
    try {
      const r = await groupSend(groupId, m.text, m.cid, m.extra);
      if (r.message) setMsgs((cur) => cur.map((x) => (x.cid === m.cid ? r.message! : x)));
    } catch {
      setMsgs((cur) => cur.map((x) => (x.cid === m.cid ? { ...x, state: 'failed' } : x)));
    }
  };
  const send = (d: Draft) => {
    const { extra, file, reply } = draftToSend(d, replyTo);
    const m: Shown = { id: `local-${newClientId()}`, cid: newClientId(), from: me ?? 'me', text: d.text, at: Date.now(), state: 'sending', extra, ...(file ? { file } : {}), ...(reply ? { replyTo: reply } : {}) };
    setMsgs((cur) => [...cur, m]);
    setText('');
    setReplyTo(null);
    void deliver(m);
  };
  const nameOf = (uid: string) => {
    if (uid === me) return t('You');
    const p = group?.members.find((m) => m.uid === uid);
    return p?.displayName || p?.username || t('Former member');
  };
  const jumpTo = (id: string) => document.querySelector(`[data-msg-id="${CSS.escape(id)}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  if (status === 'error')
    return (
      <div className="page page-narrow">
        <p className="muted">{t('This group is not available.')}</p>
        <Link to="/friends" className="btn btn-secondary">{t('Back to friends')}</Link>
      </div>
    );

  const requests = group?.requests?.length ?? 0;
  return (
    <div className="page chat-page" data-group-chat={groupId}>
      <header className="chat-header">
        <Link className="btn btn-ghost btn-sm" to="/friends" aria-label={t('Back to friends')}>
          <ArrowLeft size={18} />
        </Link>
        <GroupPhoto photo={group?.photo} name={group?.name ?? '…'} size={40} />
        <button type="button" className="chat-peer chat-peer-button" style={{ flex: 1, minWidth: 0 }} onClick={() => setSettings(true)}>
          <strong data-group-name>{group?.name ?? '…'}</strong>
          <span className="tiny muted" style={{ display: 'block' }}>
            {t('{n} members', { n: group?.members.length ?? 0 })}: {group?.members.map((m) => m.displayName || m.username).join(', ')}
          </span>
        </button>
        <button className="btn btn-ghost btn-sm" onClick={() => setSettings(true)} aria-label={t('Group settings')} data-group-settings>
          <Settings size={18} />
          {requests > 0 && <span className="badge-dot" aria-label={t('{n} requests to join', { n: requests })}>{requests}</span>}
        </button>
      </header>
      <div className="row-wrap group-members-row" style={{ gap: 8, margin: '6px 0' }}>
        {group?.members.map((m) => (
          <span key={m.uid} className="row" style={{ gap: 6 }}>
            <ProfileAvatar p={m} size={24} />
            <ProfileName p={m} link />
          </span>
        ))}
      </div>
      <div className="chat-list" ref={list} aria-live="polite">
        {status === 'loading' && <p className="small muted chat-empty">{t('Loading messages…')}</p>}
        {status === 'ok' && !msgs.length && <p className="small muted chat-empty">{t('No messages yet. Say hello to the group!')}</p>}
        {msgs.map((m) => {
          if (m.sys) return <SysNotice key={m.cid || m.id} m={m} nameOf={nameOf} me={me} />;
          const own = me ? m.from === me : m.id.startsWith('local-');
          return (
            <div key={m.cid || m.id} className="chat-item">
              <div className={`chat-msg ${own ? 'own' : 'theirs'} ${m.state ?? ''}`} data-msg-id={m.id.startsWith('local-') ? undefined : m.id} data-state={m.state ?? 'sent'}>
                {!own && <span className="tiny" style={{ fontWeight: 700, display: 'block' }}>{nameOf(m.from)}</span>}
                <MessageBody m={m} nameOf={nameOf} onQuote={jumpTo} />
                <span className="chat-meta tiny">
                  {m.state === 'sending' ? t('Sending…') : m.state === 'failed' ? t('Not sent') : new Date(m.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  {m.state === 'failed' && (
                    <button className="btn btn-ghost btn-xs" onClick={() => void deliver(m)}>
                      <RotateCw size={12} /> {t('Retry')}
                    </button>
                  )}
                  {!m.state && <MessageActions onReply={() => setReplyTo(m)} onForward={() => setForward({ from: 'group', id: groupId, msgId: m.id })} />}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <Composer
        inputId="group-input"
        value={text}
        onChange={setText}
        onSend={send}
        placeholder={t('Message the group')}
        reply={replyTo ? { name: nameOf(replyTo.from), text: replyTo.text || (replyTo.file?.kind === 'audio' ? t('Voice message') : replyTo.file?.name ?? '') } : null}
        onCancelReply={() => setReplyTo(null)}
      />
      {forward && <ForwardDialog source={forward} onClose={() => setForward(null)} />}
      {settings && group && (
        <GroupSettings
          group={group}
          me={me}
          onClose={() => setSettings(false)}
          onChanged={() => void load()}
          onLeft={() => navigate('/friends')}
        />
      )}
    </div>
  );
}

function GroupSettings({ group, me, onClose, onChanged, onLeft }: { group: GroupSummary; me: string | null; onClose: () => void; onChanged: () => void; onLeft: () => void }) {
  const t = useT();
  const owner = group.owner === me;
  const [name, setName] = useState(group.name);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const [friends, setFriends] = useState<Friend[] | null>(null);
  const [adding, setAdding] = useState<Set<string>>(new Set());
  const photoInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    void fetchFriends().then((f) => setFriends(f.friends), () => setFriends([]));
  }, []);
  const run = async (what: string, fn: () => Promise<unknown>) => {
    setBusy(what);
    setError('');
    try {
      await fn();
      onChanged();
    } catch (e) {
      setError((e as Error).message || t('Something went wrong. Try again.'));
    } finally {
      setBusy('');
    }
  };
  const addable = (friends ?? []).filter((f) => !group.members.some((m) => m.uid === f.uid));
  const link = group.link ? groupLinkUrl(group.link) : null;

  return (
    <Modal onClose={onClose} label={t('Group settings')}>
      <div className="stack group-settings" data-group-settings-panel>
        <div className="row" style={{ gap: 12 }}>
          <GroupPhoto photo={group.photo} name={group.name} size={64} />
          <div className="stack-sm" style={{ flex: 1 }}>
            <h2 style={{ margin: 0 }}>{group.name}</h2>
            <div className="row-wrap" style={{ gap: 6 }}>
              <input
                ref={photoInput}
                type="file"
                hidden
                accept="image/png,image/jpeg,image/webp"
                data-group-photo-input
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  if (f)
                    void run('photo', async () => {
                      const data = await squarePhoto(f);
                      if (!data) throw new Error(t('This picture could not be read.'));
                      await setGroupPhoto(group.id, data);
                    });
                }}
              />
              <button className="btn btn-secondary btn-sm" onClick={() => photoInput.current?.click()} disabled={!!busy} data-group-photo>
                <Camera size={15} /> {group.photo ? t('Change photo') : t('Add a photo')}
              </button>
              {group.photo && (
                <button className="btn btn-ghost btn-sm" onClick={() => void run('photo', () => setGroupPhoto(group.id, null))} disabled={!!busy}>
                  <Trash2 size={15} /> {t('Remove photo')}
                </button>
              )}
            </div>
          </div>
        </div>

        <form
          className="row"
          style={{ gap: 6 }}
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim() && name.trim() !== group.name) void run('rename', () => renameGroup(group.id, name.trim()));
          }}
        >
          <label className="sr-only" htmlFor="group-name">{t('Group name')}</label>
          <input id="group-name" className="input" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} data-group-rename-input />
          <button className="btn btn-secondary" disabled={!name.trim() || name.trim() === group.name || !!busy} data-group-rename>
            {t('Rename')}
          </button>
        </form>

        <section className="stack-sm">
          <h3 className="row" style={{ gap: 6 }}><Link2 size={16} /> {t('Invite link')}</h3>
          {link ? (
            <>
              <p className="tiny muted">{t('Anyone with this link can ask to join. The group owner accepts or declines each request.')}</p>
              <div className="row" style={{ gap: 6 }}>
                <input className="input" readOnly value={link} onFocus={(e) => e.currentTarget.select()} data-group-link />
                <button
                  className="btn btn-secondary"
                  onClick={() => void shareLink(link, group.name).then((r) => setCopied(r === 'failed' ? '' : 'link'))}
                  aria-label={t('Copy link')}
                >
                  {copied === 'link' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
              {owner && (
                <div className="row-wrap" style={{ gap: 6 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => void run('link', () => makeGroupLink(group.id))} disabled={!!busy}>
                    <RefreshCw size={14} /> {t('Make a new link')}
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => void run('link', () => removeGroupLink(group.id))} disabled={!!busy}>
                    <X size={14} /> {t('Turn off the link')}
                  </button>
                </div>
              )}
            </>
          ) : owner ? (
            <button className="btn btn-secondary" onClick={() => void run('link', () => makeGroupLink(group.id))} disabled={!!busy} data-group-make-link>
              <Link2 size={16} /> {t('Create an invite link')}
            </button>
          ) : (
            <p className="tiny muted">{t('The group owner has not made an invite link.')}</p>
          )}
        </section>

        {owner && !!group.requests?.length && (
          <section className="stack-sm" data-group-requests>
            <h3>{t('Requests to join')}</h3>
            {group.requests.map((p) => (
              <div key={p.uid} className="row" style={{ gap: 8 }}>
                <ProfileAvatar p={p} size={32} />
                <span style={{ flex: 1 }}><ProfileName p={p} link /></span>
                <button className="btn btn-primary btn-sm" onClick={() => void run(`r${p.uid}`, () => respondJoinGroup(group.id, p.uid, true))} disabled={!!busy} data-group-accept>
                  <Check size={14} /> {t('Accept')}
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => void run(`r${p.uid}`, () => respondJoinGroup(group.id, p.uid, false))} disabled={!!busy}>
                  {t('Decline')}
                </button>
              </div>
            ))}
          </section>
        )}

        <section className="stack-sm">
          <h3 className="row" style={{ gap: 6 }}><UserPlus size={16} /> {t('Add friends')}</h3>
          {friends === null ? (
            <p className="tiny muted">{t('Loading…')}</p>
          ) : !addable.length ? (
            <p className="tiny muted">{t('All your friends are already in this group.')}</p>
          ) : (
            <>
              <div className="forward-list">
                {addable.map((f) => (
                  <label key={f.uid} className="forward-item">
                    <input
                      type="checkbox"
                      checked={adding.has(f.uid)}
                      onChange={(e) =>
                        setAdding((a) => {
                          const n = new Set(a);
                          if (e.target.checked) n.add(f.uid);
                          else n.delete(f.uid);
                          return n;
                        })
                      }
                    />
                    <ProfileAvatar p={f} size={30} />
                    <span className="small">{f.displayName || f.username}</span>
                  </label>
                ))}
              </div>
              <button
                className="btn btn-secondary"
                disabled={!adding.size || !!busy}
                data-group-add
                onClick={() =>
                  void run('add', async () => {
                    await addGroupMembers(group.id, [...adding]);
                    setAdding(new Set());
                  })
                }
              >
                <UserPlus size={16} /> {t('Add {n} to the group', { n: adding.size })}
              </button>
            </>
          )}
        </section>

        <section className="stack-sm">
          <h3>{t('{n} members', { n: group.members.length })}</h3>
          {group.members.map((m) => (
            <div key={m.uid} className="row" style={{ gap: 8 }}>
              <ProfileAvatar p={m} size={30} />
              <ProfileName p={m} link />
              {m.uid === group.owner && <span className="badge">{t('Owner')}</span>}
            </div>
          ))}
        </section>

        {error && <p className="small" role="alert" style={{ color: 'var(--danger-strong)' }}>{error}</p>}
        <button
          className="btn btn-danger"
          data-group-leave
          onClick={() => {
            if (window.confirm(t('Leave this group? You will no longer see its messages.'))) void leaveGroup(group.id).then(onLeft);
          }}
        >
          <LogOut size={16} /> {t('Leave the group')}
        </button>
      </div>
    </Modal>
  );
}
