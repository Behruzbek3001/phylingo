import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Check, CircleAlert, Loader2, Palette, Trash2, Upload, WifiOff } from 'lucide-react';
import { AvatarMaker } from '../components/AvatarMaker';
import { useT } from '../i18n';
import { actions, useProgress } from '../state/store';
import { AVATARS, AVATAR_THEMES, AvatarArt, DEFAULT_AVATAR_ID, NEW_AVATARS, getAvatar } from '../data/avatars';
import { Avatar } from '../components/Avatar';
import { Modal } from '../components/Modal';
import { Piko } from '../components/Piko';
import { checkUsername, fetchMyProfile, removeAvatar, saveProfile, socialAvailable, uploadAvatar, type UsernameStatus } from '../services/social';

type Check = { state: 'idle' } | { state: 'checking' } | { state: UsernameStatus; reason?: string } | { state: 'offline' };

const REASONS: Record<string, string> = {
  'too-short': 'At least 3 characters.',
  'too-long': 'At most 20 characters.',
  'start-letter': 'Start with a letter.',
  characters: 'Use letters, numbers, _ and . only.',
  dots: 'No two dots in a row, and no dot at the end.',
  reserved: 'That name is reserved.',
};

/**
 * "Meet your fellow physicists": right after the first sign-in the student picks a public @username
 * (for friends to find them) and an avatar, and sees how both will look to friends. Students whose
 * online profile is already complete never see this screen.
 */
