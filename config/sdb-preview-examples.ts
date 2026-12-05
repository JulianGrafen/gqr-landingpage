import type { SdbPreviewExampleId, SdbPreviewTeaser } from '@/lib/sdb-preview/api-contract';
import { buildTeaserFromPrefill, type PrefillLike } from '@/lib/sdb-preview/map-teaser';

export interface SdbPreviewExampleConfig {
  id: SdbPreviewExampleId;
  label: string;
  description: string;
}

/** Katalog aller Beispiel-SDBs (Branchenseiten wählen per `data-sdb-example-ids` aus). */
export const SDB_PREVIEW_EXAMPLES: SdbPreviewExampleConfig[] = [
  {
    id: 'bremsenreiniger',
    label: 'Bremsenreiniger',
    description: 'Lösemittel · entzündlich · typisch in der Werkstatt',
  },
  {
    id: 'flaechendesinfektion',
    label: 'Flächendesinfektion',
    description: 'Alkoholbasiert · entzündbar · Reinigung, Pflege & Praxis',
  },
  {
    id: 'kupferpaste',
    label: 'Kupferpaste',
    description: 'Montagepaste · Metallstaub · Bremsen & Abgasanlage',
  },
  {
    id: 'aceton',
    label: 'Aceton',
    description: 'Entfetter · leicht entzündlich · Labor & Lack',
  },
  {
    id: 'epoxidharz2k',
    label: '2K-Epoxidharz',
    description: 'Gemisch · sensibilisierend · 2-Komponenten-System',
  },
];

/**
 * Standardauswahl ohne `exampleIds` (Startseite): branchenbreit für Werkstatt, Reinigung,
 * Pflege und soziale Träger, Labor sowie Verarbeitung.
 */
export const SDB_PREVIEW_DEFAULT_EXAMPLE_IDS: readonly SdbPreviewExampleId[] = [
  'bremsenreiniger',
  'flaechendesinfektion',
  'aceton',
  'epoxidharz2k',
];

