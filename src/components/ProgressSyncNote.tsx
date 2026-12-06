import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cloud, CloudOff, RefreshCw } from 'lucide-react';
import { session } from '../state/store';
import { onSyncStatus, restoreSyncBackup, syncBackup, syncStatus } from '../services/progressSync';
import { useT } from '../i18n';

/** v11: where progress is kept, and whether the last save to the account worked. */
export function ProgressSyncNote() {
  const t = useT();
  const [st, setSt] = useState(syncStatus());
  useEffect(() => onSyncStatus(() => setSt(syncStatus())), []);
  const backup = syncBackup();
  if (!session) {
    return (
      <p className="small muted" data-sync="guest">
        <CloudOff size={14} /> {t('As a guest, progress is stored only in this browser.')} <Link to="/account">{t('Sign in to save it to an account')}</Link>
      </p>
    );
  }
  return (
    <div className="stack-sm" data-sync={st.status}>
      <p className="small muted row" style={{ gap: 6 }}>
        {st.status === 'syncing' ? <RefreshCw size={14} className="spin" /> : st.status === 'saved' ? <Cloud size={14} /> : <CloudOff size={14} />}
        {st.status === 'saved'
          ? t('Progress is saved to your account and works on any device you sign in on.')
          : st.status === 'syncing'
            ? t('Saving progress to your account…')
            : st.status === 'offline'
              ? t('Offline: progress is kept on this device and saved to your account when you are back online.')
              : st.status === 'error'
                ? t('Progress could not be saved to your account just now. It is kept on this device; PhyLingo will try again.')
                : t('Progress is kept on this device. Sign in again to save it to your account.')}
      </p>
      {backup && (
        <div className="viz-note">
          <p className="small">{t('Two devices changed progress while offline. PhyLingo kept the one with more XP; the other copy is saved here.')}</p>
          <button className="btn btn-secondary btn-sm" onClick={() => restoreSyncBackup()}>
            {t('Use the other copy instead')}
          </button>
        </div>
      )}
    </div>
  );
}
