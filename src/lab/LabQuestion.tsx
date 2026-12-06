import { useState } from 'react';
import { CircleCheck, CircleX } from 'lucide-react';
import type { Question } from '../types';
import { QuestionView } from '../lesson/QuestionView';
import { correctAnswerText, emptyResponse, grade, isComplete, type Response } from '../lesson/grading';
import { sounds } from '../utils/sound';
import { useT } from '../i18n';
import { MathText } from '../components/MathText';

/** A self-contained question card with its own Check button and feedback, used in experiment stages. */
export function LabQuestion({ q, n, onResult, graded = true }: { q: Question; n?: number; onResult: (correct: boolean, response: Response) => void; graded?: boolean }) {
  const t = useT();
  const [response, setResponse] = useState<Response>(() => emptyResponse(q));
  const [result, setResult] = useState<null | boolean>(null);
  const check = () => {
    const ok = grade(q, response);
    setResult(ok);
    if (graded) (ok ? sounds.correct : sounds.wrong)();
    onResult(ok, response);
  };
  return (
    <div className={`card lab-question ${result === null ? '' : result || !graded ? 'ok' : 'bad'}`} data-qid={q.id} data-answer={import.meta.env.DEV ? correctAnswerText(q) : undefined} data-num={import.meta.env.DEV && (q.type === 'numeric' || q.type === 'fill') ? q.answer : undefined}>
      <h3 className="question-prompt" style={{ fontSize: '1.05rem' }}>
        {n !== undefined && <span className="faint">{n}. </span>}
        <MathText text={q.prompt} />
      </h3>
      <QuestionView q={q} response={response} onChange={setResponse} checked={result !== null && graded} />
      {result === null ? (
        <button className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }} disabled={!isComplete(q, response)} onClick={check}>
          {graded ? t('Check') : t('Save prediction')}
        </button>
      ) : graded ? (
        <div className="lab-feedback" role="status">
          <div className="feedback-title" style={{ fontSize: '1rem', color: result ? 'var(--success-strong)' : 'var(--danger)' }}>
            {result ? <CircleCheck size={20} /> : <CircleX size={20} />} {result ? t('Correct!') : t('Not quite')}
          </div>
          {!result && (
            <p className="small">
              <strong>{t('Correct answer')}:</strong> {correctAnswerText(q)}
            </p>
          )}
          <p className="small"><MathText text={q.explanation} /></p>
          {q.type === 'numeric' && (
            <ol className="solution-steps">
              {q.steps.map((s) => (
                <li key={s}><MathText text={s} /></li>
              ))}
            </ol>
          )}
        </div>
      ) : (
        <p className="small muted">{t('Prediction saved. You will test it with your own measurements.')}</p>
      )}
    </div>
  );
}
