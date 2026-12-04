import { GEMINI_CRO_SIFA_SELBSTSTAENDIG_FAQ_FOOTER } from '@/config/seo/gemini-cro-sifa-selbststaendig-2026-12';

const copy = GEMINI_CRO_SIFA_SELBSTSTAENDIG_FAQ_FOOTER;

/** FAQ-Abschluss der SiFa-Zielgruppenseite (ohne „kostenlos“-Formulierung). */
export function SifaSelbststaendigFaqFooter() {
  return (
    <div className="mt-8 text-center text-base leading-relaxed text-[#c5d0e2] sm:text-lg">
      <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <a
          className="btn-cta-orange inline-flex min-h-[52px] items-center justify-center whitespace-nowrap px-8 text-base no-underline"
          href={copy.primaryHref}
        >
          {copy.primaryLabel}
        </a>
        <a
          className="gqr-cta-secondary gqr-cta-secondary--md inline-flex min-h-[52px] items-center justify-center whitespace-nowrap px-8 text-base no-underline"
          href={copy.secondaryHref}
        >
          {copy.secondaryLabel}
        </a>
      </div>
      <p className="mx-auto mt-4 max-w-md text-sm text-[#8fa4c0]">{copy.microcopy}</p>
    </div>
  );
}