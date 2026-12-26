import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import Link from 'next/link';
import { SlugHeroSubheadline } from '@/components/programmatic-seo/SlugHeroSubheadline';
import { SlugHeroUspSection } from '@/components/programmatic-seo/SlugHeroUspSection';
import { PSEO_HERO_TITLE_SIZE } from '@/components/programmatic-seo/slug-page-layout';
import {
  DEFAULT_SLUG_HERO_DEMO_CTA,
  DEFAULT_SLUG_HERO_SOLUTION,
  DEFAULT_SLUG_HERO_USP_BULLETS,
  SLUG_HERO_PROOF_LINE,
} from '@/config/programmatic-seo/defaults';
import type { IndustrySolution } from '@/config/industry-solutions';
import { getOrphanHubIndustryLink } from '@/config/internal-links/hub-spotlights';

type Props = {
  data: IndustrySolution;
};

function industryHeroLeadParagraphs(data: IndustrySolution): readonly string[] {
  return data.heroLeadParagraphs?.length ? data.heroLeadParagraphs : [data.heroText, DEFAULT_SLUG_HERO_SOLUTION];
}

/** Hero aller `loesungen/[slug]`-Seiten (außer statischer Kfz-Werkstatt-Export). */
export function IndustrySlugHero({ data }: Props) {
  const orphanHubLink = getOrphanHubIndustryLink(data.slug);
  const heroSecondaryLinks = data.heroSecondaryLinks?.length
    ? [...data.heroSecondaryLinks, ...(orphanHubLink ? [orphanHubLink] : [])]
    : orphanHubLink
      ? [orphanHubLink]
      : undefined;

  return (
    <>
      <p className="gqr-kicker">{data.heroKicker ?? 'Branchenlösung'}</p>
      <h1
        id="industry-hero-title"
        className={`mt-3 font-black leading-tight tracking-tight text-[#f0f6ff] lg:text-[2.35rem] lg:leading-[1.15] ${PSEO_HERO_TITLE_SIZE}`}
      >
        {data.title}
      </h1>
      <SlugHeroSubheadline id="industry-hero-subheadline" paragraphs={industryHeroLeadParagraphs(data)} />
      {data.pseo ? (
        <p className="mt-6 rounded-xl border border-white/10 bg-[#162340]/40 px-4 py-4 text-sm leading-relaxed text-[#c8d4e6]">
          {data.pseo.aeoAnswer}
        </p>
      ) : null}
      <div className="mt-10 flex flex-wrap gap-3">
        {data.primaryCta ? (
          <a href={data.primaryCta.href} className="gqr-cta-primary gqr-cta-primary--md">
            {data.primaryCta.label}
          </a>
        ) : (
          <Link href="https://app.gefahrstoff-qr.de/register" className="gqr-cta-primary gqr-cta-primary--md">
            {REGISTER_CTA_LABEL}
          </Link>
        )}
        {heroSecondaryLinks?.length ? (
          heroSecondaryLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-[#f0f6ff] no-underline transition hover:border-white/35 hover:bg-white/[0.06]"
            >
              {link.label}
            </a>
          ))
        ) : (
          <a
            href={DEFAULT_SLUG_HERO_DEMO_CTA.href}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-[#f0f6ff] no-underline transition hover:border-white/35 hover:bg-white/[0.06]"
          >
            {DEFAULT_SLUG_HERO_DEMO_CTA.label}
          </a>
        )}
      </div>
      <p className="mt-3 text-xs text-[#8fa4c0]">{SLUG_HERO_PROOF_LINE}</p>
      <SlugHeroUspSection
        bullets={data.heroUspBullets ?? DEFAULT_SLUG_HERO_USP_BULLETS}
        headingId="industry-hero-benefits-title"
        className="mt-8"
      />
    </>
  );
}
