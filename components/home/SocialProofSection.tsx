import { RegulationStrip } from '@/components/compliance/RegulationStrip';
import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { CustomerReferencesGrid } from '@/components/marketing/CustomerReferencesSection';
import { HOME_TRUST_STRIP } from '@/config/home-sections/trust-strip';
import { HOME_REFERENCES_MAX } from '@/config/references';

/**
 * Block direkt unter dem Hero (AEO:SOCIAL_PROOF): freigegebene Kundenstimmen (falls vorhanden)
 * und die Normen- & Datenschutzleiste.
 */
export function SocialProofSection() {
  return (
    <section className={styles.sectionRaisedTight} aria-label={HOME_TRUST_STRIP.ariaLabel}>
      <div className={styles.container}>
        <CustomerReferencesGrid limit={HOME_REFERENCES_MAX} className="mb-8" />
        <RegulationStrip />
      </div>
    </section>
  );
}
