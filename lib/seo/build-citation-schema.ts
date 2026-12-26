import { getLegalSources, type LegalSourceId } from '@/config/legal/legal-sources';

/** schema.org `citation`, gekoppelt an den sichtbaren Quellenblock (LegalSourcesSection). */
export function buildCitationSchema(ids: readonly LegalSourceId[]) {
  return getLegalSources(ids).map((source) => ({
    '@type': 'CreativeWork' as const,
    name: `${source.label}: ${source.title}`,
    url: source.url,
  }));
}
