import type { SifaCtaLink as SifaCtaLinkConfig } from '@/config/sifa-einblick';
import { SifaCtaLink } from './SifaCtaLink';

interface ConversionActionCardProps {
  headline: string;
  body: string;
  primary: SifaCtaLinkConfig;
  secondary: SifaCtaLinkConfig;
  trustPoints: readonly string[];
}

/** Hervorgehobene Abschluss-Karte direkt unter dem Video. */
export function ConversionActionCard({ headline, body, primary, secondary, trustPoints }: ConversionActionCardProps) {
  return (
    <section
      aria-labelledby="sifa-conversion-title"
      className="gqr-sidebar-card gqr-sidebar-card--cta px-5 py-7 text-center sm:px-8 sm:py-8"
    >
      <h2 id="sifa-conversion-title" className="gqr-post-section-title">
        {headline}
      </h2>
      <p className="gqr-post-section-sub mx-auto mt-3 max-w-2xl">{body}</p>
      <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <SifaCtaLink cta={primary} className="gqr-cta-primary gqr-cta-primary--lg no-underline" />
        <SifaCtaLink cta={secondary} className="gqr-btn-secondary" />
      </div>
      <ul
        aria-label="Vertrauen und Datenschutz"
        className="mx-auto mt-5 grid w-full max-w-2xl list-none grid-cols-2 gap-x-4 gap-y-2 p-0 text-xs font-medium leading-snug text-gqr-muted min-[840px]:max-w-none min-[840px]:grid-cols-4 min-[840px]:gap-x-5 sm:text-sm"
      >
        {trustPoints.map((point) => (
          <li key={point} className="text-center text-balance">
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}
