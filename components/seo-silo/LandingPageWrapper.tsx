import Link from 'next/link';
import type { ReactNode } from 'react';
import type { SeoSiloPageConfig } from '@/config/seo-silo/types';
import { buildBreadcrumbSchema } from '@/lib/seo/build-breadcrumb-schema';
import { buildLandingSchemaBundle } from '@/lib/seo/build-landing-schema';
import { ComplianceAssuranceSection } from '@/components/compliance/ComplianceAssuranceSection';
import { RegulationStripSection } from '@/components/compliance/RegulationStrip';
import { LandingCtaBand } from '@/components/seo-silo/LandingCtaBand';
import { LandingFaqSection } from '@/components/seo-silo/LandingFaqSection';
import { LandingFeatureGrid } from '@/components/seo-silo/LandingFeatureGrid';
import { LandingHeroSection } from '@/components/seo-silo/LandingHeroSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { LegalSourcesSection } from '@/components/seo/LegalSourcesSection';

type LandingPageWrapperProps = {
  config: SeoSiloPageConfig;
  /** Rolle im Schritt „Fachliche Freigabe“ des Nachweis-Bausteins */
  approvalOwner?: string;
  /** Ersetzt Standard-Hero (z. B. Lead-Magnet mit Download-Formular) */
  heroSlot?: ReactNode;
  /** Zusätzliche Sektionen zwischen Features und FAQ (z. B. Vergleichstabelle, Download-Form) */
  children?: ReactNode;
};

/**
 * Zentrale Layout-Hülle für alle 4 SEO-Silo-Landingpages.
 * Copy und page-spezifische Blöcke kommen über `config` bzw. `children`.
 */
export function LandingPageWrapper({
  config,
  approvalOwner,
  heroSlot,
  children,
}: LandingPageWrapperProps) {
  const schemas = [
    ...buildLandingSchemaBundle(config.faq),
    ...(config.breadcrumb.length > 1
      ? [
          buildBreadcrumbSchema(
            config.breadcrumb.map((item, index) =>
              index === config.breadcrumb.length - 1 ? { label: item.label } : { label: item.label, href: item.href },
            ),
          ),
        ]
      : []),
  ];

  return (
    <main className="pb-8">
      <JsonLd data={schemas} />

      {config.breadcrumb.length > 1 ? (
        <nav
          className="gqr-container pt-6"
          aria-label="Brotkrumen-Navigation"
        >
          <ol className="flex flex-wrap items-center gap-2 text-sm text-gqr-muted">
            {config.breadcrumb.map((item, index) => {
              const isLast = index === config.breadcrumb.length - 1;
              return (
                <li key={item.href} className="flex items-center gap-2">
                  {index > 0 ? (
                    <span aria-hidden="true" className="text-gqr-muted/60">
                      /
                    </span>
                  ) : null}
                  {isLast ? (
                    <span className="font-semibold text-gqr-soft">{item.label}</span>
                  ) : (
                    <Link
                      href={item.href}
                      className="font-semibold text-gqr-trust no-underline hover:underline"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      ) : null}

      {heroSlot ?? <LandingHeroSection {...config.hero} />}

      <RegulationStripSection />

      {config.features ? (
        <LandingFeatureGrid
          sectionTitle={config.features.sectionTitle}
          sectionSubline={config.features.sectionSubline}
          items={config.features.items}
        />
      ) : null}

      {children}

      <ComplianceAssuranceSection approvalOwner={approvalOwner} />

      <LandingFaqSection faq={config.faq} />

      <LegalSourcesSection sourceIds={config.sources} />

      <LandingCtaBand {...config.closingCta} />
    </main>
  );
}
