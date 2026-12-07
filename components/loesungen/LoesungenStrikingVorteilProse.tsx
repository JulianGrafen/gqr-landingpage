import Link from 'next/link';
import type { LoesungenProseSegment } from '@/config/seo/striking-distance-2026-12-07';

const LINK_CLASS_LIGHT = 'font-semibold text-teal-700 underline underline-offset-2';
const LINK_CLASS_DARK = 'font-semibold text-teal-300 underline underline-offset-2 hover:text-teal-200';

type Props = {
  paragraphs: readonly { segments: readonly LoesungenProseSegment[] }[];
  variant?: 'light' | 'dark';
};

export function LoesungenStrikingVorteilProse({ paragraphs, variant = 'light' }: Props) {
  const linkClass = variant === 'dark' ? LINK_CLASS_DARK : LINK_CLASS_LIGHT;
  const textClass = variant === 'dark' ? 'mt-0 text-sm leading-relaxed' : 'mt-6 text-sm leading-relaxed text-slate-600';

  return (
    <>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className={textClass}>
          {paragraph.segments.map((segment, segmentIndex) =>
            segment.kind === 'link' ? (
              <Link key={segmentIndex} href={segment.href} className={linkClass}>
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