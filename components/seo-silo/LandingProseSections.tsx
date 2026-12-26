import { LandingProseSection } from '@/components/seo-silo/LandingProseSection';
import type { ProseSectionCopy } from '@/config/seo-silo/types-prose';

/** Rendert Fließtext-Abschnitte aus der Config, abwechselnd auf normaler und abgesetzter Fläche. */
export function LandingProseSections({ sections }: { sections: readonly ProseSectionCopy[] }) {
  return (
    <>
      {sections.map(({ paragraphs, ...section }, index) => (
        <LandingProseSection key={section.id} {...section} variant={index % 2 === 0 ? 'muted' : 'raised'}>
          {paragraphs.map(({ lead, text }) => (
            <p key={text.slice(0, 48)}>
              {lead ? <strong>{lead} </strong> : null}
              {text}
            </p>
          ))}
        </LandingProseSection>
      ))}
    </>
  );
}
