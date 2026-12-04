import { GEMINI_CRO_SIFA_SELBSTSTAENDIG_CONTEXT_LINKS } from '@/config/seo/gemini-cro-sifa-selbststaendig-2026-12';

/** Interne Vertiefungslinks vor dem FAQ-Block der SiFa-Zielgruppenseite. */
export function SifaSelbststaendigContextLinks() {
  return (
    <section className="border-t border-white/[0.07] bg-white/[0.02] py-10 lg:py-12" aria-label="Weiterführende Inhalte">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-wider text-[#ff6b35] sm:text-sm">
          Praxis &amp; Tools
        </p>
        <ul className="m-0 flex list-none flex-col items-center gap-3 p-0 sm:flex-row sm:flex-wrap sm:justify-center">
          {GEMINI_CRO_SIFA_SELBSTSTAENDIG_CONTEXT_LINKS.map((link) => (
            <li key={link.href}>
              <a className="sds-secondary-link text-sm sm:text-base" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}