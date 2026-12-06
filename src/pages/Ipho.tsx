import { useMemo, useState } from 'react';
import { getLang } from '../i18n/lang';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, ExternalLink, FileArchive, FlaskConical, Lock, NotebookPen, ScrollText } from 'lucide-react';
import { useLang, useT } from '../i18n';
import { actions, useProgress } from '../state/store';
import { IPHO_PAPERS, IPHO_SOURCES, getIphoPaper, iphoParts, type IphoPaper } from '../data/ipho';
import { OLY_TOPICS } from '../data/olympiad';
import { formatDate } from '../utils/date';
import { TopicPhoto } from '../components/TopicPhoto';
import { ARCHIVE_SUMMARY, IPHO_ARCHIVE, type ArchiveFile } from '../data/iphoArchive';
import { IPHO_BOOKLET_2016, IPHO_CHECKS, IPHO_HAS_SCHEME, IPHO_PAGES, gradeIpho } from '../data/iphoChecks';
import type { OlyPartAttempt, ProgressState } from '../types';

const attempted = (s: ProgressState, paper: IphoPaper) => Object.values(s.olympiad.attempts[paper.id]?.parts ?? {}).some((a) => !!(a.work?.trim() || a.final?.trim()));
/** Points for parts whose checked final answer is correct (only parts with an official checkable result). */
const gradedScore = (s: ProgressState, paper: IphoPaper) => iphoParts(paper).reduce((a, p) => a + (IPHO_CHECKS[paper.id]?.[p.id] && s.olympiad.attempts[paper.id]?.parts[p.id]?.correct ? p.points : 0), 0);
const fmtPts = (n: number) => String(Math.round(n * 10) / 10);

/** The first thing in Olympiad Prep: real IPhO papers, by year, topic and exam type. */
/** v11: 1st, 2nd, 3rd, 4th … 11th, 12th, 13th … 21st, 41st, 42nd, 43rd (English; Uzbek uses "41-"). */
export function ordinal(n: number, lang = getLang()) {
  if (lang === 'uz') return `${n}-`;
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  return `${n}${['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`;
}

