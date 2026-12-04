import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { GEMINI_CRO_SIFA_SELBSTSTAENDIG_FEATURES } from '@/config/seo/gemini-cro-sifa-selbststaendig-2026-12';

const HEADLINE_ID = 'multiTenantSifaHeadline';
const section = GEMINI_CRO_SIFA_SELBSTSTAENDIG_FEATURES;

/** SiFa-Zielgruppenseite: Feature-Akkordeon nur mit live belegten Funktionen. */
export function SifaSelbststaendigFeatureSection() {
  return (
    <section id={section.sectionId} className={styles.sectionRaised} aria-labelledby={HEADLINE_ID}>
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{section.eyebrow}</p>
          <h2 id={HEADLINE_ID} className={styles.headline}>
            {section.headlineLead}
            <br />
            {section.headlineRest}
          </h2>
          <p className={styles.lead}>{section.intro}</p>
        </header>

        <div className={styles.sifaAccordion} role="list">
          {section.sellingPoints.map((point, index) => (
            <details
              key={point.title}
              className={styles.sifaAccordionItem}
              role="listitem"
              open={index === 0}
            >
              <summary className={styles.sifaAccordionSummary}>
                <span className={`${styles.checkmark} shrink-0`} aria-hidden="true">
                  ✓
                </span>
                <span>{point.title}</span>
              </summary>
              <div className={styles.sifaAccordionBody}>
                <p className="m-0">{point.description}</p>
              </div>
            </details>
          ))}
        </div>

        <div className={`${styles.ctaGroup} flex flex-col items-center gap-3 sm:flex-row sm:justify-center`}>
          <a className={`${styles.primaryCta} sds-hero__cta`} href={section.primaryCta.href}>
            {section.primaryCta.label}
          </a>
          <a className="sds-hero__buy-link text-base" href={section.secondaryCta.href}>
            {section.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}