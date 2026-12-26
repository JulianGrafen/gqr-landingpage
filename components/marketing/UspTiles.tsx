import type { ReactNode } from 'react';
import { USP_TILES_LABEL, type UspIconId, type UspTile } from '@/config/usp-tiles';

/** Linien-Icons im Stil der Vertrauens-Badges (teal, 1.65er Strich). */
const ICON_PATHS: Record<UspIconId, ReactNode> = {
  document: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  warehouse: (
    <>
      <path d="M12 4 2.8 20h18.4L12 4z" />
      <path d="M12 10v4.5M12 17.2v.1" />
    </>
  ),
  qr: (
    <>
      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z" />
      <path d="M14 14h2.5v2.5H14zM20 14v2M17.5 20H20v-1.5M14 20h.5" />
    </>
  ),
  audit: (
    <>
      <path d="M9 4H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" />
      <path d="M9 3h6v3H9zM8.8 13.5l2.2 2.2 4.2-4.4" />
    </>
  ),
  approval: (
    <>
      <path d="M12 3 4 6v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </>
  ),
  clients: (
    <>
      <path d="M4 21V5h9v16M13 10h7v11M2.5 21h19" />
      <path d="M7.5 9h2M7.5 13h2M7.5 17h2M16.5 14v.1M16.5 17.5v.1" />
    </>
  ),
};

type UspTilesProps = {
  tiles: readonly UspTile[];
  className?: string;
};

/** Vier USPs als 2×2-Raster: Icon, kurzer Titel, eine Zeile Text. */
export function UspTiles({ tiles, className = '' }: UspTilesProps) {
  return (
    <ul
      className={`m-0 grid w-full max-w-[38rem] list-none grid-cols-2 gap-2.5 p-0 text-left sm:gap-3 ${className}`.trim()}
      aria-label={USP_TILES_LABEL}
    >
      {tiles.map((tile) => (
        <li
          key={tile.title}
          className="flex min-w-0 flex-col gap-2 rounded-2xl border border-solid border-white/[0.08] bg-[#0f1e35]/60 p-3 sm:flex-row sm:gap-3 sm:p-4"
        >
          <svg
            className="h-6 w-6 shrink-0 text-teal-300 sm:h-7 sm:w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            {ICON_PATHS[tile.icon]}
          </svg>
          <span className="min-w-0">
            <strong className="block text-[0.95rem] font-bold leading-snug text-[#f0f6ff] sm:text-base">{tile.title}</strong>
            <span className="mt-0.5 block text-xs leading-snug text-[#a9bad2] sm:text-sm">{tile.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
