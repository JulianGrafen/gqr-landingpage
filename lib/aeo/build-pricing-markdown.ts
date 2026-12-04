import { APP_REGISTER_URL, HUMAN_IN_THE_LOOP_NOTICE, PRODUCT_ENTITY } from '@/config/aeo-config';
import { PRICING_SECTION_LEGAL_LINE } from '@/config/pricing-vat';
import {
  formatEuro,
  formatPlanPrice,
  PRICING_PLANS,
  PRICING_UPDATED_LABEL,
  type PricingOfferSummary,
} from '@/config/pricing-plans';

function describePrice(plan: PricingOfferSummary): string {
  if (plan.monthlyPriceEur === 0) return formatEuro(0);
  if (plan.isFromPrice) {
    return `${formatPlanPrice(plan, 'monthly')} (${formatEuro(plan.yearlyTotalPriceEur)} jährlich abgerechnet, individuelles Angebot)`;
  }
  return `${formatPlanPrice(plan, 'monthly')} (bei Jahreszahlung ${formatEuro(plan.yearlyMonthlyPriceEur)}/Monat, ${formatEuro(plan.yearlyTotalPriceEur)}/Jahr)`;
}

function renderPlan(plan: PricingOfferSummary): string {
  const heading = plan.isRecommended ? `## ${plan.name} (empfohlen)` : `## ${plan.name}`;
  const lines = [
    heading,
    `- Preis: ${describePrice(plan)}`,
    `- Limits: ${plan.limits}`,
    `- Leistungen: ${plan.features.join(', ')}`,
  ];
  return lines.join('\n');
}

/** /pricing.md: maschinenlesbare Preisübersicht aus config/pricing-plans.ts. */
export function buildPricingMarkdown(): string {
  return [
    `# Preise: ${PRODUCT_ENTITY.name}`,
    '',
    `Stand: ${PRICING_UPDATED_LABEL}. ${PRICING_SECTION_LEGAL_LINE} Monatliche Abrechnung ist monatlich kündbar, die Standard-Ansicht zeigt die jährliche Vorauszahlung zum reduzierten Monatspreis.`,
    `Registrierung ohne Kreditkarte: ${APP_REGISTER_URL}`,
    '',
    `Hinweis: KI-Funktionen liefern Entwürfe. ${HUMAN_IN_THE_LOOP_NOTICE}`,
    '',
    ...PRICING_PLANS.flatMap((plan) => [renderPlan(plan), '']),
    '## In allen bezahlten Paketen',
    '- Aktive QR-Notfallansicht am Arbeitsplatz',
    `- ${PRODUCT_ENTITY.hosting}, SSL-Verschlüsselung`,
    '- Browserbasiert, keine Installation',
    '',
  ].join('\n');
}
