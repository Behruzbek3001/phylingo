import { useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { BookOpen, Check, ChevronLeft, CircleCheck, Clock, FlaskConical, Lock, PencilRuler, RotateCcw, Target } from 'lucide-react';
import { PROJECTS, getProject, type Project, type ProjectStep } from '../data/projects';
import { getLesson, LEVEL_NAMES } from '../data/curriculum';
import { getExperiment } from '../lab/experiments';
import { LabQuestion } from '../lab/LabQuestion';
import { actions, useProgress } from '../state/store';
import { projectReadiness, type LessonSummary } from '../state/engine';
import { CERTIFICATES, XP } from '../state/config';
import { Icon } from '../components/Icon';
import { Piko, PikoSays } from '../components/Piko';
import { useT } from '../i18n';

/** /projects — the engineering projects (old /create addresses redirect here). */
export function Projects() {
  const t = useT();
  const s = useProgress();
  const done = PROJECTS.filter((p) => s.projects[p.id]?.completedAt).length;
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{t('Engineering projects')}</h1>
          <p className="muted">{t('Engineering projects: use what you have learned to design something and prove that it works.')}</p>
        </div>
        <span className="badge primary">{t('{n} of {total} projects completed', { n: done, total: PROJECTS.length })}</span>
      </div>
      <div className="card" style={{ marginBottom: 18 }}>
        <PikoSays mood="excited" size={72}>
          <strong>{t('Think like an engineer')}</strong>
          <p className="small" style={{ marginTop: 4 }}>
            {t('Each project gives you a brief, sends you to the laboratory, asks for design calculations and ends with an assessment. A project is complete only when all of that is done and you score {n}% or more.', { n: Math.round(CERTIFICATES.passScore * 100) })}
          </p>
        </PikoSays>
      </div>
      <div className="project-grid">
        {PROJECTS.map((p) => {
          const pr = s.projects[p.id];
          const r = projectReadiness(s, p.id);
          const total = r.labs + r.tasks + 1;
          const have = r.labsDone + r.tasksDone + (pr?.completedAt ? 1 : 0);
          return (
            <Link key={p.id} to={`/projects/${p.id}`} className="card project-card" style={{ ['--accent' as string]: p.color }}>
              <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
                <div className="stat-icon" style={{ color: p.color, background: `color-mix(in srgb, ${p.color} 14%, transparent)` }}>
                  <Icon name={p.icon} size={22} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <h3>{p.title}</h3>
                  <p className="small muted">{p.tagline}</p>
                </div>
              </div>
              <div className="row-wrap" style={{ gap: 6 }}>
                <span className={`badge level-${p.level}`}>{t(LEVEL_NAMES[p.level - 1])}</span>
                <span className="badge">
                  <Clock size={12} /> {t('about {n} min', { n: p.minutes })}
                </span>
                {pr?.completedAt ? (
                  <span className="badge success">
                    <Check size={12} /> {t('Completed')}
                  </span>
                ) : have > 0 ? (
                  <span className="badge info">{t('In progress')}</span>
                ) : null}
              </div>
              <div className="progress" style={{ height: 6 }} aria-label={t('{n} of {total} steps done', { n: have, total })}>
                <div style={{ width: `${(have / total) * 100}%`, background: p.color }} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function StepCard({ project, step, n }: { project: Project; step: ProjectStep; n: number }) {
  const t = useT();
  const s = useProgress();
  const [attempt, setAttempt] = useState(0);
  const [wrong, setWrong] = useState(false);
  const pr = s.projects[project.id];
  let done = false;
  let body: React.ReactNode = null;

  if (step.kind === 'read') {
    const ref = getLesson(step.lessonId);
    done = (s.lessons[step.lessonId]?.completions ?? 0) > 0;
    body = ref && (
      <Link className="btn btn-secondary btn-sm" to={`/lesson/${step.lessonId}`}>
        <BookOpen size={16} /> {t(ref.lesson.title)}
      </Link>
    );
  } else if (step.kind === 'lab') {
    const exp = getExperiment(step.simId);
    done = (s.experiments[step.simId]?.completions ?? 0) > 0;
    body = exp && (
      <Link className="btn btn-secondary btn-sm" to={`/lab/${step.simId}`}>
        <FlaskConical size={16} /> {t(exp.title)}
      </Link>
    );
  } else if (step.revealAfter && !pr?.attempted?.includes(step.revealAfter) && !pr?.tasks.includes(step.revealAfter)) {
    // Its wording would give away the previous task's answer.
    body = <p className="small muted" data-waiting-for={step.revealAfter}>{t('Answer the previous task first: this one uses its result.')}</p>;
  } else {
    done = !!pr?.tasks.includes(step.question.id);
    body = done ? (
      <p className="small muted">{t('Solved. Your answer has been recorded.')}</p>
    ) : (
      <div className="stack-sm">
        <LabQuestion
          key={attempt}
          q={step.question}
          onResult={(ok) => {
            actions.recordProjectAttempt(project.id, step.question.id);
            if (ok) actions.recordProjectTask(project.id, step.question.id);
            setWrong(!ok);
          }}
        />
        {wrong && (
          <button className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => (setWrong(false), setAttempt((a) => a + 1))}>
            <RotateCcw size={15} /> {t('Try this task again')}
          </button>
        )}
      </div>
    );
  }
  const kindLabel = step.kind === 'read' ? t('Background reading (recommended)') : step.kind === 'lab' ? t('Laboratory work (required)') : t('Design task (required)');
  return (
    <div className={`project-step ${done ? 'done' : ''}`} data-step={step.id} data-done={done}>
      <div className="project-step-num" aria-hidden="true">
        {done ? <Check size={16} /> : n}
      </div>
      <div className="stack-sm" style={{ flex: 1, minWidth: 0 }}>
        <div>
          <div className="eyebrow row" style={{ gap: 6 }}>
            {step.kind === 'read' ? <BookOpen size={13} /> : step.kind === 'lab' ? <FlaskConical size={13} /> : <PencilRuler size={13} />} {kindLabel}
          </div>
          <strong>{step.text}</strong>
        </div>
        {body}
      </div>
    </div>
  );
}

/** /projects/:projectId — one project: brief, steps and final assessment. */
export function ProjectPage() {
  const t = useT();
  const { projectId = '' } = useParams();
  const project = getProject(projectId);
  const s = useProgress();
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [summary, setSummary] = useState<LessonSummary | null>(null);
  const [attempt, setAttempt] = useState(0);
  const started = useRef(Date.now());
  if (!project) return <Navigate to="/projects" replace />;

  const pr = s.projects[project.id];
  const ready = projectReadiness(s, project.id);
  const pass = Math.round(CERTIFICATES.passScore * 100);
  const answered = Object.keys(results).length;

  const onAssess = (id: string, ok: boolean) => {
    const next = { ...results, [id]: ok };
    setResults(next);
    if (Object.keys(next).length === project.assessment.length) {
      const correct = Object.values(next).filter(Boolean).length;
      setSummary(actions.completeProject({ projectId: project.id, correct, total: project.assessment.length, seconds: (Date.now() - started.current) / 1000 }));
    }
  };
  const retry = () => {
    setResults({});
    setSummary(null);
    setAttempt((a) => a + 1);
    started.current = Date.now();
  };

  return (
    <div className="page page-narrow" style={{ maxWidth: 820 }}>
      <Link to="/projects" className="back-link">
        <ChevronLeft size={16} /> {t('Engineering projects')}
      </Link>
      <div className="card stack" style={{ borderTop: `4px solid ${project.color}` }}>
        <div className="row-wrap" style={{ gap: 6 }}>
          <span className={`badge level-${project.level}`}>{t(LEVEL_NAMES[project.level - 1])}</span>
          <span className="badge">
            <Clock size={12} /> {t('about {n} min', { n: project.minutes })}
          </span>
          {pr?.completedAt ? (
            <span className="badge success">
              <CircleCheck size={12} /> {t('Completed · best {n}%', { n: Math.round(pr.assessmentBest * 100) })}
            </span>
          ) : (
            <span className="badge xp">{t('+{n} XP for completing', { n: XP.project })}</span>
          )}
        </div>
        <h1>{project.title}</h1>
        {project.brief.map((p) => (
          <p key={p} className="concept-body" style={{ fontSize: '1rem' }}>
            {p}
          </p>
        ))}
        <div>
          <div className="eyebrow row" style={{ gap: 6, marginBottom: 6 }}>
            <Target size={14} /> {t('In this project you will')}
          </div>
          <ul className="objective-list">
            {project.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </div>

      <h2 style={{ margin: '22px 0 10px' }}>{t('Steps')}</h2>
      <div className="stack">
        {project.steps.map((st, i) => (
          <StepCard key={st.id} project={project} step={st} n={i + 1} />
        ))}
      </div>

      <h2 style={{ margin: '22px 0 10px' }}>{t('Final assessment')}</h2>
      {!ready.ready ? (
        <div className="card empty-piko">
          <Lock size={32} color="var(--text-3)" />
          <p>{t('Finish the laboratory work and every design task to unlock the assessment.')}</p>
          <p className="small muted">
            {t('Laboratory: {a} of {b}', { a: ready.labsDone, b: ready.labs })} · {t('Design tasks: {a} of {b}', { a: ready.tasksDone, b: ready.tasks })}
          </p>
        </div>
      ) : (
        <div className="stack" key={attempt}>
          <p className="muted small">{t('{n} questions. You need {p}% to complete the project.', { n: project.assessment.length, p: pass })}</p>
          {project.assessment.map((q, i) => (
            <LabQuestion key={q.id} q={q} n={i + 1} onResult={(ok) => onAssess(q.id, ok)} />
          ))}
          {summary && (
            <div className="card stack" style={{ alignItems: 'center', textAlign: 'center' }} role="status" data-project-result={summary.passed ? 'passed' : 'failed'}>
              <Piko mood={summary.passed ? 'celebrating' : 'encouraging'} size={96} />
              <h3>{summary.passed ? t('Project complete!') : t('Not passed yet')}</h3>
              <p>
                {t('Assessment score: {n}%', { n: Math.round(summary.accuracy * 100) })}
                {summary.totalXp > 0 && <strong style={{ color: 'var(--xp)' }}> · +{summary.totalXp} XP</strong>}
              </p>
              {!summary.passed && <p className="small muted">{t('You need {n}% to pass. There is no penalty for trying again.', { n: pass })}</p>}
              <div className="completion-actions">
                {!summary.passed && (
                  <button className="btn btn-secondary" onClick={retry}>
                    <RotateCcw size={16} /> {t('Try the assessment again')}
                  </button>
                )}
                <Link className="btn btn-primary" to="/projects">
                  {t('Back to projects')}
                </Link>
              </div>
            </div>
          )}
          {!summary && answered > 0 && <p className="small muted">{t('{n} of {total} answered', { n: answered, total: project.assessment.length })}</p>}
        </div>
      )}
    </div>
  );
}
