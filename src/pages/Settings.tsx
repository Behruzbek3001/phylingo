import { providerName } from '../services/auth';
import { DailyTargetsSettings } from '../components/DailyTargets';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Upload, Trash2, Sun, Moon, Monitor, UserCircle, ShieldCheck, Compass } from 'lucide-react';
import { DIFFICULTIES, INTEREST_COURSES, LEARNING_GOALS } from './Onboarding';
import { actions, session, useProgress } from '../state/store';
import { listRecoveryCopies } from '../state/storage';
import { ProgressSyncNote } from '../components/ProgressSyncNote';
import { MyAvatar } from '../components/Avatar';
import { Modal } from '../components/Modal';
import type { ThemePref } from '../types';
import { LANGUAGES, useT } from '../i18n';
import { sounds } from '../utils/sound';
import { PikoVoiceSettings, LearningTimeSettings, FriendsPrivacySettings } from './SettingsSections';

export const AVATAR_GLYPHS = ['λ', 'Ω', 'π', 'Δ', 'μ', 'Σ', 'φ', 'θ', 'ψ', 'ε', 'ρ', 'ω'];
export const AVATAR_COLORS = ['#0f766e', '#2563eb', '#7c3aed', '#db2777', '#dc2626', '#ea580c', '#ca8a04', '#15803d', '#0891b2', '#475569'];
export const GOALS = [
  { xp: 20, label: 'Casual', note: 'about 1 lesson a day' },
  { xp: 40, label: 'Regular', note: 'about 2 lessons a day' },
  { xp: 60, label: 'Serious', note: 'about 3 lessons a day' },
  { xp: 80, label: 'Dedicated', note: 'about 4 lessons a day' },
  { xp: 100, label: 'Intense', note: '5 or more lessons a day' },
];

function Toggle({ label, desc, checked, onChange }: { label: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="setting-row">
      <div>
        <div style={{ fontWeight: 700 }}>{label}</div>
        <div className="small muted">{desc}</div>
      </div>
      <button className="switch" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} />
    </div>
  );
}

function RangeRow({ label, value, min, max, step, format, onChange, onRelease }: { label: string; value: number; min: number; max: number; step: number; format: (v: number) => string; onChange: (v: number) => void; onRelease?: () => void }) {
  return (
    <label className="setting-row range-row">
      <span style={{ fontWeight: 650 }}>{label}</span>
      <span className="row" style={{ gap: 10, flex: '1 1 200px', maxWidth: 320 }}>
        <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} onPointerUp={onRelease} onKeyUp={onRelease} style={{ flex: 1 }} aria-label={label} />
        <span className="small mono" style={{ minWidth: 44, textAlign: 'right' }}>
          {format(value)}
        </span>
      </span>
    </label>
  );
}

