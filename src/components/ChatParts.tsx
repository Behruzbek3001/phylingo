import { useEffect, useRef, useState } from 'react';
import { CornerUpLeft, Download, FileText, Forward, Mic, Paperclip, Send, Square, Trash2, Users, X } from 'lucide-react';
import { useT } from '../i18n';
import { Modal } from './Modal';
import { Avatar } from './Avatar';
import {
  FILE_MAX,
  chatSend,
  fetchChatFile,
  fetchFriends,
  groupSend,
  listGroups,
  newClientId,
  type ChatFile,
  type ChatMessage,
  type ForwardSource,
  type GroupSummary,
  type PublicProfile,
  type SendExtra,
} from '../services/social';

/**
 * v9 pieces shared by the private chat and the group chat: a message bubble (with a reply quote,
 * a "Forwarded" label and an attachment), the attachment viewer, the message box (text, a file,
 * a voice recording, a reply), group notices and the forward dialog.
 */

// ───────── attachments ─────────

const fileCache = new Map<string, Promise<string>>();
/** Downloads a file once (with the student's sign-in) and returns a local URL for it. */
function fileUrl(id: string) {
  if (!fileCache.has(id)) {
    const p = fetchChatFile(id).then((f) => {
      const bytes = Uint8Array.from(atob(f.data), (c) => c.charCodeAt(0));
      return URL.createObjectURL(new Blob([bytes], { type: f.type }));
    });
    p.catch(() => fileCache.delete(id));
    fileCache.set(id, p);
  }
  return fileCache.get(id)!;
}
export const formatSize = (n: number) => (n < 1024 ? `${n} B` : `${Math.round(n / 1024)} KB`);
const formatDuration = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;

export function FileView({ file }: { file: ChatFile }) {
  const t = useT();
  const [url, setUrl] = useState<string | null>(file.local ?? null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (file.local || !file.id) return;
    let alive = true;
    fileUrl(file.id).then(
      (u) => alive && setUrl(u),
      () => alive && setFailed(true),
    );
    return () => {
      alive = false;
    };
  }, [file.id, file.local]);
  if (failed) return <p className="tiny muted chat-file-missing">{t('This file is no longer available.')}</p>;
  if (file.kind === 'image')
    return url ? (
      <a href={url} target="_blank" rel="noopener" className="chat-image" data-chat-file="image">
        <img src={url} alt={file.name} />
      </a>
    ) : (
      <span className="chat-image chat-image-loading" aria-label={t('Loading picture…')} />
    );
  if (file.kind === 'audio')
    return (
      <span className="chat-voice" data-chat-file="audio">
        <Mic size={15} aria-hidden />
        {url ? <audio controls preload="metadata" src={url} aria-label={t('Voice message')} /> : <span className="tiny muted">{t('Loading…')}</span>}
        {file.duration ? <span className="tiny muted">{formatDuration(file.duration)}</span> : null}
      </span>
    );
  return (
    <a className="chat-doc" href={url ?? undefined} download={file.name} data-chat-file="file" aria-disabled={!url}>
      <FileText size={20} aria-hidden />
      <span className="chat-doc-name">
        <strong>{file.name}</strong>
        <span className="tiny muted">{formatSize(file.size)}</span>
      </span>
      <Download size={16} aria-hidden />
    </a>
  );
}

// ───────── bubbles ─────────

export function ReplyQuote({ q, nameOf, onClick }: { q: NonNullable<ChatMessage['replyTo']>; nameOf: (uid: string) => string; onClick?: () => void }) {
  const t = useT();
  const what = q.text || (q.kind === 'audio' ? t('Voice message') : q.kind === 'image' ? t('Picture') : q.name || t('File'));
  return (
    <button type="button" className="chat-quote" onClick={onClick} data-reply-quote>
      <strong className="tiny">{nameOf(q.from)}</strong>
      <span className="tiny">{what}</span>
    </button>
  );
}

