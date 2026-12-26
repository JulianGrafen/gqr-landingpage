import { CheckList } from '@/components/home/CheckList';
import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { AUDIENCE_SPLIT, type AudienceColumn } from '@/config/home-sections/audience-split';

/** Rahmen wie die Tarifkarten: neutral bzw. Teal für die hervorgehobene Spalte. */
const COLUMN_BORDER = {
  default: 'border-white/[0.08]',
  highlighted: 'border-teal-400/35 ring-1 ring-teal-400/20',
} as const;

function AudienceCard({ column }: { column: AudienceColumn }) {
  const border = column.highlighted ? COLUMN_BORDER.highlighted : COLUMN_BORDER.default;

  return (
    <li className={`flex h-full flex-col rounded-2xl border bg-[#0f1e35]/60 p-6 lg:p-8 ${border}`}>
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-teal-400">{column.eyebrow}</p>
      <h3 className="text-xl font-bold text-[#f0f6ff] sm:text-2xl">{column.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[#8fa4c0] sm:text-base">{column.intro}</p>
      <CheckList items={column.points} className={`mt-5 mb-6 list-none space-y-2.5 p-0 ${styles.redundantOnMobile}`} />
      <a className={`${styles.secondaryLink} mt-5 text-sm font-semibold md:mt-auto`} href={column.cta.href}>
        {column.cta.label}
      </a>
    </li>
  );
}

/** Block 4b der Startseite (AEO:AUDIENCE_SPLIT, #fuer-sifas): Betriebe & Träger vs. externe SiFas. */
export function AudienceSplitSection() {
  return (
    <section
      id={AUDIENCE_SPLIT.sectionId}
      className={`${styles.sectionRaised} scroll-mt-28`}
      aria-labelledby={AUDIENCE_SPLIT.headlineId}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{AUDIENCE_SPLIT.eyebrow}</p>
          <h2 id={AUDIENCE_SPLIT.headlineId} className={styles.headline}>
            {AUDIENCE_SPLIT.headline}
          </h2>
        </header>
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-2">
          {AUDIENCE_SPLIT.columns.map((column) => (
            <AudienceCard key={column.id} column={column} />
          ))}
        </ul>
      </div>
    </section>
  );
}
