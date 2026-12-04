/**
 * Maschinenlesbare Tarif-Zusammenfassung für JSON-LD-Offers, /llms.txt, /pricing.md und ROI-Rechner.
 * Preise und Leistungen werden aus `lib/pricing-config.ts` abgeleitet (Single Source of Truth),
 * damit Preiskarten, strukturierte Daten und AEO-Texte nie auseinanderlaufen.
 * Stripe-Links: config/pricing-stripe-checkout.ts + scripts/pricing-billing.js.
 */

import { SIFA_MANDANT_LIMITS_LABEL } from '@/config/sifa-mandant-pricing';
import {
  getPricingPlan,
  KMU_BASIS_SUBSTANCE_LIMIT,
  KMU_EMPLOYEE_LIMIT,
  KMU_PRO_SUBSTANCE_LIMIT,
  MULTI_SITE_INCLUDED_SITES,
  planFeatureTexts,
  PRICING_CURRENCY,
  SIFA_CONSULTANCY_MIN_CLIENTS,
  type PricingPlanId,
} from '@/lib/pricing-config';

export { KMU_BASIS_SUBSTANCE_LIMIT, KMU_PRO_SUBSTANCE_LIMIT, PRICING_CURRENCY };
export { PRICING_VAT_FOOTNOTE_BILLING, PRICING_VAT_SUFFIX } from '@/config/pricing-vat';

/** B2B-Zahlungsart (Turnkey-Audit und Preiskarten mit Rechnungskauf). */
export const PRICING_FEATURE_INVOICE_SEPA = 'Kauf auf Rechnung / SEPA-Überweisung' as const;

export const PRICING_UPDATED_LABEL = 'Dezember 2026';

/** Testzugang: SDB-Uploads vor der Tarifwahl. */
const TRIAL_SDB_UPLOAD_LIMIT = 3;

/** Alle Offer-IDs: Testzugang plus die Tarife aus `lib/pricing-config.ts`. */
export type PricingOfferId = 'tarif-vorschau' | PricingPlanId;

export interface PricingOfferSummary {
  id: PricingOfferId;
  name: string;
  /** Kurzbeschreibung der Zielgruppe. */
  audience: string;
  /** Monatlicher Nettopreis in Euro (monatliche Abrechnung bzw. Einstiegspreis). */
  monthlyPriceEur: number;
  /** Effektiver Monatspreis bei jährlicher Vorauszahlung. */
  yearlyMonthlyPriceEur: number;
  /** Jahresgesamtbetrag bei Vorauszahlung. */
  yearlyTotalPriceEur: number;
  /** `true` bei „ab“-Preisen mit individuellem Angebot. */
  isFromPrice: boolean;
  limits: string;
  features: readonly string[];
  isRecommended?: boolean;
}

/** Leitet die Zusammenfassung eines Tarifs aus der zentralen Konfiguration ab. */
function summarizePlan(id: PricingPlanId, limits: string): PricingOfferSummary {
  const plan = getPricingPlan(id);
  const { price } = plan;
  const prices =
    price.kind === 'fixed'
      ? {
          monthlyPriceEur: price.monthlyEur,
          yearlyMonthlyPriceEur: price.yearlyMonthlyEur,
          yearlyTotalPriceEur: price.yearlyTotalEur,
          isFromPrice: false,
        }
      : {
          monthlyPriceEur: price.fromMonthlyEur,
          yearlyMonthlyPriceEur: price.fromMonthlyEur,
          yearlyTotalPriceEur: price.fromYearlyTotalEur,
          isFromPrice: true,
        };

  return {
    id,
    name: plan.name,
    audience: plan.description,
    ...prices,
    limits,
    features: planFeatureTexts(id),
    isRecommended: plan.highlighted && plan.audience === 'betriebe',
  };
}

export const PRICING_PLANS: readonly PricingOfferSummary[] = [
  {
    id: 'tarif-vorschau',
    name: 'Testzugang',
    audience: 'Unverbindlicher Funktionstest im Browser.',
    monthlyPriceEur: 0,
    yearlyMonthlyPriceEur: 0,
    yearlyTotalPriceEur: 0,
    isFromPrice: false,
    limits: `bis zu ${TRIAL_SDB_UPLOAD_LIMIT} SDB-Uploads`,
    features: [
      `${TRIAL_SDB_UPLOAD_LIMIT} eigene SDBs auslesen`,
      'KI-gestützte BA-Entwürfe im Browser prüfen',
      'PDF- und Excel-Export ab KMU Basis',
    ],
  },
  summarizePlan('kmu-basis', `bis ${KMU_BASIS_SUBSTANCE_LIMIT} Gefahrstoffe, 1 Standort`),
  summarizePlan(
    'kmu-pro',
    `bis ${KMU_PRO_SUBSTANCE_LIMIT} Gefahrstoffe, 1 Standort (bis ${KMU_EMPLOYEE_LIMIT} Mitarbeitende), mehrere Lagerorte`,
  ),
  summarizePlan('industrie', `ab ${MULTI_SITE_INCLUDED_SITES} Standorte, unbegrenzte Nutzer`),
  summarizePlan('sifa-multi-mandant', SIFA_MANDANT_LIMITS_LABEL),
  summarizePlan('beratungshaus-gross-sifa', `ab ${SIFA_CONSULTANCY_MIN_CLIENTS} Mandanten, mehrere SiFa-Zugänge`),
];

export function getPricingOfferSummary(id: PricingOfferId): PricingOfferSummary {
  const plan = PRICING_PLANS.find((candidate) => candidate.id === id);
  if (!plan) throw new Error(`Preisplan ${id} fehlt in config/pricing-plans.ts`);
  return plan;
}

const EURO_FORMATTER = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 });

export function formatEuro(amount: number): string {
  return `${EURO_FORMATTER.format(amount)} €`;
}

/** "0 €", "59 €/Monat", "ab 399 €/Monat" */
export function formatPlanPrice(plan: PricingOfferSummary, mode: 'monthly' | 'yearly' = 'yearly'): string {
  if (plan.monthlyPriceEur === 0) return formatEuro(0);
  const amount = mode === 'yearly' ? plan.yearlyMonthlyPriceEur : plan.monthlyPriceEur;
  return `${plan.isFromPrice ? 'ab ' : ''}${formatEuro(amount)}/Monat`;
}
