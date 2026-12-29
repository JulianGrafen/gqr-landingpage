import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { COMPLIANCE_ASSURANCE as copy } from '@/config/compliance/assurance';

const PANEL = 'rounded-2xl border border-solid border-white/[0.08] bg-[#0f1e35]/60 p-5 sm:p-7';
const PANEL_TITLE = 'm-0 text-base font-bold text-[#f0f6ff] sm:text-lg';
const ROW = 'border-0 border-t border-solid border-white/[0.08]';

type ComplianceAssuranceSectionProps = {
  /** Rolle im Schritt „Fachliche Freigabe“; ohne Angabe gilt der gemeinsame Text. */
  approvalOwner?: string;
};

function ResponsibilitySteps({ approvalOwner }: ComplianceAssuranceSectionProps) {
  return (
    <ol className="m-0 mt-5 list-none p-0">
      {copy.steps.map((step, index) => (
        <li key={step.title} className={`grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 py-3 sm:py-4 ${ROW}`}>
          <span className="text-sm font-bold tabular-nums leading-6 text-teal-300" aria-hidden="true">
            {index + 1}
          </span>
          <div>
            <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="text-base font-bold leading-6 text-[#f0f6ff]">{step.title}</span>
              <span className="text-xs font-semibold text-[#c5d0e2]">{(step.isApproval && approvalOwner) || step.owner}</span>
            </p>
            <p className="m-0 mt-1 text-sm leading-relaxed text-[#8fa4c0]">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function EvidenceList() {
  return (
    <dl className="m-0 mt-5">
      {copy.evidence.map((item) => (
        <div key={item.label} className={`grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-3 gap-y-1 py-2.5 sm:gap-x-4 sm:py-3 sm:grid-cols-[10rem_minmax(0,1fr)] ${ROW}`}>
          <dt className="text-sm hyphens-auto font-semibold leading-relaxed text-[#f0f6ff] [overflow-wrap:anywhere]">{item.label}</dt>
          <dd className="m-0 text-sm leading-relaxed text-[#8fa4c0]">{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Freigabeprozess und Nachweise nebeneinander: für SiFa, Datenschutz und Einkauf. */
export function ComplianceAssuranceSection({ approvalOwner }: ComplianceAssuranceSectionProps) {
  const headlineId = `${copy.id}-headline`;

  return (
    <section id={copy.id} className={`${styles.sectionRaised} scroll-mt-28`} aria-labelledby={headlineId}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h2 id={headlineId} className={styles.headline}>
            {copy.headline}
          </h2>
          <p className={styles.lead}>{copy.lead}</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          <div className={PANEL}>
            <h3 className={PANEL_TITLE}>{copy.stepsTitle}</h3>
            <ResponsibilitySteps approvalOwner={approvalOwner} />
          </div>
          <div className={PANEL}>
            <h3 className={PANEL_TITLE}>{copy.evidenceTitle}</h3>
            <EvidenceList />
          </div>
        </div>
        <p className="m-0 mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-sm text-[#8fa4c0]">
          <a href={copy.link.href} className="font-semibold text-teal-300 underline-offset-4 hover:underline">
            {copy.link.label} →
          </a>
          <span className="text-xs">{copy.footnote}</span>
        </p>
      </div>
    </section>
  );
}
