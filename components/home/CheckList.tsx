import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';

type CheckListProps = {
  items: readonly string[];
  className?: string;
  itemClassName?: string;
};

/** Teal-Häkchenliste der Startseiten-Sektionen (Karten, Video-Tabs, Zielgruppen-Weiche). */
export function CheckList({
  items,
  className = 'mt-4 list-none space-y-2 p-0',
  itemClassName = 'flex gap-2 text-sm leading-relaxed text-[#c5d0e2]',
}: CheckListProps) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className={itemClassName}>
          <span className={`${styles.checkmark} shrink-0`} aria-hidden="true">
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