export function Meet() {
  const t = useT();
  const s = useProgress();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = params.get('next') || '/';
  const [online, setOnline] = useState<'checking' | 'ready' | 'signed-out' | 'unavailable'>('checking');
  const [username, setUsername] = useState('');
  const [display, setDisplay] = useState(s.profile.displayName || s.profile.fullName || '');
  const [avatarId, setAvatarId] = useState<string>(s.profile.avatarId && s.profile.avatarId !== 'upload' ? s.profile.avatarId : DEFAULT_AVATAR_ID);
  const [upload, setUpload] = useState<string | null>(null);
  const [serverUpload, setServerUpload] = useState<string | null>(s.profile.avatarUrl ?? null);
  const [check, setCheck] = useState<Check>({ state: 'idle' });
  const [picker, setPicker] = useState(false);
  const [maker, setMaker] = useState(false);
  const [crop, setCrop] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    void socialAvailable().then(async (r) => {
      setOnline(r);
      if (r !== 'ready') return;
      try {
        const p = await fetchMyProfile();
        if (p.username) setUsername(p.username);
        if (p.displayName) setDisplay(p.displayName);
        if (p.avatar?.id && p.avatar.id !== 'upload') setAvatarId(p.avatar.id);
        if (p.avatar?.url) setServerUpload(p.avatar.url);
      } catch {
        /* keep the local values */
      }
    });
  }, []);

  // Availability while typing (debounced). Each answer is ignored if the text changed meanwhile.
  const latest = useRef('');
  useEffect(() => {
    latest.current = username;
    if (online !== 'ready' || !username) return setCheck({ state: 'idle' });
    setCheck({ state: 'checking' });
    const id = setTimeout(() => {
      checkUsername(username)
        .then((r) => latest.current === username && setCheck({ state: r.status, reason: r.reason }))
        .catch(() => latest.current === username && setCheck({ state: 'offline' }));
    }, 350);
    return () => clearTimeout(id);
  }, [username, online]);

  const picture = upload ?? (avatarId === 'upload' ? serverUpload : null);
  const canSave = online !== 'ready' || check.state === 'available' || check.state === 'yours';

  const save = async () => {
    setSaving(true);
    setError('');
    try {
      let avatarUrl: string | undefined;
      if (online === 'ready') {
        if (upload) avatarUrl = (await uploadAvatar(upload)).avatar.url;
        await saveProfile({ username, displayName: display.trim() || username, ...(upload || avatarId === 'upload' ? {} : { avatarId }), timezone: s.settings.timezone });
        if (!upload && avatarId !== 'upload' && serverUpload) await removeAvatar().catch(() => undefined);
      }
      actions.updateProfile({
        displayName: display.trim() || username || s.profile.username,
        fullName: display.trim() || s.profile.fullName,
        ...(username ? { username } : {}),
        avatarId: upload || avatarId === 'upload' ? 'upload' : avatarId,
        // v8: without an online account the cropped picture is kept on this device only.
        avatarUrl: upload ? (avatarUrl ?? upload) : avatarId === 'upload' ? (serverUpload ?? undefined) : undefined,
      });
      let pending: string | null = null;
      try {
        pending = sessionStorage.getItem('phylingo:pending-invite');
      } catch {
        /* ignore */
      }
      navigate(pending ? `/invite/${pending}` : next, { replace: true });
    } catch (e) {
      // The typed text stays: nothing is cleared when saving fails.
      const code = (e as { code?: string }).code;
      setError(code === 'username-taken' ? t('Someone took that username a moment ago. Try another.') : !(e as { status?: number }).status ? t('Could not reach PhyLingo. Check your connection and try again.') : (e as Error).message);
      if (code === 'username-taken') setCheck({ state: 'taken' });
    } finally {
      setSaving(false);
    }
  };

  const quick = ['pk-teal', 'pk-coral', 'pk-indigo', 'ex-astronaut', 'ex-scientist', 'ex-polar', 'fx-orbital-navigator-piko', 'fx-magnetar-fox'];
  // A classic avatar the student already has stays visible among the quick choices.
  if (!quick.includes(avatarId) && getAvatar(avatarId)) quick[quick.length - 1] = avatarId;

  return (
    <div className="page meet" style={{ maxWidth: 640 }}>
      <div className="meet-hero">
        <Piko mood="excited" size={72} />
        <div>
          <h1>{t('Meet your fellow physicists')}</h1>
          <p className="muted">{t('Choose how friends will find you and see you. You can change this later in Settings.')}</p>
        </div>
      </div>

      <div className="card stack">
        {online === 'ready' ? (
          <div className="stack-sm">
            <label htmlFor="meet-username" className="field-label">{t('Username')}</label>
            <div className="username-field">
              <span aria-hidden="true">@</span>
              <input
                id="meet-username"
                className="input"
                value={username}
                onChange={(e) => setUsername(e.target.value.trim())}
                maxLength={20}
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                aria-describedby="meet-username-status"
                aria-invalid={check.state === 'taken' || check.state === 'invalid'}
              />
            </div>
            <span id="meet-username-status" className={`small username-status ${check.state}`} role="status" aria-live="polite">
              {check.state === 'checking' && (
                <>
                  <Loader2 size={14} className="spin" /> {t('Checking…')}
                </>
              )}
              {(check.state === 'available' || check.state === 'yours') && (
                <>
                  <Check size={14} /> {check.state === 'yours' ? t('This is your username.') : t('Available')}
                </>
              )}
              {check.state === 'taken' && (
                <>
                  <CircleAlert size={14} /> {t('Taken — try another.')}
                </>
              )}
              {check.state === 'invalid' && (
                <>
                  <CircleAlert size={14} /> {t(REASONS[check.reason ?? ''] ?? 'That username cannot be used.')}
                </>
              )}
              {check.state === 'offline' && (
                <>
                  <WifiOff size={14} /> {t('Could not check right now. Check your connection.')}
                </>
              )}
              {check.state === 'idle' && t('3–20 letters, numbers, _ or . — friends use it to find you.')}
            </span>
          </div>
        ) : (
          online !== 'checking' && <p className="small muted">{online === 'signed-out' ? t('Sign in to choose a username that friends can find. Your avatar and name are saved on this device now.') : t('Usernames need PhyLingo’s online service, which is not connected here. Your avatar and name are saved on this device.')}</p>
        )}

        <div className="stack-sm">
          <label htmlFor="meet-display" className="field-label">{t('Display name')}</label>
          <input id="meet-display" className="input" value={display} maxLength={40} onChange={(e) => setDisplay(e.target.value)} autoComplete="name" />
          <span className="small muted">{t('Shown to friends and printed on your certificates.')}</span>
        </div>

        <div className="stack-sm">
          <span className="field-label">{t('Avatar')}</span>
          <div className="avatar-quick" role="radiogroup" aria-label={t('Avatar')}>
            {quick.map((id) => {
              const def = getAvatar(id)!;
              const on = !picture && avatarId === id;
              return (
                <button key={id} type="button" role="radio" aria-checked={on} aria-label={t(def.label)} className={`avatar-choice ${on ? 'on' : ''}`} onClick={() => (setAvatarId(id), setUpload(null))}>
                  <AvatarArt def={def} size={52} />
                </button>
              );
            })}
          </div>
          <div className="row-wrap">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setMaker(true)} data-make-avatar>
              <Palette size={16} /> {t('Make your own')}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setPicker(true)}>
              {t('See all {n}', { n: NEW_AVATARS.length })}
            </button>
            {(
              <label className="btn btn-secondary btn-sm" data-upload-avatar>
                <Upload size={16} /> {picture ? t('Replace picture') : t('Upload a picture from your computer')}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    e.target.value = '';
                    if (!f) return;
                    if (!/^image\/(png|jpeg|webp)$/.test(f.type)) return setError(t('Use a PNG, JPEG or WebP picture.'));
                    if (f.size > 8_000_000) return setError(t('That picture is larger than 8 MB.'));
                    setError('');
                    const r = new FileReader();
                    r.onload = () => setCrop(String(r.result));
                    r.readAsDataURL(f);
                  }}
                />
              </label>
            )}
            {picture && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => (setUpload(null), setServerUpload(null), setAvatarId(DEFAULT_AVATAR_ID))}>
                <Trash2 size={16} /> {t('Remove picture')}
              </button>
            )}
          </div>
        </div>

        <div className="meet-preview" aria-label={t('How friends will see you')}>
          <div className="eyebrow">{t('How friends will see you')}</div>
          <div className="friend-row meet-preview-row">
            <Avatar size={96} avatarId={picture ? undefined : avatarId} avatarUrl={picture} />
            <span className="friend-name">
              <strong>{display.trim() || username || s.profile.username}</strong>
              {username && <span className="small muted"> @{username}</span>}
              {!picture && getAvatar(avatarId) && (
                <span className="small muted" data-avatar-name>
                  {t(getAvatar(avatarId)!.label)}
                  {getAvatar(avatarId)!.colour ? ` · ${t('Colour: {name}', { name: t(getAvatar(avatarId)!.colour!) })}` : ''}
                </span>
              )}
            </span>
            <Avatar size={32} avatarId={picture ? undefined : avatarId} avatarUrl={picture} />
          </div>
        </div>

        {error && (
          <p className="small" role="alert" style={{ color: 'var(--danger)' }}>
            {error}
          </p>
        )}
        <button className="btn btn-primary btn-lg" disabled={saving || !canSave || (online === 'ready' && !username)} onClick={() => void save()}>
          {saving ? t('Saving…') : t('Save and continue')}
        </button>
      </div>

      {maker && <AvatarMaker current={picture ? null : avatarId} onClose={() => setMaker(false)} onUse={(id) => (setAvatarId(id), setUpload(null), setMaker(false))} />}
      {picker && (
        <AvatarPicker
          onMake={() => (setPicker(false), setMaker(true))}
          current={picture ? null : avatarId}
          onClose={() => setPicker(false)}
          onChoose={(id) => (setAvatarId(id), setUpload(null), setPicker(false))}
        />
      )}
      {crop && <CropDialog src={crop} onCancel={() => setCrop(null)} onDone={(url) => (setUpload(url), setCrop(null))} />}
    </div>
  );
}

