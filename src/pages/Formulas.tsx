import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { BookOpen, ChevronLeft, Download, FlaskConical, Search, Star } from 'lucide-react';
import { downloadFormulaPdf } from '../services/formulaPdf';
import { FORMULAS, FORMULA_CATEGORIES, formulaSlug, fromSlug, getFormula, type FormulaRecord } from '../data/formulas';
import { getExperiment } from '../lab/experiments';
import { actions, useProgress } from '../state/store';
import { useT } from '../i18n';
import { MathExpr, MathText } from '../components/MathText';

function FormulaRow({ f, fav }: { f: FormulaRecord; fav: boolean }) {
  const t = useT();
  return (
    <Link to={`/formulas/${formulaSlug(f.id)}`} className="formula-row">
      <MathExpr expr={f.expr} className="formula-row-expr" />
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ fontWeight: 700, display: 'block' }}>{f.name}</span>
        <span className="small muted">
          {t(f.category)} · {t(f.lessonTitle)}
        </span>
      </span>
      {fav && <Star size={16} fill="var(--xp)" color="var(--xp)" aria-label={t('Favourite')} />}
    </Link>
  );
}

function DownloadSheet({ list, filtered }: { list: FormulaRecord[]; filtered: boolean }) {
  const t = useT();
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');
  const [pages, setPages] = useState(0);
  const go = async () => {
    setState('busy');
    try {
      const n = await downloadFormulaPdf(
        list,
        {
          title: t('PhyLingo formula sheet'),
          subtitle: t('{n} formulas with their meaning, SI units and when they are valid.', { n: list.length }),
          variables: t('Variables and SI units'),
          valid: t('When it is valid'),
          page: t('Page {n} of {m}'),
          category: (c) => t(c),
          lesson: (x) => t(x),
        },
        filtered ? 'phylingo-formulas-selection.pdf' : 'phylingo-formulas.pdf',
      );
      setPages(n);
      setState('done');
    } catch {
      setState('error');
    }
  };
  return (
    <div className="formula-download" data-formula-download>
      <button className="btn btn-primary" onClick={go} disabled={!list.length || state === 'busy'} data-download-pdf>
        <Download size={18} /> {state === 'busy' ? t('Preparing the PDF…') : filtered ? t('Download these {n} as PDF', { n: list.length }) : t('Download all as PDF')}
      </button>
      <span className="small muted" role="status">
        {state === 'done' ? t('Downloaded: {n} pages.', { n: pages }) : state === 'error' ? t('The PDF could not be made on this device. Try again, or use a desktop browser.') : t('Works offline and prints on A4.')}
      </span>
    </div>
  );
}

export function Formulas() {
  const t = useT();
  const s = useProgress();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [onlyFav, setOnlyFav] = useState(false);
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((f) => {
      if (category !== 'all' && f.category !== category) return false;
      if (onlyFav && !s.formulaFavorites.includes(f.id)) return false;
      if (!q) return true;
      return [f.name, f.expr, f.category, t(f.category), f.lessonTitle, f.meaning, ...f.vars.map((v) => `${v.sym} ${v.meaning}`)].join(' ').toLowerCase().includes(q);
    });
  }, [query, category, onlyFav, s.formulaFavorites, t]);
  const recent = s.formulaRecent.map(getFormula).filter((f): f is FormulaRecord => !!f).slice(0, 4);
  const used = FORMULA_CATEGORIES.filter((c) => FORMULAS.some((f) => f.category === c));

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{t('Formula Library')}</h1>
          <p className="muted">{t('{n} formulas from your lessons, each with its meaning, units, limits and a worked example.', { n: FORMULAS.length })}</p>
        </div>
        <DownloadSheet list={list} filtered={!!query.trim() || category !== 'all' || onlyFav} />
      </div>

      <div className="card filters">
        <div className="search-field">
          <Search size={18} />
          <input className="input" type="search" placeholder={t('Search by name, symbol or topic — try “energy” or “λ”')} value={query} onChange={(e) => setQuery(e.target.value)} aria-label={t('Search formulas')} />
        </div>
        <div className="row-wrap">
          <button className={`chip ${category === 'all' ? 'active' : ''}`} onClick={() => setCategory('all')}>
            {t('All')}
          </button>
          {used.map((c) => (
            <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {t(c)}
            </button>
          ))}
          <button className={`chip ${onlyFav ? 'active' : ''}`} aria-pressed={onlyFav} onClick={() => setOnlyFav(!onlyFav)}>
            <Star size={14} /> {t('Favourites')} <span className="faint">{s.formulaFavorites.length}</span>
          </button>
        </div>
      </div>

      {!query && category === 'all' && !onlyFav && recent.length > 0 && (
        <section style={{ marginTop: 20 }}>
          <h3 style={{ marginBottom: 8 }}>{t('Recently viewed')}</h3>
          <div className="card card-tight formula-list">
            {recent.map((f) => (
              <FormulaRow key={f.id} f={f} fav={s.formulaFavorites.includes(f.id)} />
            ))}
          </div>
        </section>
      )}

      <section style={{ marginTop: 20 }}>
        <h3 style={{ marginBottom: 8 }}>{t('{n} [[formula|formulas]]', { n: list.length })}</h3>
        {list.length ? (
          <div className="card card-tight formula-list">
            {list.map((f) => (
              <FormulaRow key={f.id} f={f} fav={s.formulaFavorites.includes(f.id)} />
            ))}
          </div>
        ) : (
          <div className="card empty">
            <Search size={32} />
            <p>{onlyFav && !s.formulaFavorites.length ? t('You have no favourite formulas yet. Open a formula and tap the star.') : t('No formulas match your search.')}</p>
          </div>
        )}
      </section>
    </div>
  );
}

