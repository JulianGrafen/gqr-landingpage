/**
 * Amtliche Primärquellen (Verordnungstext, TRGS der BAuA). Einzige Quelle für Quellenblöcke,
 * JSON-LD `citation` und /llms.txt. Links und Ausgabestände zuletzt geprüft: siehe LEGAL_SOURCES_CHECKED.
 */
export const LEGAL_SOURCES_CHECKED = '2026-12-26';

export type LegalSourceId =
  | 'gefstoffv-6'
  | 'gefstoffv-7'
  | 'gefstoffv-14'
  | 'betrsichv-14'
  | 'arbstaettv-4'
  | 'trgs-201'
  | 'trgs-400'
  | 'trgs-510'
  | 'trgs-526'
  | 'trgs-555'
  | 'trgs-600';

export interface LegalSource {
  /** Kurzbezeichnung, wie sie im Fließtext verwendet wird. */
  label: string;
  title: string;
  publisher: string;
  /** Ausgabestand laut Herausgeber (nur TRGS). */
  edition?: string;
  url: string;
}

const GEFSTOFFV_PUBLISHER = 'Bundesministerium der Justiz, gesetze-im-internet.de';
const TRGS_PUBLISHER = 'BAuA';

export const LEGAL_SOURCES: Readonly<Record<LegalSourceId, LegalSource>> = {
  'gefstoffv-6': {
    label: '§ 6 GefStoffV',
    title: 'Informationsermittlung und Gefährdungsbeurteilung (Gefahrstoffverzeichnis: Abs. 12)',
    publisher: GEFSTOFFV_PUBLISHER,
    url: 'https://www.gesetze-im-internet.de/gefstoffv_2010/__6.html',
  },
  'gefstoffv-7': {
    label: '§ 7 GefStoffV',
    title: 'Grundpflichten (Substitution und Rangfolge der Schutzmaßnahmen)',
    publisher: GEFSTOFFV_PUBLISHER,
    url: 'https://www.gesetze-im-internet.de/gefstoffv_2010/__7.html',
  },
  'gefstoffv-14': {
    label: '§ 14 GefStoffV',
    title: 'Unterrichtung und Unterweisung der Beschäftigten',
    publisher: GEFSTOFFV_PUBLISHER,
    url: 'https://www.gesetze-im-internet.de/gefstoffv_2010/__14.html',
  },
  'betrsichv-14': {
    label: '§ 14 BetrSichV',
    title: 'Prüfung von Arbeitsmitteln',
    publisher: GEFSTOFFV_PUBLISHER,
    url: 'https://www.gesetze-im-internet.de/betrsichv_2015/__14.html',
  },
  'arbstaettv-4': {
    label: '§ 4 ArbStättV',
    title: 'Besondere Anforderungen an das Betreiben von Arbeitsstätten',
    publisher: GEFSTOFFV_PUBLISHER,
    url: 'https://www.gesetze-im-internet.de/arbst_ttv_2004/__4.html',
  },
  'trgs-201': {
    label: 'TRGS 201',
    title: 'Einstufung und Kennzeichnung bei Tätigkeiten mit Gefahrstoffen',
    publisher: TRGS_PUBLISHER,
    edition: 'Februar 2017',
    url: 'https://www.baua.de/DE/Angebote/Regelwerk/TRGS/TRGS-201',
  },
  'trgs-400': {
    label: 'TRGS 400',
    title: 'Gefährdungsbeurteilung für Tätigkeiten mit Gefahrstoffen',
    publisher: TRGS_PUBLISHER,
    edition: 'Juli 2017',
    url: 'https://www.baua.de/DE/Angebote/Regelwerk/TRGS/TRGS-400',
  },
  'trgs-510': {
    label: 'TRGS 510',
    title: 'Lagerung von Gefahrstoffen in ortsbeweglichen Behältern',
    publisher: TRGS_PUBLISHER,
    edition: 'Dezember 2020',
    url: 'https://www.baua.de/DE/Angebote/Regelwerk/TRGS/TRGS-510',
  },
  'trgs-526': {
    label: 'TRGS 526',
    title: 'Laboratorien',
    publisher: TRGS_PUBLISHER,
    edition: 'Februar 2008',
    url: 'https://www.baua.de/DE/Angebote/Regelwerk/TRGS/TRGS-526',
  },
  'trgs-555': {
    label: 'TRGS 555',
    title: 'Betriebsanweisung und Information der Beschäftigten',
    publisher: TRGS_PUBLISHER,
    edition: 'Februar 2017',
    url: 'https://www.baua.de/DE/Angebote/Regelwerk/TRGS/TRGS-555',
  },
  'trgs-600': {
    label: 'TRGS 600',
    title: 'Substitution',
    publisher: TRGS_PUBLISHER,
    edition: 'Juli 2020',
    url: 'https://www.baua.de/DE/Angebote/Regelwerk/TRGS/TRGS-600',
  },
};

/** Quellen je programmatischer Serie. */
export const BETRIEBSANWEISUNG_SOURCE_IDS: readonly LegalSourceId[] = ['gefstoffv-14', 'trgs-555', 'gefstoffv-6'];
export const INDUSTRY_SOURCE_IDS: readonly LegalSourceId[] = ['gefstoffv-6', 'gefstoffv-14', 'trgs-510', 'trgs-555'];
export const TRGS510_CHECK_SOURCE_IDS: readonly LegalSourceId[] = ['trgs-510', 'gefstoffv-6'];

export function isLegalSourceId(value: unknown): value is LegalSourceId {
  return typeof value === 'string' && Object.hasOwn(LEGAL_SOURCES, value);
}

export function getLegalSources(ids: readonly LegalSourceId[]): LegalSource[] {
  return ids.map((id) => LEGAL_SOURCES[id]);
}

/** „Titel, BAuA, Ausgabe Februar 2017“ */
export function describeLegalSource(source: LegalSource): string {
  return [source.title, source.publisher, source.edition ? `Ausgabe ${source.edition}` : null].filter(Boolean).join(', ');
}
