import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, Shield } from 'lucide-react';
import { call, liveToken } from '../services/liveApi';
import { syncLiveNow } from '../services/liveSync';
import { session } from '../state/store';
import { useResetText } from './LiveLeague';
import { Avatar } from './Avatar';
import { useNow } from '../utils/hooks';
import { useT } from '../i18n';

interface LeagueEntry {
  rank: number;
  name: string;
  glyph: string;
  color: string;
  avatar: { id?: string; url?: string } | null;
  xp: number;
  you: boolean;
  zone: 'promoted' | 'demoted' | 'stayed';
}
interface League {
  week: string;
  end: number;
  tier: number;
  tierName: string;
  tiers: string[];
  promote: number;
  demote: number;
  joined: boolean;
  /** v11: learners who earned XP this week; leagues show once there are at least `minActive`. */
  active: number;
  minActive: number;
  open: boolean;
  entries: LeagueEntry[];
  last: { result: 'promoted' | 'demoted' | 'stayed'; rank: number; from: string; to: string } | null;
}

/** Tier colours, Bronze to Diamond. */
const TIER_COLOR = ['#b0703c', '#8a97a6', '#d4a72c', '#2563eb', '#dc2626', '#059669', '#7c3aed', '#94a3b8', '#334155', '#06b6d4'];

/**
 * v10: the learner's weekly league, like Duolingo: a group of about 30 learners in the same tier.
 * The top 7 move up a tier when the week ends (Monday 00:00 Tashkent time); the bottom 5 move down.
 */
export function WeeklyLeague() {
  const t = useT();
  const now = useNow(30_000);
  const [league, setLeague] = useState<League | null>(null);
  const [state, setState] = useState<'loading' | 'ok' | 'signin' | 'error'>('loading');
  const signedIn = !!session && !!liveToken();

  const load = useCallback(async () => {
    if (!signedIn) return setState('signin');
    try {
      await syncLiveNow(true).catch(() => {});
      setLeague(await call<League>('GET', 'league'));
      setState('ok');
    } catch (e) {
      setState((e as { status?: number }).status === 401 ? 'signin' : 'error');
    }
  }, [signedIn]);
  useEffect(() => {
    void load();
  }, [load]);
  const resetText = useResetText(league?.end ?? now + 1, now);

  const color = TIER_COLOR[league?.tier ?? 0];
  return (
    <section className="card league-card" data-league={state} style={{ ['--tier' as string]: color }} aria-labelledby="league-title">
      <div className="row" style={{ gap: 12, alignItems: 'center' }}>
        <span className="league-medal" aria-hidden="true">
          <Shield size={30} fill="currentColor" />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 id="league-title" style={{ margin: 0 }}>{league ? t('{tier} League', { tier: t(league.tierName) }) : t('Weekly league')}</h2>
          <p className="small muted" style={{ margin: 0 }}>
            {league ? `${t('Top {n} move up', { n: league.promote })} · ${resetText}` : t('About 20 learners, one week. The top 5 move up a league.')}
          </p>
        </div>
      </div>
      {league && (
        <div className="league-tiers" aria-label={t('Leagues')}>
          {league.tiers.map((name, i) => (
            <span key={name} className={i === league.tier ? 'on' : i < league.tier ? 'past' : ''} style={{ ['--c' as string]: TIER_COLOR[i] }} title={t(name)} />
          ))}
        </div>
      )}

      {league?.last && league.last.result !== 'stayed' && (
        <p className={`league-last ${league.last.result}`} role="status">
          {league.last.result === 'promoted'
            ? t('Last week you finished #{rank} and moved up to {to}!', { rank: league.last.rank, to: t(league.last.to) })
            : t('Last week you finished #{rank} and moved down to {to}. You can climb back this week.', { rank: league.last.rank, to: t(league.last.to) })}
        </p>
      )}

      {state === 'signin' && (
        <p className="small">
          {t('Sign in to join a weekly league.')} <Link to="/account?next=%2Fcompete">{t('Sign in')}</Link>
        </p>
      )}
      {state === 'error' && <p className="small muted">{t('The league could not be loaded. Check your connection and try again.')}</p>}
      {state === 'ok' && league && league.open && !league.joined && <p className="small muted">{t('Finish a level this week to join the {tier} League.', { tier: t(league.tierName) })}</p>}

      {league && !league.open && (
        <p className="small muted" data-league-waiting>
          {t('Leagues start once {n} learners are active in a week. So far this week: {a}. Your XP still counts on the leaderboard below.', { n: league.minActive, a: league.active })}
        </p>
      )}
      {league?.joined && league.open && (
        <ol className="league-list">
          {league.entries.map((e, i) => {
            const zoneStart = e.zone !== (league.entries[i - 1]?.zone ?? e.zone);
            return (
              <li key={`${e.rank}-${e.name}`} className={`league-row ${e.zone} ${e.you ? 'you' : ''}`} data-zone={e.zone}>
                {zoneStart && e.zone === 'stayed' && <span className="league-zone up"><ArrowUp size={13} /> {t('Promotion zone')}</span>}
                {zoneStart && e.zone === 'demoted' && <span className="league-zone down"><ArrowDown size={13} /> {t('Demotion zone')}</span>}
                <span className="league-rank">{e.rank}</span>
                <Avatar glyph={e.glyph} color={e.color} avatarId={e.avatar?.id} avatarUrl={e.avatar?.url} size={34} />
                <span className="league-name">{e.you ? t('{name} (you)', { name: e.name }) : e.name}</span>
                <span className="league-xp">{e.xp} XP</span>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
