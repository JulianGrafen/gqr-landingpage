import type { VideoChapter } from '@/config/sifa-einblick';

interface VideoChapterBarProps {
  chapters: readonly VideoChapter[];
  ariaLabel: string;
  activeStartSeconds: number | null;
  onSelect: (chapter: VideoChapter) => void;
}

/** Formatiert Sekunden als `m:ss` (z. B. 90 → „1:30“). */
export function formatChapterTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

/** Klickbare Sprungmarken direkt unter dem Player. */
export function VideoChapterBar({ chapters, ariaLabel, activeStartSeconds, onSelect }: VideoChapterBarProps) {
  return (
    <nav aria-label={ariaLabel} className="mt-2.5">
      <ol className="grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-3 lg:grid-cols-6">
        {chapters.map((chapter) => {
          const isActive = chapter.startSeconds === activeStartSeconds;
          return (
            <li key={chapter.startSeconds}>
              <button
                type="button"
                onClick={() => onSelect(chapter)}
                aria-current={isActive ? 'step' : undefined}
                className={[
                  'flex h-full w-full cursor-pointer items-start gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition lg:flex-col lg:gap-0.5 lg:px-2.5 lg:py-2 lg:text-xs',
                  isActive
                    ? 'border-gqr-trust/40 bg-gqr-trust/10 text-gqr-text'
                    : 'border-white/[0.08] bg-gqr-raised/60 text-gqr-muted hover:border-white/20 hover:text-gqr-text',
                ].join(' ')}
              >
                <span className="shrink-0 font-bold tabular-nums text-gqr-trust">
                  {formatChapterTime(chapter.startSeconds)}
                </span>
                <span className="font-semibold leading-snug">{chapter.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
