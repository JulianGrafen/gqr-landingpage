import type { IndustrySolution } from '@/config/industry-solutions';
import { LOESUNGEN_STRIKING_OVERRIDES_2026_11_30 } from '@/config/seo/striking-distance-2026-11-30';
import { withBrandSuffix, type SeoMetaInput } from '@/lib/seo/buildMetadata';
import { buildIndustryPath } from '@/lib/seo/build-industry-seo';

export function buildIndustrySeoMetaWithStriking(industry: IndustrySolution): SeoMetaInput {
  const striking = LOESUNGEN_STRIKING_OVERRIDES_2026_11_30[industry.slug];
  if (!striking) {
    return {
      path: buildIndustryPath(industry),
      title: withBrandSuffix(industry.metaTitle),
      socialTitle: industry.metaTitle,
      description: industry.metaDescription,
      ogImageAlt: `${industry.title} mit Gefahrstoff-QR`,
      ogType: 'website',
    };
  }

  return {
    path: buildIndustryPath(industry),
    title: withBrandSuffix(striking.metaTitle),
    socialTitle: striking.metaTitle,
    description: striking.metaDescription,
    ogImageAlt: `${industry.title} mit Gefahrstoff-QR`,
    ogType: 'website',
  };
}