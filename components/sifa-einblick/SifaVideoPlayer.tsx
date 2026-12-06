'use client';

import { useCallback, useRef, useState } from 'react';
import type { SifaVideoConfig, VideoChapter } from '@/config/sifa-einblick';
import {
  trackSifaVideoChapterClick,
  trackSifaVideoPlay,
} from '@/lib/analytics/sifa-einblick-tracking';
import { VideoChapterBar } from './VideoChapterBar';

interface SifaVideoPlayerProps {
  video: SifaVideoConfig;
  chapters: readonly VideoChapter[];
  chaptersAriaLabel: string;
}

/** Letztes Kapitel, dessen Startzeit bereits erreicht ist. */
function findActiveChapterStart(chapters: readonly VideoChapter[], currentTime: number): number | null {
  let active: number | null = null;
  for (const chapter of chapters) {
    if (chapter.startSeconds <= currentTime) active = chapter.startSeconds;
  }
  return active;
}

/**
 * Nativer HTML5-Player (self-hosted, ohne Drittanbieter-Embed und ohne Cookies)
 * mit klickbaren Kapitel-Sprungmarken.
 */
export function SifaVideoPlayer({ video, chapters, chaptersAriaLabel }: SifaVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasTrackedPlay = useRef(false);
  const [activeChapterStart, setActiveChapterStart] = useState<number | null>(null);
  const [hasLoadError, setHasLoadError] = useState(false);

  const handlePlay = useCallback(() => {
    if (hasTrackedPlay.current) return;
    hasTrackedPlay.current = true;
    trackSifaVideoPlay(videoRef.current?.currentTime ?? 0);
  }, []);

  const handleTimeUpdate = useCallback(() => {
    const element = videoRef.current;
    if (!element) return;
    const next = findActiveChapterStart(chapters, element.currentTime);
    setActiveChapterStart((previous) => (previous === next ? previous : next));
  }, [chapters]);

  const handleChapterSelect = useCallback((chapter: VideoChapter) => {
    const element = videoRef.current;
    if (!element) return;
    trackSifaVideoChapterClick(chapter.startSeconds, chapter.label);
    element.currentTime = chapter.startSeconds;
    setActiveChapterStart(chapter.startSeconds);
    // Autoplay-Sperren (z. B. iOS Low Power) still ignorieren: Nutzer kann manuell starten.
    void element.play().catch(() => undefined);
  }, []);

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/[0.08] bg-gqr-surface shadow-gqr">
        <video
          ref={videoRef}
          className="h-full w-full bg-black object-contain"
          controls
          playsInline
          preload="metadata"
          controlsList="nodownload"
          poster={video.posterSrc}
          aria-label={video.title}
          onPlay={handlePlay}
          onTimeUpdate={handleTimeUpdate}
          onError={() => setHasLoadError(true)}
        >
          <source src={video.src} type={video.mimeType} onError={() => setHasLoadError(true)} />
        </video>
        {hasLoadError ? (
          <p
            role="status"
            className="absolute inset-x-4 bottom-4 rounded-xl border border-white/[0.12] bg-gqr-bg/90 px-4 py-3 text-sm text-gqr-muted"
          >
            {video.loadErrorHint}
          </p>
        ) : null}
      </div>
      <VideoChapterBar
        chapters={chapters}
        ariaLabel={chaptersAriaLabel}
        activeStartSeconds={activeChapterStart}
        onSelect={handleChapterSelect}
      />
    </div>
  );
}
