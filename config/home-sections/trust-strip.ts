/**
 * Kompakter Normen- & Datenschutz-Streifen direkt unter dem Hero.
 * Fasst die frühere Sicherheits-Badge-Leiste und die Regelwerk-Leiste zu einem Streifen zusammen.
 * Konsument: <SocialProofSection> · Sync: npm run sync:home
 */

export interface TrustStripItem {
  id: string;
  /** Kurzbezeichnung in Teal (Norm bzw. Hosting). */
  code: string;
  /** Erläuterung darunter. */
  label: string;
}

export const HOME_TRUST_STRIP = {
  ariaLabel: 'Regelwerke und Datenschutz',
  items: [
    { id: 'gefstoffv-6', code: '§ 6 GefStoffV', label: 'Gefahrstoffverzeichnis' },
    { id: 'trgs-510', code: 'TRGS 510', label: 'Zusammenlagerung' },
    { id: 'trgs-555', code: 'TRGS 555', label: 'Betriebsanweisungen' },
    { id: 'hosting-avv', code: 'Hosting Frankfurt & AVV', label: 'Art. 28 DSGVO' },
  ] satisfies readonly TrustStripItem[],
} as const;
