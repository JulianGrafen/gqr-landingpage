/**
 * Nachweis-Baustein (Startseite, Silo-, Branchen- und Preisseite): Rollen im Freigabeprozess und Nachweise.
 * Nur Aussagen, die auch im Faktenblatt (config/trust/sicherheit-avv.ts) bzw. in der Produktbeschreibung stehen.
 */
import { SICHERHEIT_AVV_PATH } from '@/config/trust/decision-pages';

export interface ResponsibilityStep {
  title: string;
  /** Verantwortliche Rolle. */
  owner: string;
  description: string;
}

export interface EvidenceItem {
  label: string;
  description: string;
}

export const COMPLIANCE_ASSURANCE = {
  id: 'nachweise',
  eyebrow: 'Verantwortung & Nachweise',
  headline: 'Wer erstellt, wer prüft, wer freigibt',
  lead: 'Die Software bereitet vor, die fachliche Entscheidung bleibt im Betrieb. Beides ist im Verzeichnis dokumentiert.',
  stepsTitle: 'Freigabeprozess',
  steps: [
    {
      title: 'Entwurf',
      owner: 'Software',
      description: 'Liest das Sicherheitsdatenblatt aus und erstellt den KI-gestützten Entwurf (gemäß TRGS 555).',
    },
    {
      title: 'Vorprüfung',
      owner: 'Betrieb, beraten durch die SiFa',
      description: 'Gleicht die Angaben mit dem Original-SDB ab und ergänzt den Arbeitsplatz.',
    },
    {
      title: 'Freigabe',
      owner: 'Arbeitgeber',
      description: 'Verantwortet die Betriebsanweisung (§ 14 GefStoffV) und gibt sie frei.',
    },
    {
      title: 'Protokoll',
      owner: 'Software',
      description: 'Hält Änderungen mit Zeitstempel und Nutzer im Revisionsverlauf fest.',
    },
  ] satisfies readonly ResponsibilityStep[],
  evidenceTitle: 'Für Audit, Datenschutz und Einkauf',
  evidence: [
    { label: 'Datenhaltung', description: 'Datenbank und Dateiablage in EU-Rechenzentren, Übertragung per TLS.' },
    { label: 'Mandantentrennung', description: 'Auf Datenbankebene getrennt (Row Level Security).' },
    { label: 'Kontoschutz', description: 'Zwei-Faktor-Authentifizierung pro Konto aktivierbar.' },
    { label: 'KI und Daten', description: 'Kein Training von KI-Modellen mit Kundendaten.' },
    { label: 'AVV', description: 'Nach Art. 28 DSGVO, mit TOM und Subprozessor-Liste.' },
    { label: 'Export', description: 'Katasterdaten als PDF und Excel, dazu das SDB-Archiv.' },
  ] satisfies readonly EvidenceItem[],
  link: { label: 'Faktenblatt für Datenschutz und Einkauf', href: SICHERHEIT_AVV_PATH },
  footnote: 'Funktionsumfang je nach Tarif.',
} as const;
