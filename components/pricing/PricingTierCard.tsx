import { trackPlanClick } from '@/lib/analytics/funnel';
import {
  formatPricingAmountEur,
  pricingPricePrefix,
  resolveDisplayedMonthlyEur,
  resolvePriceNote,
  type PricingBillingInterval,
  type PricingPlan,
} from '@/lib/pricing-config';

const CARD_BASE =
  'relative flex h-full min-h-full flex-col rounded-2xl border bg-[#0f1e35]/70 p-6 shadow-lg shadow-black/10 lg:p-7';

const CARD_DEFAULT = `${CARD_BASE} border-white/[0.08]`;
const CARD_HIGHLIGHTED = `${CARD_BASE} border-teal-400/35 ring-1 ring-teal-400/20`;

interface PricingTierCardProps {
  plan: PricingPlan;
  billing: PricingBillingInterval;
}

export function PricingTierCard({ plan, billing }: PricingTierCardProps) {
  const ctaClass =
    plan.cta.variant === 'primary'
      ? 'btn-cta-orange btn-cta-orange--block'
      : 'btn-glass-outline btn-glass-outline--block';

  return (
    <article className={plan.highlighted ? CARD_HIGHLIGHTED : CARD_DEFAULT}>
      {plan.badge ? (
        <span className="pricing-badge-recommended" aria-label={plan.badge}>
          {plan.badge}
        </span>
      ) : null}
      <h3 className="m-0 text-lg font-bold text-[#f0f6ff]">{plan.name}</h3>
      <p className="pricing-tier-card__audience m-0 mt-1 text-sm leading-relaxed text-[#8fa4c0]">
        {plan.description}
      </p>

      <p className="pricing-tier__price m-0 mt-6 tabular-nums text-3xl font-black tracking-tight text-[#f0f6ff]">
        <span className="text-3xl font-black">
          {pricingPricePrefix(plan.price)}
          {formatPricingAmountEur(resolveDisplayedMonthlyEur(plan.price, billing))}
        </span>
        <span className="ml-1 text-lg font-bold text-[#8fa4c0]">/ Monat</span>
      </p>

      <p className="pricing-tier__price-note m-0 mt-2 min-h-5 text-sm tabular-nums text-[#8fa4c0]">
        {resolvePriceNote(plan.price, billing)}
      </p>

      <ul className="pricing-tier-card__features m-0 mt-6 flex flex-1 list-none flex-col p-0 gap-2.5 text-sm leading-relaxed text-[#c5d0e2]">
        {plan.features.map((feature) => (
          <li key={feature.text} className="flex gap-2">
            <span className="shrink-0 text-teal-300" aria-hidden="true">
              ✓
            </span>
            <span>{feature.text}</span>
          </li>
        ))}
      </ul>

      <div className="pricing-tier-card__cta mt-auto pt-8">
        <a className={ctaClass} href={plan.cta.href} onClick={() => trackPlanClick(plan.id)}>
          {plan.cta.label}
        </a>
      </div>
    </article>
  );
}
