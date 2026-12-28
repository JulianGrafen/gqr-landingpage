import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import {
  BETRIEBSANWEISUNG_STRIKING_OVERRIDES as BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_11_23,
  type BetriebsanweisungStrikingOverride,
} from '@/config/seo/striking-distance-2026-11-23';
import { BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_11_30 } from '@/config/seo/striking-distance-2026-11-30';
import { BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_07 } from '@/config/seo/striking-distance-2026-12-07';
import { BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_14 } from '@/config/seo/striking-distance-2026-12-14';
import { BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_21 } from '@/config/seo/striking-distance-2026-12-21';
import { BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_28 } from '@/config/seo/striking-distance-2026-12-28';

export type { BetriebsanweisungStrikingOverride };

export const BETRIEBSANWEISUNG_STRIKING_OVERRIDES: Partial<
  Record<HazardousSubstanceSlug, BetriebsanweisungStrikingOverride>
> = {
  ...BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_11_23,
  ...BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_11_30,
  ...BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_07,
  ...BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_14,
  ...BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_21,
  ...BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_28,
};

export function getBetriebsanweisungStrikingOverride(
  slug: HazardousSubstanceSlug,
): BetriebsanweisungStrikingOverride | undefined {
  return BETRIEBSANWEISUNG_STRIKING_OVERRIDES[slug];
}