export function MessageBody({ m, nameOf, onQuote }: { m: ChatMessage; nameOf: (uid: string) => string; onQuote?: (id: string) => void }) {
  const t = useT();
  return (
    <>
      {m.fwd && (
        <span className="tiny chat-fwd" data-forwarded>
          <Forward size={12} aria-hidden /> {t('Forwarded from {name}', { name: nameOf(m.fwd.from) })}
        </span>
      )}
      {m.replyTo && <ReplyQuote q={m.replyTo} nameOf={nameOf} onClick={() => onQuote?.(m.replyTo!.id)} />}
      {m.file && <FileView file={m.file} />}
      {m.text && <p className="chat-text">{m.text}</p>}
    </>
  );
}

/** The actions on a message: reply and forward. */
export function MessageActions({ onReply, onForward }: { onReply: () => void; onForward: () => void }) {
  const t = useT();
  return (
    <span className="chat-actions">
      <button type="button" className="btn btn-ghost btn-xs" onClick={onReply} aria-label={t('Reply')} title={t('Reply')} data-msg-reply>
        <CornerUpLeft size={13} />
      </button>
      <button type="button" className="btn btn-ghost btn-xs" onClick={onForward} aria-label={t('Forward')} title={t('Forward')} data-msg-forward>
        <Forward size={13} />
      </button>
    </span>
  );
}

/** A group notice: "Alice renamed the group to …". */
export function SysNotice({ m, nameOf, me }: { m: ChatMessage; nameOf: (uid: string) => string; me?: string | null }) {
  const t = useT();
  const by = nameOf(m.from);
  const s = m.sys!;
  const text =
    s.type === 'rename'
      ? t('{name} renamed the group to “{title}”', { name: by, title: s.name ?? '' })
      : s.type === 'photo'
        ? t('{name} changed the group photo', { name: by })
        : s.type === 'photo-removed'
          ? t('{name} removed the group photo', { name: by })
          : s.type === 'add'
            ? me && s.who?.length === 1 && s.who[0] === me
              ? t('{name} added you', { name: by })
              : t('{name} added {who}', { name: by, who: (s.who ?? []).map(nameOf).join(', ') })
            : t('{name} left the group', { name: by });
  return (
    <p className="chat-sys tiny muted" data-sys={s.type}>
      {text}
    </p>
  );
}

// ───────── composer ─────────

const EXT_TYPES: Record<string, string> = { pdf: 'application/pdf', txt: 'text/plain', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' };
const readDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
/** Shrinks a photo until it fits under the size limit (JPEG, at most 1600 px on its long side). */
async function shrinkImage(file: File): Promise<string | null> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = url;
    });
    for (const [side, q] of [[1600, 0.82], [1280, 0.75], [1024, 0.7], [800, 0.65], [640, 0.6]] as const) {
      const k = Math.min(1, side / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      const data = c.toDataURL('image/jpeg', q);
      if ((data.length - data.indexOf(',') - 1) * 0.75 <= FILE_MAX) return data;
    }
    return null;
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}
const sizeOf = (dataUrl: string) => Math.floor((dataUrl.length - dataUrl.indexOf(',') - 1) * 0.75);

export interface Draft {
  text: string;
  file?: { data: string; name: string; duration?: number; kind: ChatFile['kind']; type: string; size: number };
}