/** Demo-Payloads; Feldnamen entsprechen gqr-backend SdbPrefillData. */
const MOCK_PREFILLS: Record<SdbPreviewExampleId, PrefillLike> = {
  bremsenreiniger: {
    previewToken: '',
    name: 'Bremsenreiniger Pro Clean',
    manufacturer: 'AutoChem GmbH, 50667 Köln',
    signal_word: 'Gefahr',
    ghs_pictograms: ['GHS02', 'GHS07'],
    h_statements: 'H225 Flüssigkeit und Dampf leicht entzündbar.\nH319 Verursacht schwere Augenreizung.',
    p_statements:
      'P210 Von Hitze, heißen Oberflächen, Funken, offenen Flammen sowie anderen Zündquellenarten fernhalten.\nP280 Schutzhandschuhe/Schutzkleidung/Augenschutz tragen.',
    ba_schutzmassnahmen:
      'Atemschutz bei unzureichender Belüftung. Chemikalienbeständige Handschuhe (Butyl). Augenschutz/Gesichtsschutz.',
    ba_gefahrfall: 'Dämpfe können mit Luft ein explosionsfähiges Gemisch bilden. Zündquellen fernhalten.',
    ba_erste_hilfe:
      'Einatmen: Frischluft, bei Beschwerden Arzt. Haut: Mit viel Wasser waschen. Augen: Mindestens 10 Minuten spülen.',
    ba_entsorgung: 'Entsorgung gemäß lokalen Vorschriften. Nicht in die Kanalisation gelangen lassen.',
    psa_gloves: 'Butylkautschuk, min. 0,4 mm',
  },
  flaechendesinfektion: {
    previewToken: '',
    name: 'Flächendesinfektion alkoholisch Rapid',
    manufacturer: 'HygieneChem GmbH, 40210 Düsseldorf',
    signal_word: 'Gefahr',
    ghs_pictograms: ['GHS02', 'GHS07'],
    h_statements: 'H225 Flüssigkeit und Dampf leicht entzündbar.\nH319 Verursacht schwere Augenreizung.',
    p_statements:
      'P210 Von Hitze, heißen Oberflächen, Funken, offenen Flammen sowie anderen Zündquellenarten fernhalten.\nP233 Behälter dicht verschlossen halten.',
    ba_schutzmassnahmen:
      'Nur in gut belüfteten Räumen anwenden. Nicht auf heiße Oberflächen sprühen. Schutzhandschuhe (Nitril) bei längerem Hautkontakt.',
    ba_gefahrfall: 'Dämpfe können mit Luft ein explosionsfähiges Gemisch bilden. Zündquellen fernhalten.',
    ba_erste_hilfe: 'Augen: Mehrere Minuten mit Wasser spülen. Einatmen: Frischluft, bei Beschwerden Arzt.',
    ba_entsorgung: 'Reste nicht in die Kanalisation gelangen lassen. Entsorgung gemäß lokalen Vorschriften.',
    psa_gloves: 'Nitril, EN 374',
  },
  kupferpaste: {
    previewToken: '',
    name: 'Kupferpaste HT Montage',
    manufacturer: 'WerkstattChem Nord GmbH, 20095 Hamburg',
    signal_word: 'Achtung',
    ghs_pictograms: ['GHS07', 'GHS08'],
    h_statements:
      'H317 Kann allergische Hautreaktionen verursachen.\nH351 Kann vermutlich Krebs erzeugen (Einatmen).',
    p_statements:
      'P261 Einatmen von Staub/Rauch vermeiden.\nP280 Schutzhandschuhe/Schutzkleidung tragen.',
    ba_schutzmassnahmen:
      'Arbeiten nur mit Absaugung oder Atemschutz. Handschuhe (Nitril). Hautkontakt mit Paste vermeiden.',
    ba_gefahrfall: 'Feine Metallpartikel können bei Reibung entstehen. Einatmen vermeiden.',
    ba_erste_hilfe: 'Haut: Abwaschen. Einatmen: Frischluft, bei Beschwerden Arzt.',
    ba_entsorgung: 'Reste als metallhaltiger Sonderabfall gemäß Betriebsbeauftragtem.',
    psa_gloves: 'Nitril, EN 374',
  },
  aceton: {
    previewToken: '',
    name: 'Aceton technisch',
    manufacturer: 'SolvChem AG, 65929 Frankfurt am Main',
    signal_word: 'Gefahr',
    ghs_pictograms: ['GHS02', 'GHS07'],
    h_statements: 'H225 Flüssigkeit und Dampf leicht entzündbar.\nH336 Kann Schläfrigkeit und Benommenheit verursachen.',
    p_statements:
      'P210 Von Hitze fernhalten.\nP243 Maßnahmen gegen statische Entladungen treffen.',
    ba_schutzmassnahmen: 'Explosionssichere Ausrüstung. Geschlossene Systeme bevorzugen.',
    ba_gefahrfall: 'Dämpfe sind schwerer als Luft. Bodenbelüftung beachten.',
    ba_erste_hilfe: 'Augen umgehend gründlich spülen. Kein Erbrechen bei Verschlucken.',
    ba_entsorgung: 'Abfallnummer gemäß AVV. Gesammelt entsorgen.',
    psa_gloves: 'Nitril, EN 374',
  },
  epoxidharz2k: {
    previewToken: '',
    name: 'Epoxidharz 2K System Härter B',
    manufacturer: 'Coating Systems KG, 48155 Münster',
    signal_word: 'Gefahr',
    ghs_pictograms: ['GHS07', 'GHS08'],
    h_statements:
      'H317 Kann allergische Hautreaktionen verursachen.\nH411 Giftig für Wasserorganismen, mit langfristiger Wirkung.',
    p_statements:
      'P261 Einatmen von Nebel/Dampf vermeiden.\nP273 Freisetzung in die Umwelt vermeiden.',
    ba_schutzmassnahmen: 'Vollschutzanzug bei Spritznebel. Handschuhe aus Viton/Butyl.',
    ba_gefahrfall: 'Bei Hautkontakt umgehend abwaschen. Keine Lösemittel auf Haut.',
    ba_erste_hilfe: 'Bei Hautrötung: Arzt. Kontaktallergie dokumentieren.',
    ba_entsorgung: 'Ausgehärtetes Material als Reststoff, flüssige Komponenten getrennt entsorgen.',
    psa_gloves: 'Viton, min. 0,7 mm',
  },
};

export function buildMockTeaserForExample(exampleId: SdbPreviewExampleId, previewToken: string): SdbPreviewTeaser {
  const base = MOCK_PREFILLS[exampleId];
  return buildTeaserFromPrefill({ ...base, previewToken }, previewToken);
}