/** Square crop with zoom and drag; the result is a 256 px WebP (JPEG where WebP is not supported). */
function CropDialog({ src, onCancel, onDone }: { src: string; onCancel: () => void; onDone: (dataUrl: string) => void }) {
  const t = useT();
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  useEffect(() => {
    const i = new Image();
    i.onload = () => setImg(i);
    i.src = src;
  }, [src]);
  const VIEW = 240;
  const geom = () => {
    if (!img) return null;
    const side = Math.min(img.width, img.height) / zoom;
    const x = Math.min(Math.max(pos.x * img.width - side / 2, 0), img.width - side);
    const y = Math.min(Math.max(pos.y * img.height - side / 2, 0), img.height - side);
    return { side, x, y };
  };
  const g = geom();
  const done = () => {
    if (!img || !g) return;
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    c.getContext('2d')!.drawImage(img, g.x, g.y, g.side, g.side, 0, 0, 256, 256);
    let url = c.toDataURL('image/webp', 0.85);
    if (!url.startsWith('data:image/webp')) url = c.toDataURL('image/jpeg', 0.85);
    onDone(url);
  };
  return (
    <Modal onClose={onCancel} label={t('Crop your picture')}>
      <div className="stack" style={{ alignItems: 'center' }}>
        <h2>{t('Crop your picture')}</h2>
        <div
          className="crop-view"
          style={{ width: VIEW, height: VIEW }}
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
            drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
          }}
          onPointerMove={(e) => {
            if (!drag.current || !img || !g) return;
            const scale = g.side / VIEW;
            setPos({ x: drag.current.px - ((e.clientX - drag.current.x) * scale) / img.width, y: drag.current.py - ((e.clientY - drag.current.y) * scale) / img.height });
          }}
          onPointerUp={() => (drag.current = null)}
        >
          {img && g && (
            <canvas
              width={VIEW}
              height={VIEW}
              ref={(c) => {
                if (!c) return;
                const ctx = c.getContext('2d')!;
                ctx.clearRect(0, 0, VIEW, VIEW);
                ctx.drawImage(img, g.x, g.y, g.side, g.side, 0, 0, VIEW, VIEW);
              }}
              aria-label={t('Drag to move the picture')}
            />
          )}
        </div>
        <label className="stack-sm" style={{ width: '100%' }}>
          <span className="small">{t('Zoom')}</span>
          <input type="range" min={1} max={4} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />
        </label>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-ghost" onClick={onCancel}>{t('Cancel')}</button>
          <button className="btn btn-primary" onClick={done} disabled={!img}>{t('Use this picture')}</button>
        </div>
      </div>
    </Modal>
  );
}

