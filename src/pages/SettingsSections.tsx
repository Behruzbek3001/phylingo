import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BellRing, Volume2 } from 'lucide-react';
import { actions, useProgress } from '../state/store';
import { useLang, useT } from '../i18n';
import { VOICE_UNAVAILABLE, pikoVoiceLanguages, speechSupported, stop, voiceFor } from '../services/narration';
import { PikoSpeaker } from '../components/PikoCaption';
import { fetchMyProfile, saveProfile, socialAvailable } from '../services/social';
import { deviceTimeZone, nextZonedMidnight } from '../utils/date';
import { reminderPermission, requestReminderPermission } from '../services/reminders';

/** The voice brief Piko is designed from (docs/PIKO-VOICE.md); also the preview line. */
const PREVIEW = {
  en: 'Imagine coasting down a hill. You stop pedalling, but you’re still speeding up. What’s giving you that extra speed?',
  uz: 'Tepalikdan pastga sirgʻalib tushayotganingizni tasavvur qiling. Pedalni aylantirmayapsiz, lekin tezligingiz baribir oshyapti. Bu qoʻshimcha tezlikni sizga nima beryapti?',
};

export function PikoVoiceSettings() {
  const s = useProgress();
  const t = useT();
  const lang = useLang();
  const [server, setServer] = useState<string[] | null>(null);
  useEffect(() => {
    void pikoVoiceLanguages().then(setServer);
  }, []);
  const mode = s.settings.narrationMode;
  const source = server?.includes(lang) ? 'piko' : speechSupported() && voiceFor(lang) ? 'device' : 'none';
  const MODES = [
    ['off', 'Off', 'Piko stays quiet. Everything is on screen as text.'],
    ['tap', 'Tap to listen', 'A Listen button on lesson cards. Nothing plays by itself.'],
    ['guided', 'Guided', 'Piko reads introductions, explains mistakes and offers one hint when you seem stuck. Never in Olympiad problems unless you ask.'],
  ] as const;
  return (
    <section className="card stack" id="voice" data-settings="voice">
      <h3>{t('Piko’s voice')}</h3>
      <div className="goal-grid three" role="radiogroup" aria-label={t('Piko’s voice')}>
        {MODES.map(([id, label, note]) => (
          <button key={id} role="radio" aria-checked={mode === id} className={`goal-option ${mode === id ? 'active' : ''}`} onClick={() => (stop(), actions.updateSettings({ narrationMode: id, narration: id !== 'off' }))}>
            <strong>{t(label)}</strong>
            <span className="tiny faint">{t(note)}</span>
          </button>
        ))}
      </div>
      {mode !== 'off' && (
        <>
          <PikoSpeaker id="preview" showAvailability text={PREVIEW[lang === 'uz' ? 'uz' : 'en']} mood="excited" pose="wave" size={64} />
          <label className="setting-row range-row">
            <span style={{ fontWeight: 650 }}>{t('Speed')}</span>
            <input type="range" min={0.5} max={2} step={0.1} value={s.settings.narrationRate} onChange={(e) => actions.updateSettings({ narrationRate: Number(e.target.value) })} aria-label={t('Speed')} />
            <span className="small mono">{s.settings.narrationRate.toFixed(2)}×</span>
          </label>
          <label className="setting-row range-row">
            <span style={{ fontWeight: 650 }}>{t('Volume')}</span>
            <input type="range" min={0} max={1} step={0.1} value={s.settings.narrationVolume} onChange={(e) => actions.updateSettings({ narrationVolume: Number(e.target.value) })} aria-label={t('Volume')} />
            <span className="small mono">{Math.round(s.settings.narrationVolume * 100)}%</span>
          </label>
        </>
      )}
      <p className="tiny faint">
        <Volume2 size={12} />{' '}
        {source === 'piko'
          ? t('Piko’s own voice is used for this language.')
          : source === 'device'
            ? t('Piko’s own voice is not available for this language yet, so your device’s voice reads instead.')
            : t(VOICE_UNAVAILABLE)}
      </p>
    </section>
  );
}

const ZONES = ['Asia/Tashkent', 'Asia/Samarkand', 'Asia/Almaty', 'Asia/Dubai', 'Europe/Moscow', 'Europe/Istanbul', 'Europe/London', 'Europe/Berlin', 'America/New_York', 'America/Los_Angeles', 'Asia/Tokyo', 'Asia/Seoul', 'Asia/Kolkata', 'UTC'];

