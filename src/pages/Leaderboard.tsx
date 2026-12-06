import { useProgress } from '../state/store';
import { MonthlyCard, QuestsCard } from '../components/Widgets';
import { BattleCard, CertificatesCard, DailyChallengeCard, WeeklyChallengesCard } from '../components/ChallengeCards';
import { useT } from '../i18n';
import { LiveLeaderboards } from '../components/LiveLeague';
import { WeeklyLeague } from '../components/WeeklyLeague';

/** "Compete": live weekly, monthly and yearly leaderboards, challenges and battles against Piko. */
export function Leaderboard() {
  const s = useProgress();
  const t = useT();
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{t('Compete')}</h1>
          <p className="muted">{t('Leaderboards, challenges and battles against Piko.')}</p>
        </div>
      </div>

      <div className="grid-main">
        <div className="stack" style={{ minWidth: 0 }}>
          <WeeklyLeague />
          <LiveLeaderboards />
        </div>

        <aside className="stack">
          <BattleCard />
          <DailyChallengeCard compact />
          <WeeklyChallengesCard />
          <QuestsCard />
          <MonthlyCard />
          <CertificatesCard />
          {s.monthlyHistory.length > 0 && (
            <div className="card">
              <h3 style={{ marginBottom: 8 }}>{t('Past monthly challenges')}</h3>
              <div className="stack-sm">
                {[...s.monthlyHistory].reverse().slice(0, 6).map((m) => (
                  <div key={m.month} className="row small" style={{ justifyContent: 'space-between' }}>
                    <span>{m.month}</span>
                    <span className={`badge ${m.done ? 'success' : ''}`}>{m.done ? t('Completed') : t('Not completed')}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
