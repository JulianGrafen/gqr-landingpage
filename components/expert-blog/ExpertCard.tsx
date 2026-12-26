type ExpertCardProps = {
  title: string;
  children: React.ReactNode;
  /** Optionale Nummerierung für „Problem 1–3“ */
  index?: number;
};

/**
 * Kachel für Argumentations-Punkte (Pain Points, Fakten-Boxen).
 */
export function ExpertCard({ title, children, index }: ExpertCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-gqr-surface/60 p-6">
      <div className="flex items-start gap-3">
        {index != null ? (
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ff6b35]/15 text-sm font-bold text-[#ff6b35]"
            aria-hidden
          >
            {index}
          </span>
        ) : null}
        <h3 className="text-lg font-bold leading-snug text-gqr-text">{title}</h3>
      </div>
      <div className="mt-4 text-sm leading-relaxed text-gqr-muted sm:text-[0.9375rem] [&_strong]:font-semibold [&_strong]:text-gqr-soft">
        {children}
      </div>
    </article>
  );
}
