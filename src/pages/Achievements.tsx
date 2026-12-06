import { formatDate } from '../utils/date';
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { Award, ChevronLeft, Download, FileImage, Flame, Info, Lock, Printer, Share2 } from 'lucide-react';
import type { CertificateRecord, ProgressState } from '../types';
import { ACHIEVEMENTS } from '../data/achievements';
import { actions, useProgress } from '../state/store';
import { CERTIFICATE_DEFS, courseRequirements, currentActiveRun, getCertificate, longestActiveRun, type CertificateDef } from '../state/certificates';
import { drawCertificate, certificatePdf, certificatePng, saveBlob, type CertificateData } from '../services/certificate';
import { Icon } from '../components/Icon';
import { Piko, PikoSays } from '../components/Piko';
import { courseLessons, getCourse } from '../data/curriculum';
import { useT, type TFn } from '../i18n';
import { LeaderboardCertificatesSection } from './LeaderboardCertificates';

const dateText = (iso: string, lang: string) => formatDate(iso, lang);

/** Everything printed on a certificate, in the student's language. */
export function certificateData(s: ProgressState, def: CertificateDef, rec: CertificateRecord, t: TFn): CertificateData {
  const vars = Object.fromEntries(Object.entries(def.vars ?? {}).map(([k, v]) => [k, typeof v === 'string' ? t(v) : v]));
  return {
    title: t(def.title),
    name: (s.profile.fullName || s.profile.displayName || s.profile.username).trim(),
    statement: t(def.statement, vars),
    design: def.group,
    detail:
      rec.score !== undefined
        ? def.courseId && getCourse(def.courseId)
          ? t('Final assessment: {n}% · {l} lessons and {u} unit challenges completed', { n: Math.round(rec.score * 100), l: courseLessons(getCourse(def.courseId)!).length, u: getCourse(def.courseId)!.units.length })
          : t('Final assessment: {n}%', { n: Math.round(rec.score * 100) })
        : undefined,
    date: dateText(rec.issuedAt, s.settings.language),
    serial: rec.serial,
    labels: {
      heading: def.group === 'olympiad' ? t('PhyLingo achievement') : t('Certificate of achievement'),
      awardedTo: t('This certificate is awarded to'),
      issued: t('Issued'),
      certificateId: t('Certificate ID'),
      founder: t('Founder'),
      issuer: t('PhyLingo Learning Platform'),
      tagline: t('Learn physics. Think like an engineer.'),
      disclaimer: t('A platform achievement certificate. It is not an accredited or government-recognised qualification. The record is stored on the learner’s device; online verification is not available.'),
    },
  };
}

const requirementText = (def: CertificateDef, t: TFn) => t(def.requirement, Object.fromEntries(Object.entries(def.vars ?? {}).map(([k, v]) => [k, typeof v === 'string' ? t(v) : v])));

function CertificateCard({ def, s }: { def: CertificateDef; s: ProgressState }) {
  const t = useT();
  const rec = s.certificates[def.id];
  const [cur, target] = def.progress(s, '');
  const req = def.courseId ? courseRequirements(s, def.courseId) : null;
  return (
    <div className={`cert-card ${rec ? 'earned' : 'locked'}`} data-cert={def.id} data-earned={!!rec}>
      <div className="cert-seal" aria-hidden="true">
        {rec ? <Icon name={def.icon} size={24} /> : <Lock size={20} />}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3>{t(def.title)}</h3>
        {rec ? (
          <p className="small muted">
            {t('Issued')} {dateText(rec.issuedAt, s.settings.language)} · <span className="mono">{rec.serial}</span>
          </p>
        ) : (
          <>
            <p className="small muted">{requirementText(def, t)}</p>
            <div className="progress" style={{ height: 6, marginTop: 8 }} aria-label={t('{n} of {total}', { n: cur, total: target })}>
              <div style={{ width: `${Math.min(100, (cur / target) * 100)}%` }} />
            </div>
            <p className="tiny faint" style={{ marginTop: 4 }}>
              {req
                ? `${t('Lessons')} ${req.lessons[0]}/${req.lessons[1]} · ${t('Unit challenges')} ${req.challenges[0]}/${req.challenges[1]} · ${t('Final assessment')}: ${req.passed ? t('passed') : req.final > 0 ? `${Math.round(req.final * 100)}%` : t('not taken')}`
                : t('{n} of {total}', { n: cur, total: target })}
            </p>
          </>
        )}
      </div>
      {rec ? (
        <Link className="btn btn-secondary btn-sm" to={`/certificates/${def.id}`}>
          {t('View')}
        </Link>
      ) : req?.ready && !req.passed ? (
        <Link className="btn btn-primary btn-sm" to={`/course/${def.courseId}/final`}>
          {t('Take the final')}
        </Link>
      ) : null}
    </div>
  );
}

