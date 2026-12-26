import { PSEO_CONTAINER, PSEO_PROSE, PSEO_SECTION } from '@/components/programmatic-seo/slug-page-layout';
import {
  describeLegalSource,
  getLegalSources,
  LEGAL_SOURCES_CHECKED,
  type LegalSourceId,
} from '@/config/legal/legal-sources';
import { formatIsoDateDe } from '@/lib/format-iso-date-de';

type LegalSourcesSectionProps = {
  sourceIds: readonly LegalSourceId[];
  /** `article`: innerhalb eines Wissensartikels, `section`: eigenständige Seitensektion. */
  variant?: 'article' | 'section';
};

const HEADING_ID = 'legal-sources-heading';
const HEADING = 'Rechtsgrundlagen und Quellen';

function SourceList({ sourceIds }: Pick<LegalSourcesSectionProps, 'sourceIds'>) {
  return (
    <>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#c8d4e6]">
        {getLegalSources(sourceIds).map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-teal-300 underline underline-offset-2 hover:text-teal-200"
            >
              {source.label}
            </a>
            : {describeLegalSource(source)}
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs leading-relaxed text-[#8fa4c0]">
        Quellen abgerufen am {formatIsoDateDe(LEGAL_SOURCES_CHECKED)}. Maßgeblich ist der jeweils aktuelle amtliche
        Wortlaut.
      </p>
    </>
  );
}

/** Verlinkte Primärquellen zu den rechtlichen Aussagen der Seite. */
export function LegalSourcesSection({ sourceIds, variant = 'section' }: LegalSourcesSectionProps) {
  if (variant === 'article') {
    return (
      <section className="gqr-post-section" aria-labelledby={HEADING_ID}>
        <h2 id={HEADING_ID} className="gqr-post-section-title">
          {HEADING}
        </h2>
        <SourceList sourceIds={sourceIds} />
      </section>
    );
  }

  return (
    <section className={PSEO_SECTION} aria-labelledby={HEADING_ID}>
      <div className={PSEO_CONTAINER}>
        <div className={PSEO_PROSE}>
          <h2 id={HEADING_ID} className="text-xl font-bold text-[#f0f6ff] sm:text-2xl">
            {HEADING}
          </h2>
          <SourceList sourceIds={sourceIds} />
        </div>
      </div>
    </section>
  );
}
