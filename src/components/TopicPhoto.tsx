import { useState } from 'react';
import { useT } from '../i18n';
import { paperImage, topicImage, type TopicImage } from '../data/topicImages';

/**
 * The course's real-world picture with its caption. Credits (author, licence, source) are not shown
 * here; they are listed on the /credits page. It is decorative to the lesson flow, so a missing file
 * simply hides it. Alt text and caption are translated.
 */
export function TopicPhoto({ courseId, unitId, paperId, compact }: { courseId?: string; unitId?: string; paperId?: string; compact?: boolean }) {
  const t = useT();
  const img: TopicImage | undefined = paperId ? paperImage(paperId) : topicImage(courseId, unitId);
  const [failed, setFailed] = useState(false);
  if (!img || failed) return null;
  return (
    <figure className={`topic-photo ${compact ? 'compact' : ''}`} data-topic-photo={img.courseId}>
      <img
        src={img.src}
        srcSet={`${img.small} 600w, ${img.src} 1200w`}
        sizes="(max-width: 700px) 100vw, 700px"
        width={1200}
        height={675}
        alt={t(img.alt)}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
      {!compact && (
        <figcaption>
          <span className="topic-photo-caption">{t(img.caption)}</span>
        </figcaption>
      )}
    </figure>
  );
}