export function FormulaDetail() {
  const { slug = '' } = useParams();
  const f = getFormula(fromSlug(slug));
  const t = useT();
  const s = useProgress();
  useEffect(() => {
    if (f) actions.viewFormula(f.id);
  }, [f]);
  if (!f) return <Navigate to="/formulas" replace />;
  const fav = s.formulaFavorites.includes(f.id);
  const sim = f.simId ? getExperiment(f.simId) : undefined;
  const related = FORMULAS.filter((x) => x.category === f.category && x.id !== f.id).slice(0, 4);
  return (
    <div className="page page-narrow" style={{ maxWidth: 860 }}>
      <Link to="/formulas" className="btn btn-ghost btn-sm" style={{ marginBottom: 8, marginLeft: -10 }}>
        <ChevronLeft size={16} /> {t('Formula Library')}
      </Link>
      <div className="card stack">
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <span className="badge primary">{t(f.category)}</span>
            <h1 style={{ marginTop: 8 }}>{f.name}</h1>
          </div>
          <button className={`btn btn-sm ${fav ? 'btn-primary' : 'btn-secondary'}`} aria-pressed={fav} onClick={() => actions.toggleFavoriteFormula(f.id)}>
            <Star size={16} fill={fav ? 'currentColor' : 'none'} /> {fav ? t('Favourite') : t('Add to favourites')}
          </button>
        </div>
        <div className="formula-expr"><MathExpr expr={f.expr} meanings={Object.fromEntries(f.vars.map((v) => [v.sym, v.meaning]))} /></div>
        <div>
          <div className="eyebrow">{t('What it means')}</div>
          <p><MathText text={f.meaning} /></p>
        </div>
        <div>
          <div className="eyebrow" style={{ marginBottom: 6 }}>
            {t('Variables and SI units')}
          </div>
          <table className="var-table">
            <tbody>
              {f.vars.map((v) => (
                <tr key={v.sym}>
                  <td className="var-sym"><MathExpr expr={v.sym} /></td>
                  <td><MathText text={v.meaning} /></td>
                  <td className="faint var-unit">{v.unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {f.valid && (
          <div className="viz-note warn">
            <strong>{t('When it is valid')}: </strong>
            <MathText text={f.valid} />
          </div>
        )}
        {f.example.steps.length > 0 && (
          <div>
            <div className="eyebrow" style={{ marginBottom: 6 }}>
              {t('Worked example')}
            </div>
            <div className="worked">
              {f.example.problem && <p style={{ fontWeight: 600 }}><MathText text={f.example.problem} /></p>}
              <ol className="solution-steps">
                {f.example.steps.map((x) => (
                  <li key={x}>
                    <MathText text={x} />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>

      <div className="grid-2" style={{ marginTop: 16 }}>
        <Link to={`/lesson/${f.lessonId}`} className="card interactive row">
          <span className="rec-icon" style={{ background: `color-mix(in srgb, ${f.color} 15%, transparent)`, color: f.color }}>
            <BookOpen size={18} />
          </span>
          <span>
            <span className="eyebrow">{t('Related lesson')}</span>
            <strong style={{ display: 'block' }}>{t(f.lessonTitle)}</strong>
            <span className="small muted">{t(f.courseTitle)}</span>
          </span>
        </Link>
        {sim ? (
          <Link to={`/lab/${sim.id}`} className="card interactive row">
            <span className="rec-icon rec-simulation">
              <FlaskConical size={18} />
            </span>
            <span>
              <span className="eyebrow">{t('Related experiment')}</span>
              <strong style={{ display: 'block' }}>{t(sim.title)}</strong>
              <span className="small muted">{t(sim.category)}</span>
            </span>
          </Link>
        ) : (
          <div className="card row muted small">{t('No laboratory experiment covers this formula yet.')}</div>
        )}
      </div>

      {related.length > 0 && (
        <section style={{ marginTop: 20 }}>
          <h3 style={{ marginBottom: 8 }}>{t('More in {category}', { category: t(f.category) })}</h3>
          <div className="card card-tight formula-list">
            {related.map((x) => (
              <FormulaRow key={x.id} f={x} fav={s.formulaFavorites.includes(x.id)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
