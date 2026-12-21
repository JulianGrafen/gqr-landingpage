import { SITE_URL } from '@/config/site-seo';
import type { SeoMetaInput } from '@/lib/seo/buildMetadata';

/** Dedizierte Preisseite (/pricing/): gleiche Tarife wie #preise auf der Startseite. */
export const PRICING_PAGE_PATH = '/pricing/' as const;

/** Striking-Distance SERP 2026-12-21 (ohne Preisquoten in Snippet). */
export const PRICING_PAGE_SERP_STRIKING_2026_12_21 = {
  title: 'Gefahrstoffkataster erstellen: Tarife & Etiketten',
  description:
    'Gefahrstoffkataster, Betriebsanweisungen und Etiketten für KMU und SiFa. Tarife im Überblick, drei SDBs im Livetest ohne Login. Ohne Verkaufsgespräch.',
} as const;

export const PRICING_PAGE_SEO: SeoMetaInput = {
  path: PRICING_PAGE_PATH,
  title: PRICING_PAGE_SERP_STRIKING_2026_12_21.title,
  description: PRICING_PAGE_SERP_STRIKING_2026_12_21.description,
  ogImageAlt: 'Gefahrstoff-QR Preise für Betriebe und externe SiFas',
  ogType: 'website',
  indexable: true,
};

export const PRICING_PAGE_CANONICAL = `${SITE_URL}${PRICING_PAGE_PATH}` as const;