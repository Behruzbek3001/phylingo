import { ImageIcon } from 'lucide-react';
import { TOPIC_IMAGES } from '../data/topicImages';
import { SCENES } from '../data/openings';
import { useT } from '../i18n';

/**
 * Every picture's credit in one place (v7 removed the credit strip from learner-facing cards and
 * lesson openings). Provenance stays in data/topicImages.ts and ASSETS.md.
 */
export function Credits() {
  const t = useT();
  return (
    <div className="page" style={{ maxWidth: 780 }} data-credits>
      <h1 className="row" style={{ gap: 10 }}>
        <ImageIcon size={26} /> {t('Image credits')}
      </h1>
      <p className="muted">{t('Every picture in PhyLingo, with its author, licence and source. Photos were cropped and resized; AI illustrations were made for PhyLingo.')}</p>
      <ul className="credits-list" style={{ listStyle: 'none', padding: 0 }}>
        {TOPIC_IMAGES.map((img) => (
          <li key={img.id} className="card credit-item" data-credit={img.id}>
            <img src={img.small} alt="" width={120} height={68} loading="lazy" decoding="async" />
            <div className="stack-sm" style={{ minWidth: 0 }}>
              <strong>{t(img.caption)}</strong>
              <span className="small">
                {t(img.kind === 'ai-illustration' ? 'AI illustration' : 'Photo')}: {img.author} ·{' '}
                {img.licenceUrl ? (
                  <a href={img.licenceUrl} target="_blank" rel="noopener noreferrer">
                    {img.licence}
                  </a>
                ) : (
                  t(img.licence)
                )}
                {img.sourceUrl && (
                  <>
                    {' '}
                    ·{' '}
                    <a href={img.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {t('Wikimedia Commons')}
                    </a>{' '}
                    · {t('cropped and resized')}
                  </>
                )}
              </span>
              <span className="tiny muted">
                {t('Used in')}: {[SCENES[img.id] && t('Lesson openings'), !img.paperIds && t('Lessons and Home'), img.paperIds && t('Olympiad papers')].filter(Boolean).join(' · ')}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
