import type { IndustrySolution } from '@/config/industry-solutions';
import { withBrandSuffix, type SeoMetaInput } from '@/lib/seo/buildMetadata';
import { buildIndustryPath } from '@/lib/seo/build-industry-seo';
import { getLoesungenStrikingOverride } from '@/lib/seo/loesungen-striking-overrides';

export function buildIndustrySeoMetaWithStriking(industry: IndustrySolution): SeoMetaInput {
  const striking = getLoesungenStrikingOverride(industry.slug);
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