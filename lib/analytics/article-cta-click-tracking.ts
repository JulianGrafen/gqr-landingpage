/**
 * Klick-Tracking für Artikel-CTAs (`components/blog-cro/ArticleCtaButton.tsx`).
 * Zählt Klicks auf Links mit `data-cta-location` als `article_cta_click`. Genutzt von statischen Blog-Artikeln
 * (`scripts/article-cta-tracking-mount.ts`) und Next-Wissensseiten (`ArticleCtaClickTracking`).
 */
import { ARTICLE_CTA_DATA_ATTRIBUTES } from '../../config/blog-cro/tracking';
import { trackFunnelEvent } from './funnel';

function handleDocumentClick(event: MouseEvent): void {
  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(
    `a[${ARTICLE_CTA_DATA_ATTRIBUTES.location}]`,
  );
  if (!link) return;

  trackFunnelEvent('article_cta_click');
}

/** Registriert den Listener am Dokument; liefert eine Funktion zum Abmelden. */
export function registerArticleCtaClickTracking(): () => void {
  document.addEventListener('click', handleDocumentClick);
  return () => document.removeEventListener('click', handleDocumentClick);
}
