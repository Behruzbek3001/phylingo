import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Award, BellRing, Flame, Lock, Trophy } from 'lucide-react';
import { reminderDue, streakAtRisk } from '../services/reminders';
import { useNow } from '../utils/hooks';
import { nextLesson } from '../state/selectors';
import { COURSES, getCourse } from '../data/curriculum';
import { actions, useProgress } from '../state/store';
import { LearningPath } from '../components/LearningPath';
import { courseRequirements } from '../state/certificates';
import { CERTIFICATES } from '../state/config';
import type { Course } from '../types';
import { useT } from '../i18n';

/**
 * v10: Home is the path, like Duolingo: the active course's units and lessons, with one big START on
 * the lesson to do next. The course is changed from the header; streak and study figures live on the
 * profile; the course final waits at the end of the path.
 */
export function Dashboard() {
  const s = useProgress();
  const t = useT();
  const [params, setParams] = useSearchParams();
  // A unit opened from search: shown expanded and scrolled into view.
  const [focusUnit, setFocusUnit] = useState<string | null>(null);
  useEffect(() => {
    const c = params.get('course');
    if (c && getCourse(c)) {
      if (c !== s.currentCourseId) actions.setCourse(c);
      setFocusUnit(params.get('unit'));
      setParams({}, { replace: true });
    }
  }, [params, setParams, s.currentCourseId]);
  useEffect(() => {
    if (!s.homeVisited) actions.markHomeVisited();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const course = getCourse(s.currentCourseId) ?? COURSES[0];
  const now = useNow(60_000);
  const risk = streakAtRisk(now);
  const next = nextLesson(s, course.id);
  return (
    <div className="page home home-path-only">
      {risk.at ? (
        <Link to={next ? `/lesson/${next.id}` : '/'} className="streak-risk" role="status" data-streak-risk>
          <Flame size={22} fill="currentColor" />
          <span style={{ flex: 1, minWidth: 0 }}>
            <strong>{t('Your {n}-day streak is at risk!', { n: risk.streak })}</strong>
            <span className="small" style={{ display: 'block' }}>{t('Finish one short level before midnight to keep it.')}</span>
          </span>
        </Link>
      ) : (
        reminderDue() && (
          <p className="home-reminder" role="status">
            <BellRing size={16} /> {t('Reminder: today’s lesson is still waiting for you.')}
          </p>
        )
      )}
      <LearningPath key={course.id} course={course} focusUnit={focusUnit} />
      <CourseFinal course={course} />
    </div>
  );
}

/** The course final and certificate, at the end of the path. */
function CourseFinal({ course }: { course: Course }) {
  const s = useProgress();
  const t = useT();
  const req = courseRequirements(s, course.id);
  const certified = !!s.certificates[`course-${course.id}`];
  return (
    <section className={`path-final ${req.ready ? 'ready' : ''}`} data-final={certified ? 'certified' : req.passed ? 'passed' : req.ready ? 'ready' : 'locked'} aria-label={t('Final assessment')}>
      <span className="path-final-icon">{certified ? <Award size={30} /> : req.ready ? <Trophy size={30} /> : <Lock size={26} />}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <strong>{t('Final assessment')}</strong>
        <div className="small muted">
          {certified
            ? t('Passed with {n}% — certificate earned', { n: Math.round(req.final * 100) })
            : req.passed
              ? t('Passed with {n}%. Pass every unit challenge to earn the certificate ({a} of {b} done).', { n: Math.round(req.final * 100), a: req.challenges[0], b: req.challenges[1] })
              : req.ready
                ? t('{q} questions from the whole course. {p}% or more earns the course certificate.', { q: CERTIFICATES.finalQuestions, p: Math.round(CERTIFICATES.passScore * 100) })
                : t('Unlocks when every lesson is done ({a} of {b}).', { a: req.lessons[0], b: req.lessons[1] })}
        </div>
      </div>
      {certified ? (
        <Link className="btn btn-secondary btn-sm" to={`/certificates/course-${course.id}`}>
          {t('View certificate')}
        </Link>
      ) : req.ready ? (
        <Link className="btn btn-primary btn-sm" to={`/course/${course.id}/final`}>
          {req.final > 0 ? t('Retake') : t('Take the final')}
        </Link>
      ) : null}
    </section>
  );
}
