import type { IndustrySlug } from '@/config/industry-solutions';
import { LOESUNGEN_STRIKING_OVERRIDES_2026_11_30 } from '@/config/seo/striking-distance-2026-11-30';
import {
  LOESUNGEN_STRIKING_OVERRIDES_2026_12_07,
  type LoesungenStrikingOverride,
} from '@/config/seo/striking-distance-2026-12-07';

export type { LoesungenStrikingOverride };

export function getLoesungenStrikingOverride(slug: IndustrySlug): LoesungenStrikingOverride | undefined {
  return LOESUNGEN_STRIKING_OVERRIDES_2026_12_07[slug] ?? LOESUNGEN_STRIKING_OVERRIDES_2026_11_30[slug];
}