import { GqrBrandLogo } from '@/components/GqrBrandLogo';
import type { SifaCtaLink as SifaCtaLinkConfig } from '@/config/sifa-einblick';
import { SifaCtaLink } from './SifaCtaLink';

interface MinimalHeaderProps {
  cta: SifaCtaLinkConfig;
}

/** Header ohne Hauptnavigation: Logo links, genau ein CTA rechts. */
export function MinimalHeader({ cta }: MinimalHeaderProps) {
  return (
    <header className="border-b border-white/[0.07] bg-gqr-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[920px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <GqrBrandLogo priority />
        <SifaCtaLink cta={cta} className="gqr-cta-secondary gqr-cta-secondary--compact no-underline" />
      </div>
    </header>
  );
}
