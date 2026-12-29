import { APPROVAL_OWNER_EMPLOYER } from '@/config/compliance/assurance';
import type { Metadata } from 'next';
import { ComplianceAssuranceSection } from '@/components/compliance/ComplianceAssuranceSection';
import { StrikingDistanceMidPageCta } from '@/components/marketing/StrikingDistanceMidPageCta';
import { PricingPageHeader } from '@/components/pricing/PricingPageHeader';
import { PricingSectionClient } from '@/components/pricing/PricingSectionClient';
import { PricingStrikingContext } from '@/components/pricing/PricingStrikingContext';
import { PRICING_STRIKING_2026_12_21 } from '@/config/seo/striking-distance-2026-12-21';
import { PRICING_PAGE_SEO } from '@/config/pricing-page-seo';
import { buildMetadata } from '@/lib/seo/buildMetadata';

export const metadata: Metadata = buildMetadata(PRICING_PAGE_SEO);

export default function PricingPage() {
  return (
    <div className="bg-[#0a1628] py-6 text-[#f0f6ff] antialiased">
      <PricingPageHeader />
      <PricingSectionClient />
      <ComplianceAssuranceSection approvalOwner={APPROVAL_OWNER_EMPLOYER} />
      <StrikingDistanceMidPageCta copy={PRICING_STRIKING_2026_12_21.midPageCta} variant="wissen" />
      <PricingStrikingContext />
    </div>
  );
}