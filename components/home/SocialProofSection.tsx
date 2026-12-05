import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { CustomerReferencesGrid } from '@/components/marketing/CustomerReferencesSection';
import { HOME_TRUST_STRIP } from '@/config/home-sections/trust-strip';
import { HOME_REFERENCES_MAX } from '@/config/references';

/**
 * Block 2 der Startseite (AEO:SOCIAL_PROOF): freigegebene Kundenstimmen (falls vorhanden)
 * und ein kompakter Normen- & Datenschutz-Streifen.
 */
export function SocialProofSection() {
  return (
    <section className={styles.sectionRaisedTight} aria-label={HOME_TRUST_STRIP.ariaLabel}>
      <div className={styles.container}>
        <CustomerReferencesGrid limit={HOME_REFERENCES_MAX} className="mb-8" />
        <ul className="home-trust-strip" role="list">
          {HOME_TRUST_STRIP.items.map((item) => (
            <li key={item.id} className="home-trust-strip__item">
              <span className="home-trust-strip__code">{item.code}</span>
              <span className="home-trust-strip__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
