import type { Metadata } from 'next';
import { ETIKETTEN_STRIKING_2026_12_28 } from '@/config/seo/striking-distance-2026-12-28';
import { ETIKETTEN_SILO_CONFIG } from '@/config/seo-silo/pages/etikettensoftware-gefahrstoffe';
import { EtikettensoftwareSiloPage } from '@/components/seo-silo/pages/EtikettensoftwareSiloPage';
import { buildSiloMetadata } from '@/lib/seo/build-silo-metadata';

export const metadata: Metadata = buildSiloMetadata({
  ...ETIKETTEN_SILO_CONFIG,
  seo: {
    ...ETIKETTEN_SILO_CONFIG.seo,
    title: ETIKETTEN_STRIKING_2026_12_28.seoTitle,
    description: ETIKETTEN_STRIKING_2026_12_28.seoDescription,
  },
});

export default function EtikettensoftwareGefahrstoffePage() {
  return <EtikettensoftwareSiloPage />;
}
