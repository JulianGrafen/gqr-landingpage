import type { FactCard } from '@/config/sifa-einblick';

interface CompactFaqProps {
  heading: string;
  cards: readonly FactCard[];
  legalNote: string;
}

/** Tarif- & Rückfragen-Box: drei Fakten-Karten (mobil gestapelt) plus Pflichthinweis. */
export function CompactFaq({ heading, cards, legalNote }: CompactFaqProps) {
  return (
    <section aria-labelledby="sifa-facts-title">
      <h2 id="sifa-facts-title" className="sr-only">
        {heading}
      </h2>
      <ul className="grid list-none gap-4 p-0 md:grid-cols-3">
        {cards.map((card) => (
          <li key={card.title} className="gqr-card gqr-card--flat flex flex-col">
            <h3 className="text-base font-bold text-gqr-text">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gqr-muted">{card.body}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-relaxed text-gqr-muted">{legalNote}</p>
    </section>
  );
}
