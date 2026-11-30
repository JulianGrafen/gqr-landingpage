/**
 * Klick-Tracking für Artikel-CTAs (`components/blog-cro/ArticleCtaButton.tsx`).
 * Liest `data-cta-location` / `data-cta-target` und sendet `article_cta_click` über das
 * anonyme Funnel-Tracking. Genutzt von statischen Blog-Artikeln
 * (`scripts/article-cta-tracking-mount.ts`) und Next-Wissensseiten (`ArticleCtaClickTracking`).
 */
import { ARTICLE_CTA_DATA_ATTRIBUTES } from '../../config/blog-cro/tracking';
import { trackFunnelEvent } from './funnel';

function readRefParam(href: string): string | null {
  try {
    return new URL(href, window.location.origin).searchParams.get('ref');
  } catch {
    return null;
  }
}

function handleDocumentClick(event: MouseEvent): void {
  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(
    `a[${ARTICLE_CTA_DATA_ATTRIBUTES.location}]`,
  );
  if (!link) return;

  trackFunnelEvent('article_cta_click', {
    cta_location: link.getAttribute(ARTICLE_CTA_DATA_ATTRIBUTES.location),
    cta_target: link.getAttribute(ARTICLE_CTA_DATA_ATTRIBUTES.target),
    ref: readRefParam(link.href),
  });
}

/** Registriert den Listener am Dokument; liefert eine Funktion zum Abmelden. */
export function registerArticleCtaClickTracking(): () => void {
  document.addEventListener('click', handleDocumentClick);
  return () => document.removeEventListener('click', handleDocumentClick);
}
