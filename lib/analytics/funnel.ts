/**
 * Anonyme Zählung ohne Cookies, ohne Browser-Speicher und ohne Kennung.
 *
 * Die App erhöht je Meldung nur eine Tagessumme (Ereignis, Seitentyp, Geräteart).
 * `text/plain` vermeidet den CORS-Preflight, damit Klicks beim Seitenwechsel nicht verloren gehen.
 */
import { APP_PUBLIC_API } from '@/config/app-endpoints';
import type { PricingPlanId } from '@/lib/pricing-config';

export type FunnelEventName =
  | 'landing_view'
  | 'dropzone_interaction'
  | 'overlay_cta_click'
  /** Download angefordert: BA-Entwurf (SDB-Vorschau) oder Excel-Vorlage (Seitentyp „vorlage“). Name bleibt für die Zeitreihe. */
  | 'ba_draft_lead_submitted'
  /** CTA-Klick in Blog-Artikeln und auf Wissensseiten. */
  | 'article_cta_click'
  /** Video-Landingpage `/sifa-einblick/`. */
  | 'sifa_video_play'
  | 'sifa_video_chapter_click'
  | 'sifa_video_cta_click'
  /** Klick auf einen Link zur Registrierung, auf allen Seiten. */
  | 'register_click'
  /** Klick auf den Button einer Tarifkarte, mit Tarif. */
  | 'plan_click';

type DeviceType = 'mobile' | 'desktop';

type FunnelEventPayload = {
  event: FunnelEventName;
  page_path: string;
  device_type: DeviceType;
  internal: boolean;
  plan?: PricingPlanId;
};

declare global {
  interface Window {
    /** Zuletzt gezählter Pfad; gemeinsam für alle Bundles einer Seite, nur im Arbeitsspeicher. */
    __gqrCountedViewPath?: string;
  }
}

/** Tailwind `md` (768 px): darunter gilt das Gerät als mobil. */
const MOBILE_QUERY = '(max-width: 767px)';

/** `?intern=1` markiert eigene Testaufrufe; sie werden getrennt gezählt. */
export const INTERNAL_VISIT_PARAM = 'intern';
export const INTERNAL_VISIT_VALUE = '1';

export function isInternalVisit(): boolean {
  return new URLSearchParams(window.location.search).get(INTERNAL_VISIT_PARAM) === INTERNAL_VISIT_VALUE;
}

export function trackPlanClick(plan: PricingPlanId): void {
  sendFunnelEvent('plan_click', plan);
}

export function trackFunnelEvent(event: Exclude<FunnelEventName, 'plan_click'>): void {
  sendFunnelEvent(event);
}

function sendFunnelEvent(event: FunnelEventName, plan?: PricingPlanId): void {
  if (typeof window === 'undefined' || typeof fetch !== 'function') return;

  const payload: FunnelEventPayload = {
    event,
    page_path: window.location.pathname,
    device_type: window.matchMedia(MOBILE_QUERY).matches ? 'mobile' : 'desktop',
    internal: isInternalVisit(),
    plan,
  };

  try {
    void fetch(APP_PUBLIC_API.funnelEvents, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(payload),
      keepalive: true,
      credentials: 'omit',
    }).catch(() => undefined);
  } catch {
    // Die Zählung darf die Seite nie blockieren.
  }
}

/** Genau einmal pro Seitenaufruf, auch wenn mehrere Bundles auf der Seite laufen. */
export function trackLandingViewOnce(): void {
  if (typeof window === 'undefined') return;
  const path = window.location.pathname;
  if (window.__gqrCountedViewPath === path) return;
  window.__gqrCountedViewPath = path;
  trackFunnelEvent('landing_view');
}
