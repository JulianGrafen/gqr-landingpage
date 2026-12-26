import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  Car,
  FlaskConical,
  Hammer,
  Paintbrush,
  Sparkles,
  Scissors,
  Factory,
  Wheat,
  Stethoscope,
  Zap,
  Home,
  Fuel,
  Printer,
  Croissant,
  ShieldCheck,
  LayoutGrid,
  Droplets,
  SprayCan,
  Armchair,
  UtensilsCrossed,
  Pickaxe,
  TreePine,
  HeartHandshake,
  HardHat,
  Shirt,
  Cylinder,
  PawPrint,
  Key,
  PanelTop,
  Accessibility,
} from 'lucide-react';
import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { getAllIndustries, type IndustrySlug } from '@/config/industry-solutions';

const ICONS: Record<IndustrySlug, LucideIcon> = {
  'kfz-werkstatt': Car,
  schreinerei: Hammer,
  malerbetrieb: Paintbrush,
  laborbetrieb: FlaskConical,
  reinigungsunternehmen: Sparkles,
  friseursalon: Scissors,
  metallbau: Factory,
  landwirtschaft: Wheat,
  zahnarztpraxis: Stethoscope,
  elektrobetrieb: Zap,
  dachdecker: Home,
  tankstelle: Fuel,
  druckerei: Printer,
  baeckerei: Croissant,
  'sifa-mehrere-mandanten': ShieldCheck,
  fliesenleger: LayoutGrid,
  'shk-betrieb': Droplets,
  lackiererei: SprayCan,
  tischlerei: Armchair,
  gastronomie: UtensilsCrossed,
  steinmetz: Pickaxe,
  'garten-landschaftsbau': TreePine,
  pflegeeinrichtung: HeartHandshake,
  geruestbau: HardHat,
  textilreinigerei: Shirt,
  kunststoffverarbeitung: Cylinder,
  tierarztpraxis: PawPrint,
  schlosserei: Key,
  glaserei: PanelTop,
  orthopaedietechnik: Accessibility,
};

/** Branchenübersicht: Name führt zur Branchenlösung, Zweitlink zum Fachartikel. */
export function IndustryFooter() {
  return (
    <section className={styles.sectionRaised} aria-labelledby="industry-footer-heading">
      <div className={styles.container}>
        <h2 id="industry-footer-heading" className={`m-0 text-center ${styles.headline}`}>
          Gefahrstoffmanagement nach Branche
        </h2>
        <ul className="m-0 mt-10 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {getAllIndustries().map((item) => {
            const Icon = ICONS[item.slug];
            return (
              <li
                key={item.slug}
                className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0f1e35]/60 px-4 py-3"
              >
                <Icon className="h-5 w-5 shrink-0 text-teal-300" strokeWidth={1.75} aria-hidden />
                <Link
                  href={`/loesungen/${item.slug}/`}
                  className="min-w-0 flex-1 text-sm font-semibold text-[#f0f6ff] no-underline hover:underline"
                >
                  {item.label}
                </Link>
                <Link
                  href={item.blogPostHref}
                  className="shrink-0 text-xs text-[#8fa4c0] no-underline hover:text-[#f0f6ff] hover:underline"
                  aria-label={`Fachartikel: ${item.label}`}
                >
                  Fachartikel
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