/** The message box: text, a file (📎), a voice message (🎤), and the message being replied to. */
export function Composer({
  value,
  onChange,
  onSend,
  disabled,
  placeholder,
  reply,
  onCancelReply,
  inputId,
}: {
  value: string;
  onChange: (v: string) => void;
  onSend: (d: Draft) => void;
  disabled?: boolean;
  placeholder: string;
  reply?: { name: string; text: string } | null;
  onCancelReply?: () => void;
  inputId: string;
}) {
  const t = useT();
  const [file, setFile] = useState<Draft['file']>();
  const [error, setError] = useState('');
  const [rec, setRec] = useState<{ start: number; secs: number } | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const cancelled = useRef(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const textInput = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (reply) textInput.current?.focus();
  }, [reply]);
  useEffect(() => {
    if (!rec) return;
    const id = window.setInterval(() => {
      const secs = (Date.now() - rec.start) / 1000;
      setRec((r) => (r ? { ...r, secs } : r));
      if (secs >= 90) recorder.current?.stop();
    }, 250);
    return () => window.clearInterval(id);
  }, [rec?.start]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = async (f: File) => {
    setError('');
    const type = f.type || EXT_TYPES[f.name.split('.').pop()?.toLowerCase() ?? ''] || '';
    const kind: ChatFile['kind'] = type.startsWith('image/') ? 'image' : type.startsWith('audio/') ? 'audio' : 'file';
    let data: string | null;
    if (kind === 'image' && f.size > FILE_MAX && type !== 'image/gif') data = await shrinkImage(f);
    else data = f.size <= FILE_MAX ? await readDataUrl(f) : null;
    if (!data) return setError(t('Files can be at most {size}. Choose a smaller file.', { size: formatSize(FILE_MAX) }));
    if (!type) return setError(t('This kind of file cannot be sent. Send a picture, a voice message, a PDF, a text or an Office document.'));
    if (!data.startsWith(`data:${type}`)) data = data.replace(/^data:[^;,]*/, `data:${type}`);
    setFile({ data, name: f.name, kind, type: data.slice(5, data.indexOf(';')), size: sizeOf(data) });
  };

  const startRecording = async () => {
    setError('');
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return setError(t('Voice messages are not supported in this browser.'));
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4'].find((m) => MediaRecorder.isTypeSupported(m));
      const r = new MediaRecorder(stream, { ...(mimeType ? { mimeType } : {}), audioBitsPerSecond: 24_000 });
      chunks.current = [];
      cancelled.current = false;
      const start = Date.now();
      r.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      r.onstop = async () => {
        stream.getTracks().forEach((tr) => tr.stop());
        setRec(null);
        recorder.current = null;
        if (cancelled.current || !chunks.current.length) return;
        const blob = new Blob(chunks.current, { type: (r.mimeType || 'audio/webm').split(';')[0] });
        if (blob.size > FILE_MAX) return setError(t('That recording is too long to send. Keep voice messages under a minute.'));
        const data = await readDataUrl(blob);
        const ext = blob.type.includes('mp4') ? 'm4a' : blob.type.includes('ogg') ? 'ogg' : 'webm';
        setFile({ data, name: `voice.${ext}`, kind: 'audio', type: blob.type, size: blob.size, duration: Math.round((Date.now() - start) / 1000) });
      };
      recorder.current = r;
      r.start();
      setRec({ start, secs: 0 });
    } catch {
      setError(t('PhyLingo could not use the microphone. Allow microphone access in your browser and try again.'));
    }
  };

  const send = () => {
    if (disabled || rec) return;
    if (!value.trim() && !file) return;
    onSend({ text: value.trim(), file });
    setFile(undefined);
    setError('');
  };

  return (
    <div className="chat-composer">
      {reply && (
        <div className="chat-replying" data-replying>
          <CornerUpLeft size={14} aria-hidden />
          <span className="chat-replying-text tiny">
            <strong>{t('Replying to {name}', { name: reply.name })}</strong> {reply.text}
          </span>
          <button type="button" className="btn btn-ghost btn-xs" onClick={onCancelReply} aria-label={t('Cancel reply')}>
            <X size={14} />
          </button>
        </div>
      )}
      {file && (
        <div className="chat-attached" data-attached={file.kind}>
          {file.kind === 'image' ? <img src={file.data} alt="" /> : file.kind === 'audio' ? <Mic size={18} aria-hidden /> : <FileText size={18} aria-hidden />}
          <span className="tiny">
            <strong>{file.kind === 'audio' ? t('Voice message') : file.name}</strong> · {file.duration ? `${formatDuration(file.duration)} · ` : ''}
            {formatSize(file.size)}
          </span>
          {file.kind === 'audio' && <audio controls src={file.data} />}
          <button type="button" className="btn btn-ghost btn-xs" onClick={() => setFile(undefined)} aria-label={t('Remove attachment')}>
            <Trash2 size={14} />
          </button>
        </div>
      )}
      {error && (
        <p className="tiny chat-compose-error" role="alert">
          {error}
        </p>
      )}
      <form
        className="chat-compose"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <input
          ref={fileInput}
          type="file"
          hidden
          accept="image/png,image/jpeg,image/webp,image/gif,audio/*,.pdf,.txt,.docx,.xlsx,.pptx"
          data-chat-file-input
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = '';
            if (f) void pick(f);
          }}
        />
        <button type="button" className="btn btn-ghost" onClick={() => fileInput.current?.click()} disabled={disabled || !!rec} aria-label={t('Attach a file')} title={t('Attach a file')} data-chat-attach>
          <Paperclip size={18} />
        </button>
        {rec ? (
          <div className="chat-recording" role="status" data-recording>
            <span className="rec-dot" aria-hidden />
            <span>{t('Recording… {time}', { time: formatDuration(rec.secs) })}</span>
            <button
              type="button"
              className="btn btn-ghost btn-xs"
              onClick={() => {
                cancelled.current = true;
                recorder.current?.stop();
              }}
            >
              {t('Cancel')}
            </button>
          </div>
        ) : (
          <>
            <label className="sr-only" htmlFor={inputId}>
              {t('Message')}
            </label>
            <textarea
              ref={textInput}
              id={inputId}
              className="input"
              rows={1}
              maxLength={1000}
              value={value}
              disabled={disabled}
              placeholder={file ? t('Add a caption (optional)') : placeholder}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send();
                }
                if (e.key === 'Escape' && reply) onCancelReply?.();
              }}
            />
          </>
        )}
        {rec ? (
          <button type="button" className="btn btn-danger" onClick={() => recorder.current?.stop()} aria-label={t('Stop recording')} data-chat-stop>
            <Square size={16} />
          </button>
        ) : !value.trim() && !file ? (
          <button type="button" className="btn btn-secondary" onClick={() => void startRecording()} disabled={disabled} aria-label={t('Record a voice message')} title={t('Record a voice message')} data-chat-mic>
            <Mic size={18} />
          </button>
        ) : (
          <button className="btn btn-primary" type="submit" disabled={disabled} aria-label={t('Send')} data-chat-send>
            <Send size={18} />
          </button>
        )}
      </form>
    </div>
  );
}

