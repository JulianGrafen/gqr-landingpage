import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import {
  BETRIEBSANWEISUNG_STRIKING_OVERRIDES as BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_11_23,
  type BetriebsanweisungStrikingOverride,
} from '@/config/seo/striking-distance-2026-11-23';
import { BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_11_30 } from '@/config/seo/striking-distance-2026-11-30';

export type { BetriebsanweisungStrikingOverride };

export const BETRIEBSANWEISUNG_STRIKING_OVERRIDES: Partial<
  Record<HazardousSubstanceSlug, BetriebsanweisungStrikingOverride>
> = {
  ...BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_11_23,
  ...BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_11_30,
};

export function getBetriebsanweisungStrikingOverride(
  slug: HazardousSubstanceSlug,
): BetriebsanweisungStrikingOverride | undefined {
  return BETRIEBSANWEISUNG_STRIKING_OVERRIDES[slug];
}