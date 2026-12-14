import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import type { GeminiCroBaSerpOverride, GeminiCroBaLinksOnlyOverride } from '@/config/seo/gemini-cro-2026-11-30';
import { BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_14 } from '@/config/seo/striking-distance-2026-12-14';

export const GEMINI_CRO_CAMPAIGN_DATE = '2026-12-14' as const;
export const GEMINI_CRO_GSC_PERIOD = '2026-11-14 bis 2026-12-11' as const;
export const GEMINI_CRO_SOURCE = 'striking-distance' as const;

export const GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_14: Partial<
  Record<HazardousSubstanceSlug, GeminiCroBaSerpOverride>
> = Object.fromEntries(
  Object.entries(BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_14).map(([slug, value]) => [
    slug,
    {
      titleCandidates: value.titleCandidates,
      descriptionCandidates: value.descriptionCandidates,
    },
  ]),
) as Partial<Record<HazardousSubstanceSlug, GeminiCroBaSerpOverride>>;

export const GEMINI_CRO_BA_OVERRIDES_2026_12_14: Partial<
  Record<HazardousSubstanceSlug, GeminiCroBaLinksOnlyOverride>
> = {
  'bremsenreiniger-trgs-555': {
    lowerThirdProseLinks: [
      {
        href: '/loesungen/kfz-werkstatt/',
        label: 'Bremsenreiniger im Kfz-Gefahrstoffverzeichnis',
      },
      { href: '/', label: 'Gefahrstoffverzeichnis und Livetest auf der Startseite' },
      {
        href: '/trgs-510-zusammenlagerungs-check/',
        label: 'Sprays und Öle getrennt lagern: TRGS 510 prüfen',
      },
    ],
  },
  'ammoniumbifluorid-trgs-555': {
    lowerThirdProseLinks: [
      { href: '/', label: 'Gefahrstoff-QR und Kataster auf der Startseite' },
      {
        href: '/trgs-510-zusammenlagerungs-check/',
        label: 'Säuren und Laugen in der Lagerung prüfen',
      },
      {
        href: '/wissen/gefahrstoffkataster-erstellen/',
        label: 'Schrittfolge Gefahrstoffkataster nach § 6 GefStoffV',
      },
    ],
  },
};