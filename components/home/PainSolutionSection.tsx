import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { PAIN_SOLUTION, type PainSolutionCard } from '@/config/home-sections/pain-solution';

function PainCard({ card }: { card: PainSolutionCard }) {
  return (
    <li className={`${styles.card} flex h-full flex-col`}>
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#8fa4c0]">{PAIN_SOLUTION.painLabel}</p>
      <p className="m-0 text-base leading-relaxed text-[#c5d0e2]">{card.pain}</p>
      <div className="mt-5 border-0 border-t border-solid border-white/[0.08] pt-5">
        <h3 className={styles.cardTitle}>
          <span className={styles.checkmark} aria-hidden="true">
            ✓{' '}
          </span>
          {card.solutionTitle}
        </h3>
        <p className={styles.cardText}>{card.solution}</p>
      </div>
    </li>
  );
}

/** Startseiten-Block direkt nach dem Hero (AEO:PAIN_SOLUTION): Problem und Lösung je Karte. */
export function PainSolutionSection() {
  return (
    <section
      id={PAIN_SOLUTION.sectionId}
      className={`${styles.section} scroll-mt-28`}
      aria-labelledby={PAIN_SOLUTION.headlineId}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{PAIN_SOLUTION.eyebrow}</p>
          <h2 id={PAIN_SOLUTION.headlineId} className={styles.headline}>
            {PAIN_SOLUTION.headline}
          </h2>
        </header>
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
          {PAIN_SOLUTION.cards.map((card) => (
            <PainCard key={card.id} card={card} />
          ))}
        </ul>
        <p className="mb-0 mt-8 text-center">
          <a className={styles.secondaryLink} href={PAIN_SOLUTION.cta.href}>
            {PAIN_SOLUTION.cta.label}
          </a>
        </p>
      </div>
    </section>
  );
}
