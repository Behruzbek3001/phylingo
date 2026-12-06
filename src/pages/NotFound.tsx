import { Link } from 'react-router-dom';
import { Piko } from '../components/Piko';
import { useT } from '../i18n';

export function NotFound() {
  const t = useT();
  return (
    <div className="page page-narrow">
      <div className="empty" style={{ padding: '80px 16px' }}>
        <Piko mood="confused" size={120} />
        <h1 style={{ margin: '12px 0 6px' }}>{t('Lost in space')}</h1>
        <p>{t('This page has drifted out of orbit.')}</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 18 }}>
          {t('Back to learning')}
        </Link>
      </div>
    </div>
  );
}
