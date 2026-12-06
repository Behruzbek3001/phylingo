import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, Crown, Download, FileImage, Printer, ShieldCheck } from 'lucide-react';
import { session } from '../state/store';
import { fetchMyCertificates, liveToken, verifyLeaderboardCertificate, type LeaderboardCertificate } from '../services/liveApi';
import { useLiveStatus } from '../components/LiveLeague';
import { certificatePdf, certificatePng, drawCertificate, saveBlob, type CertificateData } from '../services/certificate';
import { periodLabel } from '../utils/periods';
import { MONTHS, formatDate } from '../utils/date';
import { Piko } from '../components/Piko';
import { useLang, useT, type TFn } from '../i18n';

const PLACE = ['', '1st place', '2nd place', '3rd place'];
const BOARD = { week: 'PhyLingo Weekly Leaderboard', month: 'PhyLingo Monthly Leaderboard', year: 'PhyLingo Yearly Leaderboard' } as const;

/** Everything printed on a leaderboard certificate. The facts come from the server, not from this device. */
export function leaderboardCertificateData(c: LeaderboardCertificate, lang: string, t: TFn, origin: string): CertificateData {
  const period = periodLabel(c, lang, MONTHS) + (c.type === 'week' ? ` ${new Date(c.start + 5 * 3_600_000).getUTCFullYear()}` : '');
  return {
    title: t(BOARD[c.type]),
    name: c.name,
    statement: t('{place} · {period}', { place: t(PLACE[c.rank]), period }),
    detail: t('{xp} XP earned in this period', { xp: c.xp }),
    date: formatDate(c.issuedAt, lang),
    serial: c.id,
    labels: {
      heading: t('Leaderboard certificate'),
      awardedTo: t('This certificate is awarded to'),
      issued: t('Issued'),
      certificateId: t('Certificate ID'),
      founder: t('Founder'),
      issuer: t('PhyLingo Learning Platform'),
      tagline: t('Learn physics. Think like an engineer.'),
      disclaimer: t('A leaderboard achievement on PhyLingo, not an accredited qualification. Check it at {url}', { url: `${origin}/certificates/lb/${c.id}` }),
    },
  };
}

