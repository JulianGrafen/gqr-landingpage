import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import { HOME_MARKETING_CONTEXT_LINKS } from '@/config/seo/home-marketing-context-links';
import type { GeminiCroProseLink } from '@/config/seo/gemini-cro-2026-11-27';
import { BETRIEBSANWEISUNG_STRIKING_SEO_2026_11_30 } from '@/config/seo/striking-distance-2026-11-30';

export type GeminiCroBaSerpOverride = {
  titleCandidates: readonly string[];
  descriptionCandidates: readonly string[];
};

/** Striking-Distance SERP (Title + Description) für Betriebsanweisungen. */
export const GEMINI_CRO_BA_SERP_OVERRIDES_2026_11_30: Partial<
  Record<HazardousSubstanceSlug, GeminiCroBaSerpOverride>
> = Object.fromEntries(
  Object.entries(BETRIEBSANWEISUNG_STRIKING_SEO_2026_11_30).map(([slug, value]) => [
    slug,
    {
      titleCandidates: value.titleCandidates,
      descriptionCandidates: value.descriptionCandidates,
    },
  ]),
) as Partial<Record<HazardousSubstanceSlug, GeminiCroBaSerpOverride>>;

export const GEMINI_CRO_CAMPAIGN_DATE = '2026-11-30' as const;
export const GEMINI_CRO_GSC_PERIOD = '2026-10-31 bis 2026-11-27' as const;
export const GEMINI_CRO_SOURCE = 'striking-distance' as const;

export type GeminiCroBaLinksOnlyOverride = {
  lowerThirdProseLinks?: readonly GeminiCroProseLink[];
  earlyProseLinks?: readonly GeminiCroProseLink[];
};

/** Bucket B: nur interne Links, SERP unverändert (CTR 6,0 %). */
export const GEMINI_CRO_BA_OVERRIDES_2026_11_30: Partial<
  Record<HazardousSubstanceSlug, GeminiCroBaLinksOnlyOverride>
> = {
  'salzsaeure-trgs-555': {
    lowerThirdProseLinks: [
      {
        href: '/trgs-510-zusammenlagerungs-check/',
        label: 'Säuren und Laugen getrennt lagern: TRGS 510 prüfen',
      },
      HOME_MARKETING_CONTEXT_LINKS.gefahrstoffverzeichnisSoftware,
      {
        href: '/loesungen/kfz-werkstatt/',
        label: 'Gefahrstoffverzeichnis in der Kfz-Werkstatt',
      },
    ],
  },
};