/** /achievements and /certificates — badges and certificates in one place. */
const CERT_SECTIONS = [
  { group: 'mastery', title: 'Course mastery', note: 'Every lesson and unit challenge of a course, and its final assessment passed with 80% or more.' },
  { group: 'experimental', title: 'Experiments and projects', note: 'Laboratory experiments carried through from hypothesis to assessment, and engineering projects.' },
  { group: 'applied', title: 'Applied skills', note: 'Problem solving and steady accuracy, shown in your own answers.' },
  { group: 'olympiad', title: 'Olympiad Prep achievements', note: 'PhyLingo achievements for skills shown in the IPhO-style problems. Olympiad marks you tick yourself against the scheme are your own honest assessment.' },
  { group: 'consistency', title: 'Consistency', note: 'Personal streak milestones: 10, 30, 50, 100, 180 and 365 days of completed lessons.' },
] as const;

export function Achievements({ tab: initial = 'achievements' }: { tab?: 'achievements' | 'certificates' }) {
  const t = useT();
  const s = useProgress();
  const navigate = useNavigate();
  const [name, setName] = useState(s.profile.fullName ?? '');
  const tab = initial;
  const earned = CERTIFICATE_DEFS.filter((d) => s.certificates[d.id]);
  const unlocked = ACHIEVEMENTS.filter((a) => s.achievements[a.id]).length;
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{t('Achievements')}</h1>
          <p className="muted">{t('Badges for what you do, certificates for what you complete.')}</p>
        </div>
      </div>
      <div className="segmented" role="tablist" style={{ marginBottom: 18 }}>
        <button role="tab" aria-selected={tab === 'achievements'} className={tab === 'achievements' ? 'active' : ''} onClick={() => navigate('/achievements')}>
          {t('Achievements')} · {unlocked}/{ACHIEVEMENTS.length}
        </button>
        <button role="tab" aria-selected={tab === 'certificates'} className={tab === 'certificates' ? 'active' : ''} onClick={() => navigate('/certificates')}>
          {t('Certificates')} · {earned.length}/{CERTIFICATE_DEFS.length}
        </button>
      </div>

      {tab === 'achievements' ? (
        <div className="achievement-grid">
          {ACHIEVEMENTS.map((a) => {
            const [cur, target] = a.progress(s);
            const got = s.achievements[a.id];
            return (
              <div key={a.id} className={`card card-tight achievement ${got ? 'unlocked' : 'locked'}`}>
                <div className="stat-icon" style={got ? { color: 'var(--mastered)', background: 'var(--mastered-soft)' } : undefined}>
                  <Icon name={a.icon} size={22} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <strong>{t(a.title)}</strong>
                  <div className="small muted">{t(a.description)}</div>
                  {got ? (
                    <div className="tiny faint">{t('Unlocked {date}', { date: dateText(got, s.settings.language) })}</div>
                  ) : (
                    <div className="progress" style={{ height: 5, marginTop: 6 }} aria-label={t('{n} of {total}', { n: cur, total: target })}>
                      <div style={{ width: `${(cur / target) * 100}%` }} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="stack">
          <div className="card">
            {earned.length ? (
              <PikoSays mood="happy" size={68}>
                <strong>{t('{n} [[certificate|certificates]] earned', { n: earned.length })}</strong>
                <p className="small" style={{ marginTop: 2 }}>
                  {t('Open one to preview it, download it as a PDF, print it or share it.')}
                </p>
              </PikoSays>
            ) : (
              <PikoSays mood="encouraging" size={68}>
                <strong>{t('No certificates yet')}</strong>
                <p className="small" style={{ marginTop: 2 }}>
                  {t('Every certificate below shows exactly what it takes. The first streak certificate needs 10 learning days in a row.')}
                </p>
              </PikoSays>
            )}
          </div>

          <div className="card card-tight">
            <label className="label" htmlFor="cert-name">
              {t('Name on certificates')}
            </label>
            <input
              id="cert-name"
              className="input"
              value={name}
              maxLength={60}
              placeholder={s.profile.username}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => actions.updateProfile({ fullName: name.trim() || undefined })}
            />
            <p className="tiny faint" style={{ marginTop: 6 }}>
              {t('Use your full name as you want it printed. If you leave this empty, your username is used.')}
            </p>
          </div>

          {CERT_SECTIONS.map((sec) => (
            <section key={sec.group} className={`cert-section cert-group-${sec.group}`} aria-labelledby={`cert-${sec.group}`}>
              <h2 id={`cert-${sec.group}`}>{t(sec.title)}</h2>
              <p className="small muted cert-note">{t(sec.note)}</p>
              {sec.group === 'consistency' && (
                <p className="small muted row" style={{ gap: 6 }}>
                  <Flame size={15} /> {t('Current run of learning days: {a} · longest: {b}', { a: currentActiveRun(s), b: longestActiveRun(s) })}
                </p>
              )}
              <div className="cert-list">
                {CERTIFICATE_DEFS.filter((d) => d.group === sec.group).map((d) => (
                  <CertificateCard key={d.id} def={d} s={s} />
                ))}
              </div>
              {sec.group === 'consistency' && (
                <p className="tiny faint row" style={{ gap: 6, alignItems: 'flex-start' }}>
                  <Info size={13} style={{ flex: 'none', marginTop: 2 }} />
                  {t('A streak freeze keeps your streak counter alive, but a frozen day is not a learning day, so it does not count towards these certificates.')}
                </p>
              )}
            </section>
          ))}

          <h2>{t('Leaderboard placements')}</h2>
          <p className="small muted" style={{ marginTop: -8 }}>{t('Top-three finishes on the live leaderboards. They record a competition result, not what you have learned, so they are kept apart from the awards above.')}</p>
          <LeaderboardCertificatesSection />

          <div className="viz-note">
            <strong className="row" style={{ gap: 6 }}>
              <Info size={15} /> {t('What these certificates are')}
            </strong>
            <p className="small" style={{ marginTop: 4 }}>
              {t('They are PhyLingo achievement certificates: a record of what you did on this platform. They are not accredited, government-approved or university-recognised qualifications. Streak and learning certificates are kept in this browser and cannot be checked online. Leaderboard certificates are issued by the PhyLingo server, and anyone with the link can check them.')}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/** /certificates/:id — preview, download, print and share one certificate. */
export function CertificatePage() {
  const t = useT();
  const s = useProgress();
  const { certId = '' } = useParams();
  const def = getCertificate(certId);
  const rec = s.certificates[certId];
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const data = def && rec ? certificateData(s, def, rec, t) : null;
  const signature = data ? JSON.stringify(data) : '';

  useEffect(() => {
    if (!data || !canvas.current) return;
    let cancelled = false;
    setReady(false);
    drawCertificate(canvas.current, data)
      .then(() => !cancelled && setReady(true))
      .catch(() => !cancelled && setMessage(t('The certificate could not be drawn in this browser.')));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);

  if (!def) return <Navigate to="/certificates" replace />;
  if (!rec || !data) {
    return (
      <div className="page page-narrow" style={{ maxWidth: 560 }}>
        <div className="card empty-piko">
          <Piko mood="thinking" size={96} />
          <h2>{t('This certificate is still locked')}</h2>
          <p className="muted">{requirementText(def, t)}</p>
          <Link className="btn btn-primary" to="/certificates">
            {t('See all certificates')}
          </Link>
        </div>
      </div>
    );
  }

  const file = `PhyLingo-${def.id}-${rec.serial}`;
  const run = async (key: string, fn: () => Promise<void>) => {
    if (!canvas.current || !ready) return;
    setBusy(key);
    setMessage(null);
    try {
      await fn();
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setMessage(t('That did not work in this browser. Try downloading the PDF instead.'));
    } finally {
      setBusy(null);
    }
  };
  const share = () =>
    run('share', async () => {
      const png = await certificatePng(canvas.current!);
      const shareFile = new File([png], `${file}.png`, { type: 'image/png' });
      const text = t('I earned the “{title}” certificate on PhyLingo.', { title: data.title });
      if (navigator.canShare?.({ files: [shareFile] })) await navigator.share({ files: [shareFile], title: data.title, text });
      else {
        saveBlob(png, `${file}.png`);
        setMessage(t('This browser cannot share files directly, so the image was downloaded. You can attach it to a message or post.'));
      }
    });

  return (
    <div className="page page-narrow cert-page" style={{ maxWidth: 980 }}>
      <Link to="/certificates" className="back-link no-print">
        <ChevronLeft size={16} /> {t('Certificates')}
      </Link>
      <div className="page-header no-print">
        <div>
          <h1 className="row" style={{ gap: 10 }}>
            <Award size={26} color="var(--mastered)" /> {data.title}
          </h1>
          <p className="muted">
            {t('Issued')} {data.date} · <span className="mono">{rec.serial}</span>
          </p>
        </div>
      </div>
      <div className="cert-frame print-area">
        <canvas ref={canvas} className="cert-canvas" role="img" aria-label={`${data.labels.heading}: ${data.title}. ${data.labels.awardedTo} ${data.name}, ${data.statement}. ${data.labels.issued} ${data.date}. ${data.labels.certificateId} ${data.serial}.`} data-ready={ready} />
      </div>
      <div className="row-wrap no-print" style={{ marginTop: 16, justifyContent: 'center' }}>
        <button className="btn btn-primary" disabled={!ready || !!busy} onClick={() => run('pdf', async () => saveBlob(await certificatePdf(canvas.current!, `${data.title} — ${data.name}`), `${file}.pdf`))}>
          <Download size={17} /> {t('Download PDF')}
        </button>
        <button className="btn btn-secondary" disabled={!ready || !!busy} onClick={() => run('png', async () => saveBlob(await certificatePng(canvas.current!), `${file}.png`))}>
          <FileImage size={17} /> {t('Download image')}
        </button>
        <button className="btn btn-secondary" disabled={!ready} onClick={() => window.print()}>
          <Printer size={17} /> {t('Print')}
        </button>
        <button className="btn btn-secondary" disabled={!ready || !!busy} onClick={share}>
          <Share2 size={17} /> {t('Share')}
        </button>
      </div>
      {message && (
        <p className="small muted no-print" role="status" style={{ textAlign: 'center', marginTop: 10 }}>
          {message}
        </p>
      )}
      <p className="tiny faint no-print" style={{ textAlign: 'center', marginTop: 14 }}>
        {t('The name shown is the one set under Achievements → Certificates. This is a platform achievement certificate, not an accredited qualification, and it cannot be verified online yet.')}
      </p>
    </div>
  );
}
