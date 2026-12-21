import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import type { GeminiCroBaSerpOverride, GeminiCroBaLinksOnlyOverride } from '@/config/seo/gemini-cro-2026-11-30';
import { BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_21 } from '@/config/seo/striking-distance-2026-12-21';

export const GEMINI_CRO_CAMPAIGN_DATE = '2026-12-21' as const;
export const GEMINI_CRO_GSC_PERIOD = '2026-11-21 bis 2026-12-18' as const;
export const GEMINI_CRO_SOURCE = 'striking-distance' as const;

export const GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_21: Partial<
  Record<HazardousSubstanceSlug, GeminiCroBaSerpOverride>
> = Object.fromEntries(
  Object.entries(BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_21).map(([slug, value]) => [
    slug,
    {
      titleCandidates: value.titleCandidates,
      descriptionCandidates: value.descriptionCandidates,
    },
  ]),
) as Partial<Record<HazardousSubstanceSlug, GeminiCroBaSerpOverride>>;

/** Bucket B: nur interne Links, SERP unverändert. */
export const GEMINI_CRO_BA_OVERRIDES_2026_12_21: Partial<
  Record<HazardousSubstanceSlug, GeminiCroBaLinksOnlyOverride>
> = {
  'fensterreiniger-trgs-555': {
    lowerThirdProseLinks: [
      {
        href: '/blog/reinigung-gefahrstoffkataster-vorlage/',
        label: 'Gefahrstoffkataster für Reinigungsbetriebe',
      },
      { href: '/', label: 'Livetest für Verzeichnis und Betriebsanweisungen' },
      {
        href: '/trgs-510-zusammenlagerungs-check/',
        label: 'Reiniger und Säuren getrennt lagern: TRGS 510',
      },
    ],
  },
};