/** The "Leaderboard certificates" section of the certificates page. */
export function LeaderboardCertificatesSection() {
  const t = useT();
  const lang = useLang();
  const status = useLiveStatus();
  const [certs, setCerts] = useState<LeaderboardCertificate[] | null>(null);
  const [error, setError] = useState(false);
  const signedIn = !!session && session.provider === 'google' && !!liveToken();
  useEffect(() => {
    if (status !== 'ready' || !signedIn) return;
    let alive = true;
    fetchMyCertificates()
      .then((r) => alive && setCerts(r.certificates))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, [status, signedIn]);

  return (
    <section className="stack-sm" data-lb-certs>
      <h2>{t('Leaderboard certificates')}</h2>
      <p className="small muted" style={{ marginTop: -4 }}>
        {t('Finish in the top three of a weekly, monthly or yearly leaderboard to earn one.')}
      </p>
      {status === 'unavailable' ? (
        <p className="small muted">{t('Leaderboard certificates are shown on the PhyLingo website.')}</p>
      ) : !signedIn ? (
        <p className="small muted">
          {t('Sign in with Google and join the leaderboard to take part.')} <Link to="/compete">{t('Open the leaderboard')}</Link>
        </p>
      ) : error ? (
        <p className="small" role="alert">
          {t('Your leaderboard certificates could not be loaded.')}
        </p>
      ) : certs === null ? (
        <p className="small muted">{t('Loading…')}</p>
      ) : certs.length === 0 ? (
        <p className="small muted">{t('None yet. Keep earning XP!')}</p>
      ) : (
        <div className="cert-list">
          {certs.map((c) => (
            <Link key={c.id} to={`/certificates/lb/${c.id}`} className="card cert-card interactive">
              <span className={`cert-medal medal-${c.rank}`}>
                <Crown size={26} />
              </span>
              <span style={{ minWidth: 0 }}>
                <strong style={{ display: 'block' }}>
                  {t(PLACE[c.rank])} · {t(BOARD[c.type])}
                </strong>
                <span className="small muted">
                  {periodLabel(c, lang, MONTHS)} · {c.xp} XP
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

/** /certificates/lb/:certId — anyone with the link can see and check a leaderboard certificate. */
export function LeaderboardCertificatePage() {
  const t = useT();
  const lang = useLang();
  const { certId = '' } = useParams();
  const [cert, setCert] = useState<LeaderboardCertificate | null>(null);
  const [state, setState] = useState<'loading' | 'ok' | 'missing' | 'offline'>('loading');
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    verifyLeaderboardCertificate(certId)
      .then((r) => {
        if (!alive) return;
        setCert(r.certificate);
        setState('ok');
      })
      .catch((e: { status?: number }) => alive && setState(e.status === 404 || e.status === 400 ? 'missing' : 'offline'));
    return () => {
      alive = false;
    };
  }, [certId]);

  const data = cert ? leaderboardCertificateData(cert, lang, t, location.origin) : null;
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

  if (state !== 'ok' || !cert || !data) {
    return (
      <div className="page page-narrow" style={{ maxWidth: 560 }}>
        <div className="card empty-piko" data-lb-cert={state}>
          <Piko mood={state === 'loading' ? 'learning' : 'thinking'} size={96} />
          <p>{state === 'loading' ? t('Checking the certificate…') : state === 'missing' ? t('No leaderboard certificate has this number.') : t('The certificate could not be checked right now. Try again later.')}</p>
          <Link className="btn btn-secondary" to="/certificates">
            {t('Certificates')}
          </Link>
        </div>
      </div>
    );
  }

  const file = `PhyLingo-${cert.id}`;
  const run = async (fn: () => Promise<void>) => {
    if (!canvas.current || !ready) return;
    try {
      await fn();
    } catch {
      setMessage(t('That did not work in this browser. Try downloading the PDF instead.'));
    }
  };
  return (
    <div className="page page-narrow cert-page" style={{ maxWidth: 980 }} data-lb-cert="ok">
      <Link to="/certificates" className="back-link no-print">
        <ChevronLeft size={16} /> {t('Certificates')}
      </Link>
      <div className="page-header no-print">
        <div>
          <h1>{data.title}</h1>
          <p className="muted row" style={{ gap: 6 }}>
            <ShieldCheck size={16} color="var(--success)" /> {t('Checked with the PhyLingo server')} · {t('Certificate ID:')} <span className="mono">{cert.id}</span>
          </p>
        </div>
      </div>
      <div className="cert-frame print-area">
        <canvas ref={canvas} className="cert-canvas" role="img" aria-label={`${data.title}. ${data.labels.awardedTo} ${data.name}. ${data.statement}. ${data.detail}. ${data.labels.issued} ${data.date}. ${data.labels.certificateId} ${data.serial}.`} data-ready={ready} />
      </div>
      <div className="row-wrap no-print" style={{ marginTop: 16, justifyContent: 'center' }}>
        <button className="btn btn-primary" disabled={!ready} onClick={() => run(async () => saveBlob(await certificatePdf(canvas.current!, `${data.title} — ${data.name}`), `${file}.pdf`))}>
          <Download size={17} /> {t('Download PDF')}
        </button>
        <button className="btn btn-secondary" disabled={!ready} onClick={() => run(async () => saveBlob(await certificatePng(canvas.current!), `${file}.png`))}>
          <FileImage size={17} /> {t('Download image')}
        </button>
        <button className="btn btn-secondary" disabled={!ready} onClick={() => window.print()}>
          <Printer size={17} /> {t('Print')}
        </button>
      </div>
      {message && (
        <p className="small muted no-print" role="status" style={{ textAlign: 'center', marginTop: 10 }}>
          {message}
        </p>
      )}
    </div>
  );
}
