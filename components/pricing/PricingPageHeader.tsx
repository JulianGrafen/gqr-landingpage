import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { PRICING_PAGE_HEADER } from '@/config/pricing-page-seo';

/** Kompakter Seitenkopf von /pricing/, damit die Tarife direkt danach folgen. */
export function PricingPageHeader() {
  return (
    <header className={`${styles.container} pt-6 text-center`}>
      <h1 className={styles.headline}>{PRICING_PAGE_HEADER.h1}</h1>
      <p className={`${styles.lead} mx-auto max-w-2xl`}>{PRICING_PAGE_HEADER.lead}</p>
    </header>
  );
}
