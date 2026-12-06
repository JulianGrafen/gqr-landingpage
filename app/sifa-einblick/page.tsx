import type { Metadata } from 'next';
import { CompactFaq } from '@/components/sifa-einblick/CompactFaq';
import { ConversionActionCard } from '@/components/sifa-einblick/ConversionActionCard';
import { MinimalHeader } from '@/components/sifa-einblick/MinimalHeader';
import { MinimalLegalFooter } from '@/components/sifa-einblick/MinimalLegalFooter';
import { SifaVideoPlayer } from '@/components/sifa-einblick/SifaVideoPlayer';
import {
  SIFA_CONVERSION,
  SIFA_EINBLICK_PATH,
  SIFA_EINBLICK_SEO,
  SIFA_FACT_CARDS,
  SIFA_FACTS_HEADING,
  SIFA_FOOTER_LINKS,
  SIFA_HEADER_CTA,
  SIFA_HERO,
  SIFA_PRICING_LEGAL_NOTE,
  SIFA_VIDEO,
  SIFA_VIDEO_CHAPTERS,
  SIFA_VIDEO_CHAPTERS_ARIA_LABEL,
} from '@/config/sifa-einblick';
import { buildMetadata } from '@/lib/seo/buildMetadata';

/** Exklusiv für warme Kontakte: weder indexieren noch Links folgen. */
export const metadata: Metadata = {
  ...buildMetadata({
    path: SIFA_EINBLICK_PATH,
    title: SIFA_EINBLICK_SEO.title,
    description: SIFA_EINBLICK_SEO.description,
    ogImageAlt: SIFA_EINBLICK_SEO.title,
    indexable: false,
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function SifaEinblickPage() {
  return (
    <div className="flex min-h-screen flex-col" data-minimal-chrome="">
      <MinimalHeader cta={SIFA_HEADER_CTA} />

      <main className="mx-auto w-full max-w-[920px] flex-1 px-4 pb-14 pt-6 sm:px-6 sm:pt-5">
        <header className="text-center">
          <p className="gqr-kicker">{SIFA_HERO.eyebrow}</p>
          <h1 className="mx-auto mt-2 max-w-3xl text-2xl text-balance font-black leading-tight tracking-tight text-gqr-text lg:max-w-none lg:text-[1.75rem]">
            {SIFA_HERO.headline}
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-gqr-muted lg:max-w-3xl">
            {SIFA_HERO.subline}
          </p>
        </header>

        <div className="mt-5">
          <SifaVideoPlayer
            video={SIFA_VIDEO}
            chapters={SIFA_VIDEO_CHAPTERS}
            chaptersAriaLabel={SIFA_VIDEO_CHAPTERS_ARIA_LABEL}
          />
        </div>

        <div className="mt-4">
          <ConversionActionCard
            headline={SIFA_CONVERSION.headline}
            body={SIFA_CONVERSION.body}
            primary={SIFA_CONVERSION.primary}
            secondary={SIFA_CONVERSION.secondary}
            trustPoints={SIFA_CONVERSION.trustPoints}
          />
        </div>

        <div className="mt-10">
          <CompactFaq heading={SIFA_FACTS_HEADING} cards={SIFA_FACT_CARDS} legalNote={SIFA_PRICING_LEGAL_NOTE} />
        </div>
      </main>

      <MinimalLegalFooter links={SIFA_FOOTER_LINKS} />
    </div>
  );
}
