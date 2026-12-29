/**
 * Hängt beim Klick auf einen Registrierungslink die Herkunftsseite an (`?von=/blog/…`)
 * und zählt den Klick. So lässt sich die Registrierung einem Seitentyp zuordnen,
 * ohne Cookie und ohne Kennung.
 */
import { APP_URL } from '@/config/app-endpoints';
import {
  INTERNAL_VISIT_PARAM,
  INTERNAL_VISIT_VALUE,
  isInternalVisit,
  trackFunnelEvent,
} from '@/lib/analytics/funnel';

const REGISTER_SOURCE_PARAM = 'von';
const REGISTER_LINK_SELECTOR = `a[href^="${APP_URL}/register"]`;

declare global {
  interface Window {
    __gqrRegisterLinksBound?: boolean;
  }
}

export function withRegisterSource(href: string, sourcePath: string, isInternal: boolean): string {
  const url = new URL(href);
  url.searchParams.set(REGISTER_SOURCE_PARAM, sourcePath);
  if (isInternal) url.searchParams.set(INTERNAL_VISIT_PARAM, INTERNAL_VISIT_VALUE);
  return url.toString();
}

function opensInSameTab(event: MouseEvent, link: HTMLAnchorElement): boolean {
  const hasModifier = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  return event.button === 0 && !hasModifier && (!link.target || link.target === '_self');
}

function handleRegisterLinkClick(event: MouseEvent): void {
  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(REGISTER_LINK_SELECTOR);
  // `auxclick` meldet auch Rechtsklicks; nur Haupt- und Mitteltaste öffnen den Link.
  if (!link || event.button > 1) return;
  const href = withRegisterSource(link.href, window.location.pathname, isInternalVisit());
  link.href = href;
  trackFunnelEvent('register_click');

  if (opensInSameTab(event, link)) {
    // `next/link` würde sonst zur ursprünglichen Adresse ohne Herkunftsseite wechseln.
    // Der Wechsel folgt erst, nachdem alle Klick-Handler des Links gelaufen sind.
    event.preventDefault();
    window.setTimeout(() => window.location.assign(href), 0);
  }
}

/** Einmal pro Dokument, auch wenn mehrere Bundles auf der Seite laufen. */
export function bindRegisterLinks(): void {
  if (window.__gqrRegisterLinksBound) return;
  window.__gqrRegisterLinksBound = true;
  document.addEventListener('click', handleRegisterLinkClick, { capture: true });
  document.addEventListener('auxclick', handleRegisterLinkClick, { capture: true });
}
