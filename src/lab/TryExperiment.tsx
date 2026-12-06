import { FlaskConical, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CORE_LAB } from '../data/labCoverage';
import { EXPERIMENTS, getExperiment } from './experiments';
import { labUnlocked, tierPlanName } from './access';
import { usePlan } from '../services/plans';
import { useT } from '../i18n';

/**
 * v7 "Try the experiment": the lesson's core lab (open to everyone, graded from the student's own
 * run) and any Plus or Pro extension study, shown locked unless the server's entitlement allows it.
 */
export function TryExperiment({ lessonId }: { lessonId: string }) {
  const t = useT();
  const plan = usePlan();
  const core = CORE_LAB[lessonId];
  const def = core && getExperiment(core.lab);
  const extensions = EXPERIMENTS.filter((e) => e.tier && e.extensionOf?.includes(lessonId));
  if (!def && !extensions.length) return null;
  return (
    <div className="card try-experiment" data-try-experiment={lessonId}>
      {def && (
        <div className="try-core">
          <div className="eyebrow row" style={{ gap: 6 }}>
            <FlaskConical size={14} /> {t('Core lab')}
            {core.fit === 'related' && <span className="badge">{t('Same physics, different setting')}</span>}
          </div>
          <strong>{t(def.title)}</strong>
          <p className="small muted" style={{ margin: 0 }}>
            {t(def.tagline)} {t('Your answers are checked against your own measurements.')}
          </p>
          <Link className="btn btn-secondary btn-sm" to={`/lab/${def.id}`} state={{ fromLesson: lessonId }} data-try-core={def.id}>
            <FlaskConical size={16} /> {t('Try the experiment')}
          </Link>
        </div>
      )}
      {extensions.map((e) => {
        const open = plan.loaded && labUnlocked(e, plan.plan);
        return (
          <div key={e.id} className="try-extension" data-extension={e.id} data-locked={!open}>
            <div className="eyebrow row" style={{ gap: 6 }}>
              {!open && <Lock size={13} />} {e.tier === 'pro' ? t('Pro extension') : t('Plus extension')}
            </div>
            <strong>{t(e.title)}</strong>
            {open ? (
              <Link className="btn btn-ghost btn-sm" to={`/lab/${e.id}`} state={{ fromLesson: lessonId }}>
                {t('Open the study')}
              </Link>
            ) : (
              <p className="tiny muted" style={{ margin: 0 }}>
                {t('Part of {plan}.', { plan: t(tierPlanName(e.tier!)) })} <Link to="/plans">{t('See plans')}</Link>
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
