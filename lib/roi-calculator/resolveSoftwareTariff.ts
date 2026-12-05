import {
  KMU_BASIS_SUBSTANCE_LIMIT,
  KMU_PRO_SUBSTANCE_LIMIT,
  getPricingOfferSummary,
  type PricingOfferId,
} from '@/config/pricing-plans';
import {
  SIFA_MANDANT_BLOCK_PRICE_MONTHLY_EUR,
  sifaExtensionBlockCount,
} from '@/config/sifa-mandant-pricing';
import type { RoiCalculatorInput } from '@/lib/roi-calculator/computeTimeSavings';

export interface SoftwareTariff {
  planId: PricingOfferId;
  yearlyPriceEur: number;
  monthlyEquivalentEur: number;
}

function tariffFromPlan(id: PricingOfferId): SoftwareTariff {
  const plan = getPricingOfferSummary(id);
  return {
    planId: plan.id,
    yearlyPriceEur: plan.yearlyTotalPriceEur,
    monthlyEquivalentEur: plan.yearlyMonthlyPriceEur,
  };
}

/**
 * Jahres-Abo zum wirksamen Einführungspreis (Jahreszahlung).
 * SiFa-Blöcke: Listenpreis 79 €/Monat, hier der Jahres-Äquivalenzpreis (gerundet 66 €/Monat).
 */
export function resolveSoftwareTariff(
  input: Pick<RoiCalculatorInput, 'mode' | 'substancesPerScope' | 'clientCount'>,
): SoftwareTariff {
  if (input.mode === 'sifa') {
    const plan = getPricingOfferSummary('sifa-multi-mandant');
    const yearlyMonthly = plan.yearlyMonthlyPriceEur;
    const extraBlocks = sifaExtensionBlockCount(input.clientCount);
    const extraBlockYearlyMonthly = Math.round(
      (SIFA_MANDANT_BLOCK_PRICE_MONTHLY_EUR * yearlyMonthly) / plan.monthlyPriceEur,
    );
    const yearlyPriceEur = plan.yearlyTotalPriceEur + extraBlocks * extraBlockYearlyMonthly * 12;
    return {
      planId: plan.id,
      yearlyPriceEur,
      monthlyEquivalentEur: yearlyMonthly + extraBlocks * extraBlockYearlyMonthly,
    };
  }

  if (input.substancesPerScope <= KMU_BASIS_SUBSTANCE_LIMIT) {
    return tariffFromPlan('kmu-basis');
  }
  if (input.substancesPerScope <= KMU_PRO_SUBSTANCE_LIMIT) {
    return tariffFromPlan('kmu-pro');
  }
  return tariffFromPlan('industrie');
}
