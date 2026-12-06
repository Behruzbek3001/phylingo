import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CircleHelp, Flag, Inbox, Lightbulb, Mail, Search } from 'lucide-react';
import { translate, useLang, useT } from '../i18n';
import { HELP_ARTICLES, HELP_TOPICS, type HelpArticle, type HelpTopic, type Para } from '../data/helpArticles';
import { SUPPORT_EMAIL } from '../config/support';
import { helpOverrides } from '../services/support';
import { ReportDialog } from '../components/ReportDialog';
import { fold } from '../utils/search';

/** An article as shown: its text in both languages (for search) and in the student's language. */
interface Shown {
  id: string;
  topic: HelpTopic;
  q: { en: string; uz: string };
  a: { en: string[]; uz: string[] };
  link?: HelpArticle['link'];
  keywords: string;
}
/** v7: each language is optional; a missing one keeps the built-in text. */
interface Override {
  id: string;
  en?: { q: string; a: string };
  uz?: { q: string; a: string };
  link?: string;
}

const para = (p: Para, lang: 'en' | 'uz') => (typeof p === 'string' ? translate(lang, p) : translate(lang, p.text, p.params));
export { fold };

export function helpArticles(overrides: Override[] | null): Shown[] {
  const base: Shown[] = HELP_ARTICLES.map((x) => ({
    id: x.id,
    topic: x.topic,
    q: { en: x.q, uz: translate('uz', x.q) },
    a: { en: x.a.map((p) => para(p, 'en')), uz: x.a.map((p) => para(p, 'uz')) },
    link: x.link,
    keywords: x.keywords ?? '',
  }));
  for (const o of overrides ?? []) {
    if (!o?.id || !(o.en?.q || o.uz?.q)) continue;
    const split = (s: string) => s.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    const i = base.findIndex((b) => b.id === o.id);
    const old = i >= 0 ? base[i] : undefined;
    // Each language comes from its own override, else the built-in text, else the other language.
    const enQ = o.en?.q || old?.q.en || o.uz!.q;
    const uzQ = o.uz?.q || old?.q.uz || enQ;
    const enA = o.en?.q ? split(o.en.a) : old?.a.en ?? split(o.uz!.a);
    const uzA = o.uz?.q ? split(o.uz.a) : old?.a.uz ?? enA;
    const next: Shown = {
      id: o.id,
      topic: i >= 0 ? base[i].topic : 'support',
      q: { en: enQ, uz: uzQ },
      a: { en: enA, uz: uzA },
      link: o.link ? { to: o.link, label: 'Open' } : i >= 0 ? base[i].link : undefined,
      keywords: i >= 0 ? base[i].keywords : '',
    };
    if (i >= 0) base[i] = next;
    else base.push(next);
  }
  return base;
}

/** Search in both languages at once, so "tezlik", "jon" or "hearts" all find the right article. */
export function searchHelp(list: Shown[], query: string): Shown[] {
  const words = fold(query).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return list;
  const scored = list.map((x) => {
    const title = fold(`${x.q.en} ${x.q.uz} ${x.keywords}`);
    const body = fold([...x.a.en, ...x.a.uz].join(' '));
    let score = 0;
    for (const w of words) score += title.includes(w) ? 3 : body.includes(w) ? 1 : 0;
    return { x, score, all: words.every((w) => title.includes(w) || body.includes(w)) };
  });
  return scored.filter((s) => s.all).sort((a, b) => b.score - a.score).map((s) => s.x);
}

/** The three support destinations, shown at the top of each. */
export function HelpTabs() {
  const t = useT();
  return (
    <nav className="help-tabs" aria-label={t('Help')}>
      <NavLink to="/help" end>
        <CircleHelp size={16} /> {t('Help Center')}
      </NavLink>
      <NavLink to="/help/suggest">
        <Lightbulb size={16} /> {t('Suggestions')}
      </NavLink>
      <NavLink to="/help/reports">
        <Inbox size={16} /> {t('My reports')}
      </NavLink>
    </nav>
  );
}