export function IphoCatalogue() {
  const t = useT();
  const lang = useLang();
  const s = useProgress();
  const [year, setYear] = useState<number | 0>(0);
  const [topic, setTopic] = useState<string>('all');
  const [exam, setExam] = useState<string>('all');
  const years = [...new Set(IPHO_PAPERS.map((p) => p.year))].sort((a, b) => b - a);
  const list = IPHO_PAPERS.filter((p) => (!year || p.year === year) && (topic === 'all' || p.topics.includes(topic as never)) && (exam === 'all' || p.exam === exam));
  return (
    <section className="ipho-catalogue" aria-labelledby="ipho-title">
      <div className="row-wrap" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h2 id="ipho-title" className="section-title" style={{ margin: 0 }}>
          {t('IPhO past papers')}
        </h2>
        <span className="tiny muted">{t('Official papers of the International Physics Olympiad, with their sources')}</span>
      </div>
      <div className="row-wrap oly-filters">
        <select className="input" value={year} onChange={(e) => setYear(Number(e.target.value))} aria-label={t('Year')}>
          <option value={0}>{t('All years')}</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        <select className="input" value={topic} onChange={(e) => setTopic(e.target.value)} aria-label={t('Topic')}>
          <option value="all">{t('All topics')}</option>
          {OLY_TOPICS.map((x) => (
            <option key={x.id} value={x.id}>
              {t(x.label)}
            </option>
          ))}
        </select>
        <select className="input" value={exam} onChange={(e) => setExam(e.target.value)} aria-label={t('Exam type')}>
          <option value="all">{t('Theory and experimental')}</option>
          <option value="theory">{t('Theory')}</option>
          <option value="experimental">{t('Experimental')}</option>
        </select>
      </div>
      {years
        .filter((y) => list.some((p) => p.year === y))
        .map((y) => {
          const first = IPHO_PAPERS.find((p) => p.year === y)!;
          return (
            <div key={y} className="stack-sm">
              <h3 className="ipho-year">
                {t('{nth} IPhO · {place} · {year}', { nth: ordinal(first.edition), place: t(first.host), year: y })}
              </h3>
              <div className="oly-list">
                {list
                  .filter((p) => p.year === y)
                  .map((p) => (
                    <Link key={p.id} to={`/practice/olympiad/ipho/${p.id}`} className="card oly-card ipho-card" data-ipho={p.id}>
                      <div className="row-wrap" style={{ gap: 6 }}>
                        <span className="badge primary">{t('Official IPhO paper')}</span>
                        <span className={`badge ${p.exam === 'experimental' ? 'info' : ''}`}>
                          {p.exam === 'experimental' ? <FlaskConical size={12} /> : <ScrollText size={12} />} {p.code} · {t(p.exam === 'experimental' ? 'Experimental' : 'Theory')}
                        </span>
                      </div>
                      <h3>{t(p.title)}</h3>
                      <div className="small muted row-wrap" style={{ gap: 10 }}>
                        <span className="row" style={{ gap: 4 }}>
                          <CalendarDays size={14} /> {formatDate(p.date, lang)}
                        </span>
                        <span>{t('{n} points', { n: p.points })}</span>
                        <span>{t('{n} parts', { n: iphoParts(p).length })}</span>
                        {IPHO_CHECKS[p.id] ? <span className="badge success">{t('Auto-checked final answers')}</span> : <span className="badge">{t('Official paper to read')}</span>}
                        {attempted(s, p) && IPHO_CHECKS[p.id] && <span>{t('Final answers correct: {a} pt', { a: fmtPts(gradedScore(s, p)) })}</span>}
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          );
        })}
      {!list.length && <p className="muted">{t('No papers match these filters.')}</p>}
    </section>
  );
}

/** /practice/olympiad/ipho/:paperId — v7: the official paper beside a workspace; final answers checked automatically where the official solution allows. */
export function IphoPaperPage() {
  const { paperId = '' } = useParams();
  const t = useT();
  const lang = useLang();
  const s = useProgress();
  const paper = getIphoPaper(paperId);
  if (!paper) {
    return (
      <div className="page">
        <p>{t('This paper is not in the catalogue.')}</p>
        <Link to="/practice/olympiad">{t('Back to Olympiad Prep')}</Link>
      </div>
    );
  }
  const src = IPHO_SOURCES[paper.year];
  const tried = attempted(s, paper);
  const checks = IPHO_CHECKS[paper.id] ?? {};
  const checkable = iphoParts(paper).filter((x) => checks[x.id]);
  const score = gradedScore(s, paper);
  return (
    <div className="page olympiad ipho-paper" data-ipho-paper={paper.id}>
      <Link to="/practice/olympiad" className="small row" style={{ gap: 6 }}>
        <ArrowLeft size={16} /> {t('Back to Olympiad Prep')}
      </Link>
      <div className="row-wrap" style={{ gap: 6, marginTop: 10 }}>
        <span className="badge primary">{t('Official IPhO paper')}</span>
        <span className="badge">{t('{nth} IPhO · {place} · {year}', { nth: ordinal(paper.edition), place: t(paper.host), year: paper.year })}</span>
      </div>
      <h1 style={{ marginTop: 8 }}>
        {paper.code}: {t(paper.title)}
      </h1>
      <p className="muted">
        {t(paper.exam === 'experimental' ? 'Experimental examination' : 'Theoretical examination')} · {formatDate(paper.date, lang)} · {t('{n} points', { n: paper.points })}
      </p>
      <TopicPhoto paperId={paper.id} compact />
      <div className="card stack-sm ipho-source" data-grading={checkable.length ? 'auto' : 'none'}>
        <strong>{t('How this paper is checked')}</strong>
        {checkable.length ? (
          <p className="small" style={{ margin: 0 }} data-ipho-score>
            {t('{n} of {m} parts have an official final result that PhyLingo checks automatically (value, unit and significant figures, or an equivalent expression). Final answers correct: {a} of {b} points.', { n: checkable.length, m: iphoParts(paper).length, a: fmtPts(score), b: fmtPts(checkable.reduce((x, p) => x + p.points, 0)) })}
          </p>
        ) : IPHO_HAS_SCHEME.has(paper.id) ? (
          <p className="small" style={{ margin: 0 }} data-ipho-scheme-only>
            {t('The official marking scheme for this paper is in the archive (linked after you save an attempt), but its answers are mostly graphs and derivations that PhyLingo does not check automatically yet.')}
          </p>
        ) : (
          <p className="small" style={{ margin: 0 }} data-ipho-noscheme>
            {t('The official archive has no solution for this paper, so PhyLingo cannot check it and does not invent a marking scheme. Save your working and compare it with your teacher or national team.')}
          </p>
        )}
        <p className="tiny muted" style={{ margin: 0 }}>
          {t('Only the final result is checked; the official scheme also gives points for steps. Parts without a checkable final result are not scored here, and you never mark yourself.')}
        </p>
        {src.statementsInArchive ? null : tried ? (
          <a className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} href={src.archive.url} target="_blank" rel="noopener noreferrer" data-archive-link>
            <FileArchive size={16} /> {t('Official answer sheets and marking schemes (ZIP, ipho-new.org)')}
          </a>
        ) : (
          <p className="small muted row" style={{ gap: 6, margin: 0 }} data-archive-locked>
            <Lock size={14} /> {t('The official marking schemes contain the solutions. The link appears after you save an attempt at any part.')}
          </p>
        )}
      </div>
      <div className="ipho-layout">
        <PaperViewer paper={paper} />
        <div className="ipho-work">
          <p className="small muted">{t('Your work is saved on this device as you go. Write your reasoning in each part; the final answer goes in its own box.')}</p>
          {paper.sections.map((sec) => (
            <section key={sec.id} className="stack-sm ipho-section">
              <h2 className="section-title">
                {t('Part {id}', { id: sec.id })}. {t(sec.title)} <span className="small muted">({t('{n} points', { n: sec.points })})</span>
              </h2>
              {sec.parts.map((part) => (
                <PartWorkspace key={part.id} paper={paper} partId={part.id} points={part.points} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The official English paper, page by page (problem pages first; general instructions and data on request). */
function PaperViewer({ paper }: { paper: IphoPaper }) {
  const t = useT();
  const pages = IPHO_PAGES[paper.id];
  const [general, setGeneral] = useState(false);
  if (!pages) return null;
  const list = general ? pages.general : pages.problem;
  return (
    <aside className="ipho-viewer card" aria-label={t('The official paper')} data-paper-viewer>
      <div className="row-wrap" style={{ justifyContent: 'space-between', gap: 8 }}>
        <strong>{t('The official paper')}</strong>
        <div className="segmented">
          <button className={!general ? 'active' : ''} onClick={() => setGeneral(false)}>
            {t('Problem')}
          </button>
          <button className={general ? 'active' : ''} onClick={() => setGeneral(true)}>
            {t('Instructions and data')}
          </button>
        </div>
      </div>
      <div className="ipho-pages">
        {list.map((n) => (
          <img key={n} src={`/ipho/${paper.year}/p${n}.webp`} alt={t('Page {n} of the official IPhO {year} exam booklet', { n, year: paper.year })} width={1000} height={1414} loading="lazy" decoding="async" />
        ))}
      </div>
      <p className="tiny muted" style={{ margin: 0 }}>
        {t('Official English text from the IPhO {year} exam booklet published by the organisers.', { year: paper.year })}{' '}
        <a href={IPHO_BOOKLET_2016} target="_blank" rel="noopener noreferrer">
          {t('Open the PDF')} <ExternalLink size={11} />
        </a>
      </p>
    </aside>
  );
}

function PartWorkspace({ paper, partId, points }: { paper: IphoPaper; partId: string; points: number }) {
  const t = useT();
  const s = useProgress();
  const a: Partial<OlyPartAttempt> = s.olympiad.attempts[paper.id]?.parts[partId] ?? {};
  const check = IPHO_CHECKS[paper.id]?.[partId];
  const [work, setWork] = useState(a.work ?? '');
  const [final, setFinal] = useState(a.final ?? '');
  const [note, setNote] = useState('');
  const dirty = work !== (a.work ?? '') || final !== (a.final ?? '');
  const save = (patch: Partial<OlyPartAttempt>) => actions.olympiadPart(paper.id, partId, patch);
  const saved = !!(a.work?.trim() || a.final?.trim());
  const ids = useMemo(() => ({ work: `w-${paper.id}-${partId}`, final: `f-${paper.id}-${partId}` }), [paper.id, partId]);
  const tries = a.tries ?? [];
  const checked = tries.length > 0;
  const runCheck = () => {
    if (!check) return;
    const r = gradeIpho(check, final);
    if (r.status === 'unreadable') {
      setNote(r.note ? t(r.note) : t('PhyLingo could not read that answer.'));
      return;
    }
    setNote('');
    save({ work, final, tries: [...tries, final], correct: r.status === 'correct' });
  };
  return (
    <div className="card stack-sm ipho-part" data-part={partId} data-saved={saved} data-result={checked ? (a.correct ? 'correct' : 'wrong') : 'none'}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>
          <NotebookPen size={15} /> {partId}
        </strong>
        <span className="small muted">{t('{n} pt', { n: points })}</span>
      </div>
      <label className="small" htmlFor={ids.work}>
        {t('Working')}
      </label>
      <textarea id={ids.work} className="input" rows={3} value={work} onChange={(e) => setWork(e.target.value)} onBlur={() => dirty && save({ work, final })} />
      <label className="small" htmlFor={ids.final}>
        {t('Final answer')}
        {check?.kind === 'expr' && <span className="tiny muted"> · {t(check.format)}</span>}
        {check?.kind === 'number' && <span className="tiny muted"> · {check.unit ? t('a number with its unit in {u}, a prefix is fine (e.g. 4.2 k{u})', { u: check.unit }) : t('a number; powers of ten as 1.2e-5 or 1.2·10^-5')}</span>}
      </label>
      <div className="row-wrap" style={{ alignItems: 'center' }}>
        <input id={ids.final} className="input" style={{ flex: '1 1 200px' }} value={final} onChange={(e) => setFinal(e.target.value)} onBlur={() => dirty && save({ work, final })} />
        {check ? (
          <button className="btn btn-primary btn-sm" disabled={!final.trim()} onClick={runCheck} data-check-part>
            {t('Check final answer')}
          </button>
        ) : (
          <button className="btn btn-secondary btn-sm" disabled={!dirty || !(work.trim() || final.trim())} onClick={() => save({ work, final })}>
            {t('Save attempt')}
          </button>
        )}
      </div>
      {note && (
        <p className="small" role="alert" style={{ margin: 0, color: 'var(--danger)' }}>
          {note}
        </p>
      )}
      {check && checked && (
        <p className={`small ipho-verdict ${a.correct ? 'ok' : 'bad'}`} role="status" style={{ margin: 0 }} data-verdict>
          {a.correct ? t('Correct final answer · {n} pt', { n: points }) : t('Not the official final result yet. Check your working and try again.')}
        </p>
      )}
      {check && checked && !a.revealed && (
        <button className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => save({ revealed: true })} data-reveal>
          {t('Show the official final answer')}
        </button>
      )}
      {check && a.revealed && (
        <p className="small ipho-official" style={{ margin: 0 }} data-official>
          <strong>{t('Official answer')}:</strong> <span className="mono">{check.official}</span>
        </p>
      )}
      {!check && saved && <p className="tiny muted" style={{ margin: 0 }}>{t('Not checked automatically: compare with the official marking scheme.')}</p>}
    </div>
  );
}

/** v7: every IPhO year 1967–2026, what PhyLingo has for it, the linked sources and why a year is missing. */
export function IphoArchive() {
  const t = useT();
  const decades = [1960, 1970, 1980, 1990, 2000, 2010, 2020];
  const KIND: Record<ArchiveFile['kind'], string> = {
    'theory-problem': 'Theory problems',
    'theory-solution': 'Theory solutions',
    'experiment-problem': 'Experimental problems',
    'experiment-solution': 'Experimental solutions',
  };
  return (
    <section className="ipho-archive" aria-labelledby="ipho-archive-title" data-ipho-archive>
      <h2 id="ipho-archive-title" className="section-title">
        {t('IPhO archive 1967–2026')}
      </h2>
      <p className="small muted">
        {t('{held} olympiads in {years} years. Readable in PhyLingo with automatic checking: {inApp} year. Problems and solutions linked: {linked} years. Every other year says why it is missing.', { held: ARCHIVE_SUMMARY.held, years: ARCHIVE_SUMMARY.years, inApp: ARCHIVE_SUMMARY.inApp, linked: ARCHIVE_SUMMARY.linked })}
      </p>
      {decades.map((d) => (
        <details key={d} className="card ipho-decade" open={d === 2010}>
          <summary>{t('{a}–{b}', { a: d, b: Math.min(d + 9, 2026) })}</summary>
          <ul className="ipho-years">
            {IPHO_ARCHIVE.filter((y) => y.year >= d && y.year <= d + 9).map((y) => (
              <li key={y.year} data-archive-year={y.year} data-status={y.inApp.length ? 'in-app' : y.files.length ? 'linked' : y.status === 'held' || y.status === 'online' ? 'missing' : y.status}>
                <strong>{y.year}</strong>{' '}
                {y.edition ? (
                  <span>
                    {t('{nth} IPhO · {place}', { nth: ordinal(y.edition), place: t(y.host ?? '') })}
                  </span>
                ) : (
                  <span className="muted">{t(y.gap ?? '')}</span>
                )}
                {y.inApp.length > 0 && (
                  <span className="badge success" style={{ marginLeft: 6 }}>
                    {t('In PhyLingo: {n} papers', { n: y.inApp.length })}
                  </span>
                )}
                {y.files.length > 0 && (
                  <span className="ipho-files">
                    {y.files.map((f, i) => (
                      <a key={i} href={f.url} target="_blank" rel="noopener noreferrer" className="tiny">
                        {t(KIND[f.kind])} ({f.lang === 'en' ? t('English') : t('Japanese')}) <ExternalLink size={10} />
                      </a>
                    ))}
                  </span>
                )}
                {/* v11: a plain note for students instead of the internal review note. */}
                {y.edition && !y.inApp.length && (
                  <span className="tiny muted ipho-gap">
                    {y.files.length && y.files.every((f) => f.lang !== 'en')
                      ? t('Only Japanese translations are linked for this year. The official English papers are on')
                      : !y.files.length
                        ? t('Not in PhyLingo yet. The official papers are on')
                        : null}{' '}
                    {(!y.files.length || y.files.every((f) => f.lang !== 'en')) && (
                      <a href="https://www.ipho-new.org/" target="_blank" rel="noopener noreferrer">
                        ipho-new.org <ExternalLink size={10} />
                      </a>
                    )}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </details>
      ))}
      <p className="tiny muted">{t('Sources: JPhO archive (jpho.jp), ipho-new.org and the IPhO 2016 organisers. Linked PDFs open on their own sites.')}</p>
    </section>
  );
}
