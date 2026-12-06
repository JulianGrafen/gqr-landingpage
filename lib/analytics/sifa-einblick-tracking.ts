/**
 * Anonyme Funnel-Events der Video-Landingpage `/sifa-einblick/`.
 * Nutzt ausschließlich `trackFunnelEvent` (Session-ID im sessionStorage, keine Cookies,
 * keine personenbezogenen Daten, keine Drittanbieter-Skripte).
 */
import type { SifaCtaLocation } from '@/config/sifa-einblick';
import { trackFunnelEvent } from './funnel';

export function trackSifaVideoPlay(positionSeconds: number): void {
  trackFunnelEvent('sifa_video_play', { position_seconds: Math.round(positionSeconds) });
}

export function trackSifaVideoChapterClick(startSeconds: number, chapterLabel: string): void {
  trackFunnelEvent('sifa_video_chapter_click', {
    chapter_start_seconds: startSeconds,
    chapter_label: chapterLabel,
  });
}

export function trackSifaVideoCtaClick(location: SifaCtaLocation, target: string): void {
  trackFunnelEvent('sifa_video_cta_click', { cta_location: location, cta_target: target });
}