/** /help — searchable English and Uzbek articles, by topic, with a way to report a problem. */
export function Help() {
  const t = useT();
  const lang = useLang();
  const { hash } = useLocation();
  const [overrides, setOverrides] = useState<Override[] | null>(null);
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<HelpTopic | 'all'>('all');
  const [report, setReport] = useState(false);
  useEffect(() => {
    void helpOverrides()
      .then((a) => setOverrides(Array.isArray(a) ? (a as Override[]) : null))
      .catch(() => undefined);
  }, []);
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
  }, [hash]);
  const all = useMemo(() => helpArticles(overrides), [overrides]);
  const found = searchHelp(all, query).filter((x) => topic === 'all' || x.topic === topic || !!query.trim());
  const L = lang === 'uz' ? 'uz' : 'en';

  return (
    <div className="page help-page" style={{ maxWidth: 780 }}>
      <h1 className="row" style={{ gap: 10 }}>
        <CircleHelp size={28} /> {t('Help Center')}
      </h1>
      <HelpTabs />
      <label className="help-search">
        <Search size={18} aria-hidden="true" />
        <span className="sr-only">{t('Search help')}</span>
        <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('Search help, for example “hearts” or “doʻst”')} />
      </label>
      {!query.trim() && (
        <div className="chip-row help-topics" role="group" aria-label={t('Topics')}>
          <button className={`chip ${topic === 'all' ? 'active' : ''}`} aria-pressed={topic === 'all'} onClick={() => setTopic('all')}>
            {t('All')}
          </button>
          {HELP_TOPICS.map((x) => (
            <button key={x.id} className={`chip ${topic === x.id ? 'active' : ''}`} aria-pressed={topic === x.id} onClick={() => setTopic(x.id)}>
              {t(x.label)}
            </button>
          ))}
        </div>
      )}
      <p className="small muted" aria-live="polite">
        {query.trim() ? t(found.length === 1 ? '{n} article found' : '{n} articles found', { n: found.length }) : ''}
      </p>
      <div className="stack">
        {found.map((f) => (
          <details key={f.id} id={f.id} className="card faq" open={hash === `#${f.id}` || (!!query.trim() && found.length <= 2)}>
            <summary>{f.q[L]}</summary>
            {f.a[L].map((p) => (
              <p key={p} className="small">
                {p}
              </p>
            ))}
            {f.link && (
              <Link className="btn btn-secondary btn-sm" to={f.link.to}>
                {t(f.link.label)}
              </Link>
            )}
          </details>
        ))}
        {!found.length && <p className="muted">{t('Nothing matches that. Try another word, or report the problem below and we will help.')}</p>}
      </div>

      <section className="card help-contact" aria-labelledby="help-contact">
        <h2 id="help-contact">{t('Still need help?')}</h2>
        <p className="small">{t('Send a report from inside PhyLingo. You get a reference and can follow the reply under My reports.')}</p>
        <div className="row-wrap">
          <button className="btn btn-primary" onClick={() => setReport(true)}>
            <Flag size={16} /> {t('Report a problem')}
          </button>
          <Link className="btn btn-secondary" to="/help/suggest">
            <Lightbulb size={16} /> {t('Suggest an idea')}
          </Link>
          {SUPPORT_EMAIL && (
            <a className="btn btn-ghost" href={`mailto:${SUPPORT_EMAIL}`}>
              <Mail size={16} /> {SUPPORT_EMAIL}
            </a>
          )}
        </div>
      </section>
      {report && <ReportDialog type="general" onClose={() => setReport(false)} />}
      <p className="small muted" style={{ marginTop: 16 }}>
        <Link to="/settings">{t('Back to Settings')}</Link> · <Link to="/credits">{t('Image credits')}</Link>
      </p>
    </div>
  );
}
