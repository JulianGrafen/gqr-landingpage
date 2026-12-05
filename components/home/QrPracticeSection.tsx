import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { QR_PRACTICE } from '@/config/home-sections/qr-practice';

type QrPracticeSectionProps = {
  /** `true`, wenn das echte Schrank-Foto (`QR_PRACTICE.photo.src`) vorliegt; sonst Smartphone-Mockup. */
  hasPracticePhoto: boolean;
};

function PracticeMedia({ hasPracticePhoto }: QrPracticeSectionProps) {
  if (hasPracticePhoto) {
    const { photo } = QR_PRACTICE;
    return (
      <div className="zigzag-frame zigzag-frame--portrait">
        <div className="zigzag-frame__stage">
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
            className="zigzag-frame__img zigzag-frame__img--portrait"
          />
        </div>
      </div>
    );
  }

  const video = QR_PRACTICE.fallbackVideo;
  return (
    <div className="zigzag-frame zigzag-frame--portrait">
      <div className="zigzag-frame__stage zigzag-frame__stage--phone">
        <video
          className="zigzag-frame__img zigzag-frame__img--portrait"
          src={video.mp4Src}
          width={video.width}
          height={video.height}
          autoPlay
          muted
          loop
          playsInline
          title={video.title}
          aria-label={video.ariaLabel}
        />
      </div>
    </div>
  );
}

/** Block 4a der Startseite (AEO:QR_PRACTICE, #notfall-scan): Praxis-Beweis QR-Code am Gebinde. */
export function QrPracticeSection({ hasPracticePhoto }: QrPracticeSectionProps) {
  return (
    <section id={QR_PRACTICE.sectionId} className={styles.section} aria-labelledby={QR_PRACTICE.headlineId}>
      <div className={styles.container}>
        <article className="zigzag-row">
          <div className="zigzag-row__media">
            <PracticeMedia hasPracticePhoto={hasPracticePhoto} />
          </div>
          <div className="zigzag-row__content">
            <p className="zigzag-row__eyebrow">{QR_PRACTICE.eyebrow}</p>
            <h2 id={QR_PRACTICE.headlineId} className="zigzag-row__title">
              {QR_PRACTICE.headline}
            </h2>
            <p className="zigzag-row__lead">{QR_PRACTICE.lead}</p>
            <ul className="zigzag-checklist" role="list">
              {QR_PRACTICE.points.map((point) => (
                <li key={point}>
                  <span className="zigzag-checklist__mark" aria-hidden="true">
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
