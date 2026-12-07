import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import type { GeminiCroBaSerpOverride, GeminiCroBaLinksOnlyOverride } from '@/config/seo/gemini-cro-2026-11-30';
import { BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_07 } from '@/config/seo/striking-distance-2026-12-07';

export const GEMINI_CRO_CAMPAIGN_DATE = '2026-12-07' as const;
export const GEMINI_CRO_GSC_PERIOD = '2026-11-07 bis 2026-12-04' as const;
export const GEMINI_CRO_SOURCE = 'striking-distance' as const;

export const GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_07: Partial<
  Record<HazardousSubstanceSlug, GeminiCroBaSerpOverride>
> = Object.fromEntries(
  Object.entries(BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_07).map(([slug, value]) => [
    slug,
    {
      titleCandidates: value.titleCandidates,
      descriptionCandidates: value.descriptionCandidates,
    },
  ]),
) as Partial<Record<HazardousSubstanceSlug, GeminiCroBaSerpOverride>>;

/** Bucket B: nur interne Links (Ultraschallreinigungsmittel). */
export const GEMINI_CRO_BA_OVERRIDES_2026_12_07: Partial<
  Record<HazardousSubstanceSlug, GeminiCroBaLinksOnlyOverride>
> = {
  'startpilot-trgs-555': {
    lowerThirdProseLinks: [
      {
        href: '/loesungen/kfz-werkstatt/',
        label: 'Gefahrstoffverzeichnis in der Kfz-Werkstatt',
      },
      { href: '/', label: 'Gefahrstoffverzeichnis und Livetest auf der Startseite' },
      {
        href: '/trgs-510-zusammenlagerungs-check/',
        label: 'Sprays und Öle getrennt lagern: TRGS 510 prüfen',
      },
    ],
  },
  'fensterkitt-trgs-555': {
    lowerThirdProseLinks: [
      {
        href: '/loesungen/shk-betrieb/',
        label: 'Gefahrstoffverzeichnis im SHK-Betrieb',
      },
      { href: '/', label: 'Gefahrstoff-QR und Kataster auf der Startseite' },
      {
        href: '/trgs-510-zusammenlagerungs-check/',
        label: 'Kitt und Reiniger in der Lagerung prüfen',
      },
    ],
  },
  'katalysatorreiniger-trgs-555': {
    lowerThirdProseLinks: [
      {
        href: '/loesungen/kfz-werkstatt/',
        label: 'Katalysatorreiniger im Kfz-Gefahrstoffverzeichnis',
      },
      { href: '/', label: 'Livetest für Verzeichnis und Betriebsanweisungen' },
      {
        href: '/trgs-510-zusammenlagerungs-check/',
        label: 'Reiniger und Kraftstoffe: TRGS 510',
      },
    ],
  },
  'ultraschallreinigungsmittel-trgs-555': {
    lowerThirdProseLinks: [
      {
        href: '/loesungen/kfz-werkstatt/',
        label: 'Teileaufbereitung und Werkstatt: Kataster im Überblick',
      },
      { href: '/', label: 'Gefahrstoffverzeichnis auf der Startseite' },
      {
        href: '/trgs-510-zusammenlagerungs-check/',
        label: 'Reinigungsmittel und Säuren getrennt lagern',
      },
    ],
  },
};