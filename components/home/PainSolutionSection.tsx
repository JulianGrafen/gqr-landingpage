import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { PAIN_SOLUTION } from '@/config/home-sections/pain-solution';

const ROW_BORDER = 'border-0 border-t border-solid border-white/[0.08]';
const HEAD_CELL = 'px-6 py-4 text-left text-sm font-bold';

/** Startseiten-Block nach dem Hero (AEO:PAIN_SOLUTION): Vorher/Nachher als Tabelle, auf Handys gestapelt. */
export function PainSolutionSection() {
  const { columnLabels, rows, cta } = PAIN_SOLUTION;

  return (
    <section
      id={PAIN_SOLUTION.sectionId}
      className={`${styles.section} scroll-mt-28`}
      aria-labelledby={PAIN_SOLUTION.headlineId}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id={PAIN_SOLUTION.headlineId} className={styles.headline}>
            {PAIN_SOLUTION.headline}
          </h2>
        </header>
        <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-solid border-white/[0.08] bg-[#0f1e35]/60">
          <table className="w-full border-collapse text-left max-md:block">
            <thead className="max-md:sr-only">
              <tr>
                <th scope="col" className={`${HEAD_CELL} text-[#8fa4c0]`}>{columnLabels.situation}</th>
                <th scope="col" className={`${HEAD_CELL} text-[#8fa4c0]`}>{columnLabels.before}</th>
                <th scope="col" className={`${HEAD_CELL} bg-teal-300/[0.06] text-teal-300`}>{columnLabels.after}</th>
              </tr>
            </thead>
            <tbody className="max-md:block">
              {rows.map((row) => (
                <tr key={row.situation} className={`max-md:block max-md:px-5 max-md:py-4 max-md:first:border-t-0 ${ROW_BORDER}`}>
                  <th scope="row" className="text-sm font-semibold text-[#8fa4c0] max-md:block md:px-6 md:py-5">
                    {row.situation}
                  </th>
                  <td className="text-base text-[#a9bad2] max-md:mt-1 max-md:block md:px-6 md:py-5">
                    <span className="mr-2 text-[#ff6b35]" aria-hidden="true">✕</span>
                    {row.before}
                  </td>
                  <td className="text-base font-bold text-[#f0f6ff] max-md:mt-1 max-md:block md:bg-teal-300/[0.06] md:px-6 md:py-5">
                    <span className={`mr-2 ${styles.checkmark}`} aria-hidden="true">✓</span>
                    {row.after}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-0 mt-8 text-center">
          <a className={styles.secondaryLink} href={cta.href}>
            {cta.label}
          </a>
        </p>
      </div>
    </section>
  );
}