/**
 * All avatars by family, with a large preview of the one in focus (name and a line about it) and
 * an explicit "Use this avatar". Classic avatars from earlier versions sit in a closed section.
 */
function AvatarPicker({ current, onClose, onChoose, onMake }: { current: string | null; onClose: () => void; onChoose: (id: string) => void; onMake: () => void }) {
  const t = useT();
  const [focus, setFocus] = useState<string>(current && getAvatar(current) ? current : DEFAULT_AVATAR_ID);
  const def = getAvatar(focus)!;
  const grid = (theme: string) => (
    <div className="avatar-grid" role="radiogroup" aria-label={t(AVATAR_THEMES.find((x) => x.id === theme)!.label)}>
      {AVATARS.filter((a) => a.theme === theme).map((a) => (
        <button key={a.id} type="button" role="radio" aria-checked={focus === a.id} aria-label={t(a.label)} title={t(a.label)} className={`avatar-choice ${focus === a.id ? 'on' : ''}`} onClick={() => setFocus(a.id)} onDoubleClick={() => onChoose(a.id)}>
          <AvatarArt def={a} size={56} />
        </button>
      ))}
    </div>
  );
  return (
    <Modal onClose={onClose} label={t('Choose an avatar')}>
      <div className="stack">
        <div className="row" style={{ justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
          <h2 style={{ margin: 0 }}>{t('Choose an avatar')}</h2>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onMake} data-picker-make>
            <Palette size={16} /> {t('Make your own')}
          </button>
        </div>
        <div className="avatar-preview" aria-live="polite">
          <AvatarArt def={def} size={144} />
          <div className="stack-sm">
            <strong className="avatar-preview-name">{t(def.label)}</strong>
            {def.blurb && <span className="small muted">{t(def.blurb)}</span>}
            {def.colour && (
              <span className="small" data-avatar-colour>
                {t('Colour: {name}', { name: t(def.colour) })}
              </span>
            )}
            <div className="row-wrap avatar-preview-sizes" aria-hidden="true">
              <AvatarArt def={def} size={48} />
              <AvatarArt def={def} size={32} />
            </div>
            <button type="button" className="btn btn-primary" onClick={() => onChoose(def.id)}>
              {t('Use this avatar')}
            </button>
          </div>
        </div>
        {AVATAR_THEMES.filter((th) => th.id !== 'classic').map((th) => (
          <div key={th.id} className="stack-sm">
            <div className="eyebrow">{t(th.label)}</div>
            {grid(th.id)}
          </div>
        ))}
        <details className="stack-sm" open={getAvatar(current ?? '')?.theme === 'classic'}>
          <summary className="eyebrow">{t('Classic avatars')}</summary>
          {grid('classic')}
        </details>
      </div>
    </Modal>
  );
}