export function LearningTimeSettings() {
  const s = useProgress();
  const t = useT();
  const device = deviceTimeZone();
  const zones = [...new Set([s.settings.timezone, device, ...ZONES])];
  const next = new Date(nextZonedMidnight(Date.now(), s.settings.timezone)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const [perm, setPerm] = useState(reminderPermission());
  return (
    <section className="card stack" id="learning-time">
      <h3>{t('Learning time & reminders')}</h3>
      <p className="small">{t('Your daily goal is one full lesson — the same on every plan. A new learning day (and your next new lessons) starts at midnight in this time zone: {time} your device time.', { time: next })}</p>
      <label className="setting-row">
        <span style={{ fontWeight: 650 }}>{t('Learning time zone')}</span>
        <select className="input" style={{ maxWidth: 260 }} value={s.settings.timezone} onChange={(e) => actions.updateSettings({ timezone: e.target.value })}>
          {zones.map((z) => (
            <option key={z} value={z}>
              {z}
              {z === device ? ` (${t('this device')})` : ''}
            </option>
          ))}
        </select>
      </label>
      <label className="setting-row">
        <span>
          <span style={{ fontWeight: 650, display: 'block' }}>{t('Daily reminder')}</span>
          <span className="small muted">{t('Only if today’s lesson is not done yet.')}</span>
        </span>
        <input
          type="time"
          className="input"
          style={{ maxWidth: 140 }}
          value={s.settings.reminderTime ?? ''}
          onChange={async (e) => {
            const v = e.target.value || null;
            if (v && reminderPermission() === 'default') setPerm(await requestReminderPermission());
            actions.updateSettings({ reminderTime: v });
          }}
          aria-label={t('Daily reminder')}
        />
      </label>
      {s.settings.reminderTime && (
        <p className="tiny faint">
          <BellRing size={12} />{' '}
          {perm === 'granted'
            ? t('The reminder appears as a notification while PhyLingo is open in a tab or installed on this device.')
            : perm === 'unsupported'
              ? t('This browser cannot show notifications; the reminder appears on Home instead.')
              : t('Notifications are blocked for PhyLingo, so the reminder appears on Home instead.')}
        </p>
      )}
      {s.settings.reminderTime && (
        <button className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => actions.updateSettings({ reminderTime: null })}>
          {t('Turn the reminder off')}
        </button>
      )}
    </section>
  );
}

export function FriendsPrivacySettings() {
  const t = useT();
  const [state, setState] = useState<'checking' | 'ready' | 'signed-out' | 'unavailable'>('checking');
  const [p, setP] = useState<{ discoverable: boolean; battleInvites: boolean } | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    void socialAvailable().then(async (r) => {
      setState(r);
      if (r === 'ready') {
        try {
          const me = await fetchMyProfile();
          setP({ discoverable: me.discoverable, battleInvites: me.battleInvites });
        } catch (e) {
          setError((e as Error).message);
        }
      }
    });
  }, []);
  const set = async (patch: Partial<{ discoverable: boolean; battleInvites: boolean }>) => {
    if (!p) return;
    const prev = p;
    setP({ ...p, ...patch });
    try {
      await saveProfile(patch);
    } catch (e) {
      setP(prev);
      setError((e as Error).message);
    }
  };
  return (
    <section className="card stack" id="friends">
      <h3>{t('Friends & privacy')}</h3>
      {state === 'ready' && p ? (
        <>
          <div className="setting-row">
            <div>
              <div style={{ fontWeight: 700 }}>{t('Let others find me by username')}</div>
              <div className="small muted">{t('Turned off, only an invite link from you can make a new friend.')}</div>
            </div>
            <button className="switch" role="switch" aria-checked={p.discoverable} aria-label={t('Let others find me by username')} onClick={() => void set({ discoverable: !p.discoverable })} />
          </div>
          <div className="setting-row">
            <div>
              <div style={{ fontWeight: 700 }}>{t('Battle invitations from friends')}</div>
              <div className="small muted">{t('Turned off, friends cannot invite you; you can still invite them.')}</div>
            </div>
            <button className="switch" role="switch" aria-checked={p.battleInvites} aria-label={t('Battle invitations from friends')} onClick={() => void set({ battleInvites: !p.battleInvites })} />
          </div>
          <p className="tiny faint">{t('Friends see your username, display name, avatar and friend streak. Never your email address or your answers.')}</p>
        </>
      ) : state === 'checking' ? (
        <p className="small muted">{t('Loading…')}</p>
      ) : state === 'signed-out' ? (
        <p className="small">
          {t('Friends need you to be signed in.')} <Link to="/account?next=/settings">{t('Sign in or sign up')}</Link>
        </p>
      ) : (
        <p className="small muted">{t('Friends need PhyLingo’s online service, which is not connected here. Everything else works as usual.')}</p>
      )}
      {error && <p className="small" style={{ color: 'var(--danger)' }}>{error}</p>}
    </section>
  );
}
