/** Anonyme Zählung der Video-Landingpage `/sifa-einblick/` (nur Tagessummen, siehe `funnel.ts`). */
import { trackFunnelEvent } from './funnel';

export function trackSifaVideoPlay(): void {
  trackFunnelEvent('sifa_video_play');
}

export function trackSifaVideoChapterClick(): void {
  trackFunnelEvent('sifa_video_chapter_click');
}

export function trackSifaVideoCtaClick(): void {
  trackFunnelEvent('sifa_video_cta_click');
}
