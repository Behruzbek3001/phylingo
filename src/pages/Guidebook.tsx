import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { BookMarked, ChevronDown, ChevronLeft, Download, Lightbulb, Lock, Play, Printer, Sparkles } from 'lucide-react';
import { downloadDocPdf, type DocBlock } from '../services/docPdf';
import type { Lesson } from '../types';
import { getUnit, keyTerms } from '../data/curriculum';
import { lessonStatus } from '../state/selectors';
import { useProgress } from '../state/store';
import { useT } from '../i18n';
import { MathExpr, MathText } from '../components/MathText';
import { RichText } from '../components/RichText';
import { Piko } from '../components/Piko';

/**
 * v8 Guidebook: one page per unit with the key ideas, key words, formulas and "remember" points of
 * every lesson. Readable before a lesson (to prepare), during one (when stuck) or after (to revise),
 * including lessons that are still locked: reading is never behind progress.
 */
export function Guidebook() {
  const { unitId = '' } = useParams();
  const ref = getUnit(unitId);
  const t = useT();
  const s = useProgress();
  const [openId, setOpenId] = useState<string | null>(null);
  // Printing opens every lesson's guide, then returns to the reading view.
  const [printing, setPrinting] = useState(false);
  useEffect(() => {
    if (!printing) return;
    const done = () => setPrinting(false);
    window.addEventListener('afterprint', done);
    const id = window.setTimeout(() => window.print(), 60);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('afterprint', done);
    };
  }, [printing]);
  const [pdf, setPdf] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');
  const [pages, setPages] = useState(0);
  if (!ref) return <Navigate to="/" replace />;
  const { unit, course, index } = ref;
  const formulas = unit.lessons.reduce((n, l) => n + l.formulas.length, 0);
  const download = async () => {
    setPdf('busy');
    try {
      const blocks = guideBlocks(unit.lessons, {
        title: `${t('Guidebook')}: ${t(unit.title)}`,
        subtitle: `${t(course.title)} · ${t('Unit {n}', { n: index + 1 })} · ${t('{l} lessons · {f} formulas', { l: unit.lessons.length, f: formulas })}\n${t(unit.description)}`,
        t,
      });
      const n = await downloadDocPdf(blocks, { page: t('Page {n} of {m}'), site: 'phylingo.vercel.app' }, `PhyLingo guidebook ${unit.id}`, `phylingo-guidebook-${unit.id}.pdf`);
      setPages(n);
      setPdf('done');
    } catch {
      setPdf('error');
    }
  };
  return (
    <div className="page page-narrow guidebook" style={{ maxWidth: 880 }} data-guidebook={unit.id}>
      <Link to={`/?course=${course.id}&unit=${unit.id}`} className="btn btn-ghost btn-sm no-print" style={{ marginBottom: 8, marginLeft: -10 }}>
        <ChevronLeft size={16} /> {t('Back to the path')}
      </Link>
      <header className="guide-hero" style={{ ['--unit' as string]: course.color }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="eyebrow">
            <BookMarked size={14} /> {t('Guidebook')} · {t(course.title)} · {t('Unit {n}', { n: index + 1 })}
          </div>
          <h1>{t(unit.title)}</h1>
          <p className="muted">{t(unit.description)}</p>
          <p className="small muted">{t('{l} lessons · {f} formulas', { l: unit.lessons.length, f: formulas })}</p>
          <div className="row-wrap no-print" style={{ gap: 8, alignItems: 'center' }}>
            <button className="btn btn-primary btn-sm" onClick={() => void download()} disabled={pdf === 'busy'} data-guide-download>
              <Download size={16} /> {pdf === 'busy' ? t('Preparing the PDF…') : t('Download as PDF')}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setPrinting(true)} data-guide-print>
              <Printer size={16} /> {t('Print')}
            </button>
            <span className="tiny muted" role="status" data-guide-pdf-status>
              {pdf === 'done' ? t('Downloaded: {n} pages.', { n: pages }) : pdf === 'error' ? t('The PDF could not be made on this device. Try again, or use a desktop browser.') : ''}
            </span>
          </div>
        </div>
        <div className="guide-piko" aria-hidden="true">
          <Piko size={96} pose="notebook" />
        </div>
      </header>
      <div className="guide-tip">
        <Lightbulb size={18} />
        <span>{t('Read a lesson’s guide before you start it, or come back when a question feels hard. Every lesson is readable here, even the locked ones.')}</span>
      </div>

      <ol className="guide-lessons">
        {unit.lessons.map((lesson, i) => {
          const status = lessonStatus(s, lesson.id);
          const open = printing || openId === lesson.id || (openId === null && i === 0);
          const terms = keyTerms(lesson);
          return (
            <li key={lesson.id} className={`card guide-lesson ${open ? 'open' : ''}`} data-guide-lesson={lesson.id}>
              <button className="guide-lesson-head" aria-expanded={open} onClick={() => setOpenId(open ? '' : lesson.id)}>
                <span className="guide-num">{i + 1}</span>
                <span style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                  <strong style={{ display: 'block' }}>{t(lesson.title)}</strong>
                  <span className="small muted">{t(lesson.tagline)}</span>
                </span>
                {status === 'locked' ? <Lock size={16} className="faint" aria-label={t('Locked')} /> : status === 'completed' || status === 'mastered' ? <span className="badge success">{t('Done')}</span> : null}
                <ChevronDown size={18} style={{ transform: open ? 'rotate(180deg)' : undefined }} />
              </button>
              {open && (
                <div className="guide-body">
                  <section>
                    <h3 className="guide-h">{t('Key ideas')}</h3>
                    {lesson.concepts.map((c) => (
                      <div key={c.heading} className="guide-idea">
                        <strong>{c.heading}</strong>
                        <p>
                          <RichText text={c.body} />
                        </p>
                      </div>
                    ))}
                  </section>
                  {terms.length > 0 && (
                    <section>
                      <h3 className="guide-h">{t('Key words')}</h3>
                      <div className="row-wrap" style={{ gap: 6 }}>
                        {terms.map((k) => (
                          <span key={k} className="chip sm">
                            {k}
                          </span>
                        ))}
                      </div>
                    </section>
                  )}
                  {lesson.formulas.length > 0 && (
                    <section>
                      <h3 className="guide-h">{t('Formulas')}</h3>
                      {lesson.formulas.map((f) => (
                        <div key={f.name} className="guide-formula">
                          <div className="small muted">{f.name}</div>
                          <MathExpr expr={f.expr} className="guide-formula-expr" />
                          <ul className="guide-vars">
                            {f.vars.map((v) => (
                              <li key={v.sym}>
                                <MathExpr expr={v.sym} /> <span className="muted">— <MathText text={v.meaning} /></span> {v.unit && <span className="faint">[{v.unit}]</span>}
                              </li>
                            ))}
                          </ul>
                          {f.note && <p className="small guide-note"><MathText text={f.note} /></p>}
                        </div>
                      ))}
                    </section>
                  )}
                  {lesson.review.length > 0 && (
                    <section>
                      <h3 className="guide-h">
                        <Sparkles size={16} /> {t('Remember')}
                      </h3>
                      <ul className="guide-remember">
                        {lesson.review.map((r) => (
                          <li key={r}>
                            <MathText text={r} />
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {lesson.realWorld && (
                    <p className="guide-real">
                      <strong>{t('In real life')}: </strong>
                      {lesson.realWorld}
                    </p>
                  )}
                  {status !== 'locked' && (
                    <Link to={`/lesson/${lesson.id}`} className="btn btn-primary btn-sm no-print" data-guide-start>
                      <Play size={15} /> {status === 'completed' || status === 'mastered' ? t('Practise this lesson again') : status === 'in-progress' ? t('Continue the lesson') : t('Start the lesson')}
                    </Link>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The guidebook as document blocks, in the same order and wording as the page. */
export function guideBlocks(lessons: Lesson[], o: { title: string; subtitle: string; t: (s: string, v?: Record<string, string | number>) => string }): DocBlock[] {
  const { t } = o;
  const out: DocBlock[] = [{ kind: 'title', text: o.title }, { kind: 'subtitle', text: o.subtitle }];
  lessons.forEach((lesson, i) => {
    out.push({ kind: 'heading', text: `${i + 1}. ${t(lesson.title)}`, sub: t(lesson.tagline) });
    out.push({ kind: 'section', text: t('Key ideas') });
    for (const c of lesson.concepts) out.push({ kind: 'idea', heading: c.heading, body: c.body });
    const terms = keyTerms(lesson);
    if (terms.length) out.push({ kind: 'section', text: t('Key words') }, { kind: 'chips', items: terms });
    if (lesson.formulas.length) {
      out.push({ kind: 'section', text: t('Formulas') });
      for (const f of lesson.formulas) out.push({ kind: 'formula', name: f.name, expr: f.expr, vars: f.vars.map((v) => ({ sym: v.sym, text: `${v.meaning}${v.unit ? ` [${v.unit}]` : ''}` })), note: f.note });
    }
    if (lesson.review.length) out.push({ kind: 'section', text: t('Remember') }, { kind: 'bullets', items: lesson.review });
    if (lesson.realWorld) out.push({ kind: 'para', text: `${t('In real life')}: ${lesson.realWorld}`, italic: true });
  });
  return out;
}
