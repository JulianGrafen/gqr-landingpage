import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import { HOME_LIVE_DEMO_HREF } from '@/config/home-sections/hero';
import type { GeminiCroBaSerpOverride, GeminiCroBaLinksOnlyOverride } from '@/config/seo/gemini-cro-2026-11-30';
import { BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_28 } from '@/config/seo/striking-distance-2026-12-28';

export const GEMINI_CRO_CAMPAIGN_DATE = '2026-12-28' as const;
export const GEMINI_CRO_GSC_PERIOD = '2026-11-28 bis 2026-12-25' as const;
export const GEMINI_CRO_SOURCE = 'gemini-cro' as const;

/** Baseline GSC-Query für /blog/kfz-werkstatt-gefahrstoff-blog.html */
export const KFZ_WERKSTATT_BLOG_BASELINE_QUERY = 'gefahrstoffe in kfz werkstätten' as const;

export const KFZ_WERKSTATT_BLOG_PATH = '/blog/kfz-werkstatt-gefahrstoff-blog.html' as const;

export const KFZ_WERKSTATT_BLOG_SEO = {
  title: 'Gefahrstoffe in Kfz-Werkstätten: Pflichten & Praxisguide',
  description:
    'Bremsenreiniger, Altöl, Lacke und Klebstoffe in der Kfz-Werkstatt: Was bei §-6-Verzeichnis, TRGS-555-Betriebsanweisungen und Lagerung zu beachten ist.',
  h1: 'Gefahrstoffe in der Kfz-Werkstatt: Pflichten, Verzeichnis und Betriebsalltag',
} as const;

/** SERP-Vorher (Redirect-Stub vor diesem CRO-Lauf). */
export const KFZ_WERKSTATT_BLOG_PREVIOUS_SEO = {
  title: 'Gefahrstoffmanagement für Kfz-Werkstätten | Gefahrstoff-QR',
  description: '',
} as const;

export const KFZ_WERKSTATT_BLOG_PRAXIS_BOX = {
  solutionHref: '/loesungen/kfz-werkstatt/',
  solutionLabel: 'Zur Branchenlösung für Kfz-Werkstätten',
  liveDemoHref: HOME_LIVE_DEMO_HREF,
  liveDemoLabel: 'Werkstatt-SDBs in der Live-Demo prüfen',
} as const;

/** Striking Distance Bucket A (Natronlauge, Methanol). */
export const GEMINI_CRO_BA_SERP_OVERRIDES_2026_12_28: Partial<
  Record<HazardousSubstanceSlug, GeminiCroBaSerpOverride>
> = Object.fromEntries(
  Object.entries(BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_28).map(([slug, value]) => [
    slug,
    {
      titleCandidates: value.titleCandidates,
      descriptionCandidates: value.descriptionCandidates,
    },
  ]),
) as Partial<Record<HazardousSubstanceSlug, GeminiCroBaSerpOverride>>;

export const GEMINI_CRO_BA_OVERRIDES_2026_12_28: Partial<
  Record<HazardousSubstanceSlug, GeminiCroBaLinksOnlyOverride>
> = {
  'natronlauge-trgs-555': {
    lowerThirdProseLinks: [
      { href: '/', label: 'Gefahrstoffverzeichnis und Livetest auf der Startseite' },
      {
        href: '/wissen/gefahrstoffkataster-erstellen/',
        label: 'Schrittfolge Gefahrstoffkataster nach § 6 GefStoffV',
      },
      { href: '/pricing/?tab=sifa', label: 'Tarife für SiFa und KMU mit Kataster' },
    ],
  },
  'methanol-trgs-555': {
    lowerThirdProseLinks: [
      {
        href: '/loesungen/kfz-werkstatt/',
        label: 'Methanol und Lösemittel in der Kfz-Werkstatt',
      },
      { href: '/', label: 'Betriebsanweisungen und Verzeichnis auf der Startseite' },
      { href: '/pricing/?tab=sifa', label: 'Tarife mit TRGS-555-Entwürfen' },
    ],
  },
};