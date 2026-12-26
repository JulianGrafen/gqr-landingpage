import Link from 'next/link';
import type { LoesungenProseSegment } from '@/config/seo/striking-distance-2026-12-07';

const LINK_CLASS = 'font-semibold text-teal-300 underline underline-offset-2 hover:text-teal-200';

type Props = {
  paragraphs: readonly { segments: readonly LoesungenProseSegment[] }[];
  /** `card`: erster Absatz ohne Außenabstand (Kfz-Landing). */
  variant?: 'section' | 'card';
};

export function LoesungenStrikingVorteilProse({ paragraphs, variant = 'section' }: Props) {
  const textClass = variant === 'card' ? 'mt-0 text-sm leading-relaxed' : 'mt-6 text-sm leading-relaxed text-[#8fa4c0]';

  return (
    <>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className={textClass}>
          {paragraph.segments.map((segment, segmentIndex) =>
            segment.kind === 'link' ? (
              <Link key={segmentIndex} href={segment.href} className={LINK_CLASS}>
                {segment.label}
              </Link>
            ) : (
              <span key={segmentIndex}>{segment.value}</span>
            ),
          )}
        </p>
      ))}
    </>
  );
}