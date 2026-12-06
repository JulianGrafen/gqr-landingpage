'use client';

import type { SifaCtaLink as SifaCtaLinkConfig } from '@/config/sifa-einblick';
import { trackSifaVideoCtaClick } from '@/lib/analytics/sifa-einblick-tracking';

interface SifaCtaLinkProps {
  cta: SifaCtaLinkConfig;
  className: string;
}

/** CTA-Link mit `data-cta-location` und anonymem Klick-Event. */
export function SifaCtaLink({ cta, className }: SifaCtaLinkProps) {
  return (
    <a
      href={cta.href}
      className={className}
      data-cta-location={cta.location}
      onClick={() => trackSifaVideoCtaClick(cta.location, cta.href)}
    >
      {cta.label}
    </a>
  );
}