/** What a draft becomes when sent: the text and the extra fields, plus the file for the optimistic bubble. */
export function draftToSend(d: Draft, replyTo?: ChatMessage | null): { extra: SendExtra; file?: ChatFile; reply?: ChatMessage['replyTo'] } {
  const extra: SendExtra = {};
  let file: ChatFile | undefined;
  if (d.file) {
    extra.file = { data: d.file.data, name: d.file.name, ...(d.file.duration ? { duration: d.file.duration } : {}) };
    file = { id: '', name: d.file.name, type: d.file.type, kind: d.file.kind, size: d.file.size, duration: d.file.duration, local: d.file.data };
  }
  let reply: ChatMessage['replyTo'];
  if (replyTo) {
    extra.replyTo = replyTo.id;
    reply = { id: replyTo.id, from: replyTo.from, text: replyTo.text.slice(0, 140), ...(replyTo.file ? { kind: replyTo.file.kind, name: replyTo.file.name } : {}) };
  }
  return { extra, file, reply };
}

// ───────── forwarding ─────────

type Target = { kind: 'chat'; uid: string; name: string; p: PublicProfile } | { kind: 'group'; id: string; name: string; photo?: string | null; size: number };

/** Choose friends or groups to forward a message to; each gets its own copy. */
export function ForwardDialog({ source, onClose }: { source: ForwardSource; onClose: () => void }) {
  const t = useT();
  const [targets, setTargets] = useState<Target[] | null>(null);
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [filter, setFilter] = useState('');
  useEffect(() => {
    void Promise.all([fetchFriends().catch(() => null), listGroups().catch(() => [] as GroupSummary[])]).then(([f, g]) => {
      const friends: Target[] = (f?.friends ?? []).map((p) => ({ kind: 'chat', uid: p.uid, name: p.displayName || p.username || '?', p }));
      const groups: Target[] = g.map((x) => ({ kind: 'group', id: x.id, name: x.name, photo: x.photo, size: x.members.length }));
      setTargets([...groups, ...friends]);
    });
  }, []);
  const key = (x: Target) => (x.kind === 'chat' ? `c:${x.uid}` : `g:${x.id}`);
  const shown = (targets ?? []).filter((x) => !filter || x.name.toLowerCase().includes(filter.toLowerCase()));
  const send = async () => {
    setState('sending');
    try {
      for (const x of targets ?? []) {
        if (!chosen.has(key(x))) continue;
        if (x.kind === 'chat') await chatSend(x.uid, '', newClientId(), { forward: source });
        else await groupSend(x.id, '', newClientId(), { forward: source });
      }
      setState('done');
      window.setTimeout(onClose, 900);
    } catch {
      setState('error');
    }
  };
  return (
    <Modal onClose={onClose} label={t('Forward message')}>
      <div className="stack" data-forward-dialog>
        <h2>{t('Forward message')}</h2>
        <input className="input" placeholder={t('Search friends and groups')} value={filter} onChange={(e) => setFilter(e.target.value)} />
        {!targets && <p className="small muted">{t('Loading…')}</p>}
        {targets && !targets.length && <p className="small muted">{t('Add friends to forward messages to them.')}</p>}
        <div className="forward-list">
          {shown.map((x) => (
            <label key={key(x)} className="forward-item">
              <input
                type="checkbox"
                checked={chosen.has(key(x))}
                onChange={(e) =>
                  setChosen((c) => {
                    const n = new Set(c);
                    if (e.target.checked) n.add(key(x));
                    else n.delete(key(x));
                    return n;
                  })
                }
              />
              {x.kind === 'chat' ? <Avatar size={32} avatarId={x.p.avatar?.id} avatarUrl={x.p.avatar?.url} glyph={x.name.slice(0, 1).toUpperCase()} /> : <GroupPhoto photo={x.photo} name={x.name} size={32} />}
              <span>
                <strong className="small">{x.name}</strong>
                {x.kind === 'group' && <span className="tiny muted" style={{ display: 'block' }}>{t('{n} members', { n: x.size })}</span>}
              </span>
            </label>
          ))}
        </div>
        {state === 'error' && <p className="small" role="alert" style={{ color: 'var(--danger-strong)' }}>{t('The message could not be forwarded. Try again.')}</p>}
        <button className="btn btn-primary" disabled={!chosen.size || state === 'sending' || state === 'done'} onClick={() => void send()} data-forward-send>
          <Forward size={16} /> {state === 'done' ? t('Forwarded') : state === 'sending' ? t('Sending…') : t('Forward to {n}', { n: chosen.size })}
        </button>
      </div>
    </Modal>
  );
}

/** A group's photo, or its initial on a coloured circle. */
export function GroupPhoto({ photo, name, size = 40 }: { photo?: string | null; name: string; size?: number }) {
  if (photo) return <img className="group-photo" src={photo} alt="" width={size} height={size} style={{ width: size, height: size }} />;
  return (
    <span className="group-photo group-photo-empty" style={{ width: size, height: size, fontSize: size * 0.42 }} aria-hidden>
      {name.slice(0, 1).toUpperCase() || <Users size={size * 0.5} />}
    </span>
  );
}
