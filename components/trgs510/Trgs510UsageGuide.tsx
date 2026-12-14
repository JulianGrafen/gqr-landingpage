import { TRGS510_USAGE_GUIDE } from '@/config/trgs510/usage-guide';

/** Knappe Anleitung zur Nutzung des Checks nach TRGS 510 (unterhalb des Tools). */
export function Trgs510UsageGuide() {
  return (
    <section className="mt-10" aria-labelledby="trgs510-usage-heading">
      <h2 id="trgs510-usage-heading" className="text-xl font-black text-[#f0f6ff] sm:text-2xl">
        {TRGS510_USAGE_GUIDE.heading}
      </h2>
      <ol className="mt-5 grid list-none gap-4 p-0 md:grid-cols-3" role="list">
        {TRGS510_USAGE_GUIDE.steps.map((step, index) => (
          <li
            key={step.id}
            className="rounded-2xl border border-white/[0.08] bg-[#0f1e35]/70 p-5 shadow-2xl shadow-black/20 sm:p-6"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff6b35]">Schritt {index + 1}</p>
            <h3 className="mt-2 text-lg font-black text-[#f0f6ff]">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#8fa4c0]">{step.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs leading-relaxed text-[#8fa4c0]">{TRGS510_USAGE_GUIDE.note}</p>
    </section>
  );
}