function download(name: string, text: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

export function Settings() {
  const s = useProgress();
  const t = useT();
  const [name, setName] = useState(s.profile.username);
  const [fullName, setFullName] = useState(s.profile.fullName ?? '');
  const [confirmReset, setConfirmReset] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const copies = listRecoveryCopies();

  const saveName = () => {
    const n = name.trim().slice(0, 24);
    if (n) actions.updateProfile({ username: n });
    else setName(s.profile.username);
  };
  const toggleIn = (list: string[] | undefined, id: string) => (list ?? []).includes(id) ? (list ?? []).filter((x) => x !== id) : [...(list ?? []), id];
  const importData = async (file: File) => {
    try {
      actions.importProgress(await file.text());
      setMessage({ ok: true, text: t('Progress imported. Older exports are upgraded automatically.') });
    } catch {
      setMessage({ ok: false, text: t('That file could not be read as PhyLingo progress. Nothing was changed.') });
    }
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="page page-narrow">
      <div className="page-header">
        <div>
          <h1>{t('Settings')}</h1>
          <p className="muted">{t('Changes save automatically.')}</p>
        </div>
      </div>

      <div className="stack" style={{ gap: 20 }}>
        <nav className="settings-nav" aria-label={t('Settings sections')}>
          {[
            ['profile', 'Profile & avatar'],
            ['language', 'Language'],
            ['voice', 'Piko’s voice'],
            ['daily-targets', 'Daily targets'],
            ['learning-time', 'Learning time & reminders'],
            ['friends', 'Friends & privacy'],
            ['accessibility', 'Accessibility'],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="chip">
              {t(label)}
            </a>
          ))}
          <Link to="/help" className="chip">
            {t('Help Center')}
          </Link>
          <Link to="/help/suggest" className="chip">
            {t('Suggestions')}
          </Link>
          <Link to="/help/reports" className="chip">
            {t('My reports')}
          </Link>
          <Link to="/credits" className="chip">
            {t('Image credits')}
          </Link>
        </nav>

        <section className="card stack" id="profile">
          <h3>{t('Profile & avatar')}</h3>
          <div className="row" style={{ gap: 18, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <MyAvatar profile={s.profile} size={72} />
            <div style={{ flex: 1, minWidth: 220 }}>
              <label className="label" htmlFor="username">
                {t('Username')}
              </label>
              <input id="username" className="input" value={name} maxLength={24} onChange={(e) => setName(e.target.value)} onBlur={saveName} onKeyDown={(e) => e.key === 'Enter' && (e.currentTarget as HTMLInputElement).blur()} />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="full-name">
              {t('Name on certificates')}
            </label>
            <input id="full-name" className="input" value={fullName} maxLength={60} placeholder={s.profile.username} onChange={(e) => setFullName(e.target.value)} onBlur={() => actions.updateProfile({ fullName: fullName.trim().slice(0, 60) || undefined })} />
            <p className="tiny faint" style={{ marginTop: 4 }}>{t('Optional. Printed on your certificates instead of your username.')}</p>
          </div>
          <Link to="/meet?next=/settings" className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
            <UserCircle size={16} /> {t('Change username and avatar')}
          </Link>
          <div className="setting-row">
            <div>
              <div style={{ fontWeight: 700 }}>{t('Account')}</div>
              <div className="small muted">{session ? t('Signed in with {provider}', { provider: t(providerName(session.provider)) }) : t('Guest profile on this device')}</div>
            </div>
            <Link to="/account" className="btn btn-secondary btn-sm">
              <UserCircle size={16} /> {session ? t('Manage') : t('Sign in or sign up')}
            </Link>
          </div>
        </section>

        <section className="card stack" id="language">
          <h3>{t('Language')}</h3>
          <div className="setting-row">
            <div style={{ maxWidth: 420 }}>
              <div style={{ fontWeight: 700 }}>{t('Interface language')}</div>
              <div className="small muted">{t('Everything changes language: menus, lessons, questions, hints, experiments, the tutor and certificates. Formulas, SI symbols and variable names never change.')}</div>
            </div>
            <div className="segmented">
              {LANGUAGES.map((l) => (
                <button key={l.id} className={s.settings.language === l.id ? 'active' : ''} aria-pressed={s.settings.language === l.id} onClick={() => actions.updateSettings({ language: l.id })} lang={l.id}>
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <PikoVoiceSettings />

        <DailyTargetsSettings />
        <LearningTimeSettings />

        <FriendsPrivacySettings />

        <section className="card stack" id="accessibility">
          <h3>{t('Accessibility and appearance')}</h3>
          <div className="setting-row">
            <div>
              <div style={{ fontWeight: 700 }}>{t('Theme')}</div>
              <div className="small muted">{t('Light, dark, or follow your device.')}</div>
            </div>
            <div className="segmented">
              {(
                [
                  ['light', <Sun size={15} key="s" />, 'Light'],
                  ['dark', <Moon size={15} key="m" />, 'Dark'],
                  ['system', <Monitor size={15} key="c" />, 'System'],
                ] as [ThemePref, React.ReactNode, string][]
              ).map(([v, icon, label]) => (
                <button key={v} className={s.settings.theme === v ? 'active' : ''} aria-pressed={s.settings.theme === v} onClick={() => actions.updateSettings({ theme: v })}>
                  {icon} {t(label)}
                </button>
              ))}
            </div>
          </div>
          <Toggle label={t('Reduce motion')} desc={t('Turn off decorative animations and transitions. Simulations still run.')} checked={s.settings.reducedMotion} onChange={(v) => actions.updateSettings({ reducedMotion: v })} />
        </section>

        <section className="card stack" data-settings="audio">
          <h3>{t('Sound effects')}</h3>
          <Toggle label={t('Sound effects')} desc={t('Short sounds for answers, completed lessons, XP, level-ups, battles and lab measurements.')} checked={s.settings.sound} onChange={(v) => actions.updateSettings({ sound: v })} />
          {s.settings.sound && (
            <RangeRow label={t('Sound effects volume')} value={s.settings.soundVolume} min={0} max={1} step={0.1} format={(v) => `${Math.round(v * 100)}%`} onChange={(v) => actions.updateSettings({ soundVolume: v })} onRelease={() => sounds.correct()} />
          )}
        </section>

        <section className="card stack">
          <h3>{t('Learning preferences')}</h3>
          <Toggle label={t('Show hints automatically')} desc={t('Display the hint as soon as each question appears.')} checked={s.settings.autoHints} onChange={(v) => actions.updateSettings({ autoHints: v })} />
          <div>
            <span className="label">{t('Practice difficulty')}</span>
            <div className="goal-grid three" role="radiogroup" aria-label={t('Practice difficulty')}>
              {DIFFICULTIES.map((d) => {
                const on = (s.profile.difficulty ?? 'balanced') === d.id;
                return (
                  <button key={d.id} className={`goal-option ${on ? 'active' : ''}`} role="radio" aria-checked={on} onClick={() => actions.updateProfile({ difficulty: d.id })}>
                    <strong>{t(d.label)}</strong>
                    <span className="tiny faint">{t(d.note)}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <span className="label">{t('Your goals')}</span>
            <div className="chip-row">
              {LEARNING_GOALS.map((g) => (
                <button key={g.id} className={`chip ${s.profile.goals?.includes(g.id) ? 'active' : ''}`} aria-pressed={!!s.profile.goals?.includes(g.id)} onClick={() => actions.updateProfile({ goals: toggleIn(s.profile.goals, g.id) })}>
                  {t(g.label)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="label">{t('Topics that interest you')}</span>
            <div className="chip-row">
              {INTEREST_COURSES.map((c) => (
                <button key={c.id} className={`chip ${s.profile.interests?.includes(c.id) ? 'active' : ''}`} aria-pressed={!!s.profile.interests?.includes(c.id)} onClick={() => actions.updateProfile({ interests: toggleIn(s.profile.interests, c.id) })}>
                  {t(c.short)}
                </button>
              ))}
            </div>
          </div>
          <div className="setting-row">
            <div>
              <div style={{ fontWeight: 700 }}>{t('Placement test')}</div>
              <div className="small muted">{s.diagnostic ? t('Retake it to update your level and learning path, or restart from the beginning.') : t('Find your level and skip what you already know.')}</div>
            </div>
            <Link to="/placement" className="btn btn-secondary btn-sm">
              <Compass size={16} /> {s.diagnostic ? t('Retake') : t('Take the test')}
            </Link>
          </div>
        </section>

        <section className="card stack">
          <h3>{t('Your data')}</h3>
          <ProgressSyncNote />
          <div className="row-wrap">
            <button className="btn btn-secondary btn-sm" onClick={() => download(`phylingo-progress-${new Date().toISOString().slice(0, 10)}.json`, actions.exportProgress())}>
              <Download size={16} /> {t('Export progress')}
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => fileRef.current?.click()}>
              <Upload size={16} /> {t('Import progress')}
            </button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && importData(e.target.files[0])} />
            <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => setConfirmReset(true)}>
              <Trash2 size={16} /> {t('Reset all progress')}
            </button>
          </div>
          {message && (
            <p className="small" role="status" style={{ color: message.ok ? 'var(--primary)' : 'var(--danger)' }}>
              {message.text}
            </p>
          )}
          {copies.length > 0 && (
            <div className="viz-note">
              <strong>{t('Recovery copies')}</strong>
              <p className="small">{t('Kept automatically when your data was upgraded, or when saved data could not be read.')}</p>
              <div className="row-wrap" style={{ marginTop: 8 }}>
                {copies.map((c) => (
                  <button key={c.key} className="btn btn-secondary btn-sm" onClick={() => download(`${c.key.replace(/[:]/g, '-')}.json`, localStorage.getItem(c.key) ?? '')}>
                    <Download size={14} /> {c.kind === 'backup' ? t('Backup before upgrade') : t('Unreadable save')} ({Math.round(c.size / 1024)} kB)
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="card stack-sm">
          <h3 className="row" style={{ gap: 8 }}>
            <ShieldCheck size={18} /> {t('Privacy')}
          </h3>
          <ul className="try-list small">
            <li>{t('As a guest, your progress, answers and settings are stored only in this browser.')}</li>
            <li>{t('When you are signed in, your progress is also saved to your PhyLingo account on our server, so it is there on any device and is not lost if you clear this browser.')}</li>
            <li>{t('Friends, chat, groups, leaderboards and leagues are stored on PhyLingo’s server, linked to your account. Others see only your username, avatar and the XP shown on boards.')}</li>
            <li>{t('The AI tutor, when this site has one set up: your question and, if you allow it, a short learning summary (level, topics, recent mistakes) go to the tutor server. Never your name, e-mail or account.')}</li>
            <li>{t('PhyLingo counts anonymous usage on its own server (which screens open, and which lessons and levels are started and finished) to see where learners get stuck. No cookies, no personal data and no advertising trackers.')}</li>
            <li>{t('If you sign in with Google or Apple, that provider confirms who you are; PhyLingo keeps your name, e-mail and picture with your account.')}</li>
            <li>{t('Fonts are loaded from Google Fonts. Everything else works offline once the app has been opened.')}</li>
            <li>{t('As a guest, clearing this site’s browser data deletes your progress. Sign in, or export a backup first.')}</li>
          </ul>
        </section>
      </div>

      {confirmReset && (
        <Modal onClose={() => setConfirmReset(false)} label={t('Reset all progress?')}>
          <div className="stack" style={{ textAlign: 'center' }}>
            <h2>{t('Reset all progress?')}</h2>
            <p className="muted">{t('This deletes your XP, streak, lessons, experiments, achievements and history in this profile. Your name and settings are kept. This cannot be undone.')}</p>
            <button className="btn btn-secondary" onClick={() => download(`phylingo-progress-${new Date().toISOString().slice(0, 10)}.json`, actions.exportProgress())}>
              <Download size={16} /> {t('Export a backup first')}
            </button>
            <button
              className="btn btn-danger"
              onClick={() => {
                actions.resetProgress();
                setConfirmReset(false);
                setMessage({ ok: true, text: t('Progress reset. A fresh start!') });
              }}
            >
              {t('Yes, reset everything')}
            </button>
            <button className="btn btn-ghost" onClick={() => setConfirmReset(false)}>
              {t('Cancel')}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
