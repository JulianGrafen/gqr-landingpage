import type { Metadata } from 'next';
import { ETIKETTEN_SILO_CONFIG } from '@/config/seo-silo/pages/etikettensoftware-gefahrstoffe';
import { EtikettensoftwareSiloPage } from '@/components/seo-silo/pages/EtikettensoftwareSiloPage';
import { buildSiloMetadata } from '@/lib/seo/build-silo-metadata';

export const metadata: Metadata = buildSiloMetadata(ETIKETTEN_SILO_CONFIG);

export default function EtikettensoftwareGefahrstoffePage() {
  return <EtikettensoftwareSiloPage />;
}
