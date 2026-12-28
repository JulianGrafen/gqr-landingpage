import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import type { HazardousSubstanceSeoEntry } from '@/config/betriebsanweisung/types';
import {
  GEMINI_CRO_BA_OVERRIDES,
  type GeminiCroBetriebsanweisungOverride,
} from '@/config/seo/gemini-cro-2026-11-24';
import {
  GEMINI_CRO_BA_OVERRIDES_2026_11_27,
  type GeminiCroBetriebsanweisungPageOverride,
} from '@/config/seo/gemini-cro-2026-11-27';
import {
  GEMINI_CRO_BA_OVERRIDES_2026_11_30,
  GEMINI_CRO_BA_SERP_OVERRIDES_2026_11_30,
} from '@/config/seo/gemini-cro-2026-11-30';
import {
  GEMINI_CRO_BA_OVERRIDES_2026_12_07,
  GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_07,
} from '@/config/seo/gemini-cro-2026-12-07';
import {
  GEMINI_CRO_BA_OVERRIDES_2026_12_14,
  GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_14,
} from '@/config/seo/gemini-cro-2026-12-14';
import {
  GEMINI_CRO_BA_OVERRIDES_2026_12_21,
  GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_21,
} from '@/config/seo/gemini-cro-2026-12-21';
import {
  GEMINI_CRO_BA_OVERRIDES_2026_12_28,
  GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_28,
} from '@/config/seo/gemini-cro-2026-12-28';
import { fitDescription, fitTitle } from '@/lib/seo/buildMetadata';

export type ResolvedBetriebsanweisungGeminiCroOverride = GeminiCroBetriebsanweisungOverride &
  Partial<GeminiCroBetriebsanweisungPageOverride>;

export function getBetriebsanweisungGeminiCroOverride(
  slug: HazardousSubstanceSlug,
): ResolvedBetriebsanweisungGeminiCroOverride | undefined {
  const legacy = GEMINI_CRO_BA_OVERRIDES[slug];
  const page = GEMINI_CRO_BA_OVERRIDES_2026_11_27[slug];
  const linksOnly =
    GEMINI_CRO_BA_OVERRIDES_2026_12_28[slug] ??
    GEMINI_CRO_BA_OVERRIDES_2026_12_21[slug] ??
    GEMINI_CRO_BA_OVERRIDES_2026_12_14[slug] ??
    GEMINI_CRO_BA_OVERRIDES_2026_12_07[slug] ??
    GEMINI_CRO_BA_OVERRIDES_2026_11_30[slug];
  if (!legacy && !page && !linksOnly) return undefined;
  return { ...legacy, ...page, ...linksOnly } as ResolvedBetriebsanweisungGeminiCroOverride;
}

function resolveGeminiCroTitleCandidates(
  slug: HazardousSubstanceSlug,
): readonly string[] | undefined {
  const serpOnly =
    GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_28[slug] ??
    GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_21[slug] ??
    GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_14[slug] ??
    GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_07[slug] ??
    GEMINI_CRO_BA_SERP_OVERRIDES_2026_11_30[slug];
  if (serpOnly?.titleCandidates.length) return serpOnly.titleCandidates;
  const page = GEMINI_CRO_BA_OVERRIDES_2026_11_27[slug];
  if (page?.titleCandidates.length) return page.titleCandidates;
  return undefined;
}

export function resolveBetriebsanweisungGeminiCroTitle(
  slug: HazardousSubstanceSeoEntry['slug'] | HazardousSubstanceSlug,
): string | undefined {
  const candidates = resolveGeminiCroTitleCandidates(slug as HazardousSubstanceSlug);
  if (!candidates?.length) return undefined;
  return fitTitle(candidates);
}

export function resolveBetriebsanweisungGeminiCroDescription(
  slug: HazardousSubstanceSeoEntry['slug'] | HazardousSubstanceSlug,
): string | undefined {
  const serpOnly =
    GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_28[slug as HazardousSubstanceSlug] ??
    GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_21[slug as HazardousSubstanceSlug] ??
    GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_14[slug as HazardousSubstanceSlug] ??
    GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_07[slug as HazardousSubstanceSlug] ??
    GEMINI_CRO_BA_SERP_OVERRIDES_2026_11_30[slug as HazardousSubstanceSlug];
  if (!serpOnly?.descriptionCandidates.length) return undefined;
  return fitDescription(serpOnly.descriptionCandidates);
}