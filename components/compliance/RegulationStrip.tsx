import { HOME_TRUST_STRIP } from '@/config/home-sections/trust-strip';

const DIVIDER = 'border-solid border-white/[0.08]';

/** Trennlinien im 2×2- (mobil) bzw. 1×4-Raster (ab lg). */
const CELL_BORDERS = [
  'border-0 border-b border-r lg:border-b-0',
  'border-0 border-b lg:border-b-0 lg:border-r',
  'border-0 border-r',
  'border-0',
] as const;

/** Normen- & Datenschutzleiste: ein ruhiger Streifen statt einzelner Kacheln. */
export function RegulationStrip() {
  return (
    <ul
      className="m-0 grid list-none grid-cols-2 rounded-2xl border border-solid border-white/[0.08] bg-[#0f1e35]/60 p-0 lg:grid-cols-4"
      role="list"
      aria-label={HOME_TRUST_STRIP.ariaLabel}
    >
      {HOME_TRUST_STRIP.items.map((item, index) => (
        <li key={item.id} className={`flex flex-col gap-1 px-4 py-4 sm:px-6 ${DIVIDER} ${CELL_BORDERS[index]}`}>
          <span className="text-sm font-bold leading-snug text-[#f0f6ff] sm:text-base">{item.code}</span>
          <span className="text-xs leading-snug text-[#8fa4c0] sm:text-sm">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

/** Leiste als eigene Sektion direkt unter einem Unterseiten-Hero. */
export function RegulationStripSection() {
  return (
    <div className="mx-auto max-w-[1160px] px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
      <RegulationStrip />
    </div>
  );
}
