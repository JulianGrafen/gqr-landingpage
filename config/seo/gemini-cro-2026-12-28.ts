import { HOME_LIVE_DEMO_HREF } from '@/config/home-sections/hero';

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