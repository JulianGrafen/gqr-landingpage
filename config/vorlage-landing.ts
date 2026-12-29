/**
 * Lead-Magnet: Gefahrstoffverzeichnis Excel-Vorlage
 * URL: /gefahrstoffverzeichnis-excel-vorlage/
 */

export const VORLAGE_LANDING_PATH = '/gefahrstoffverzeichnis-excel-vorlage/';

/** Pfad zur XLSX */
export const VORLAGE_DOWNLOAD_FILE = '/downloads/gefahrstoffverzeichnis-vorlage.xlsx';

export const VORLAGE_DOWNLOAD_NAME = 'Gefahrstoffverzeichnis-Mustervorlage.xlsx';

export const VORLAGE_DOWNLOAD_COPY = {
  submit: 'Excel-Vorlage herunterladen',
  retry: 'Excel-Vorlage erneut herunterladen',
  fileHint: 'XLSX-Datei. Der Download startet direkt, ohne E-Mail-Adresse.',
  successTitle: 'Ihre Excel-Vorlage wird heruntergeladen.',
  accountHint:
    'Im Testzugang laden Sie bis zu 3 Sicherheitsdatenblätter hoch und prüfen die ausgelesenen Angaben, statt sie abzutippen.',
} as const;

export const VORLAGE_LANDING_SEO = {
 title: 'Excel-Vorlage Gefahrstoffverzeichnis: Download | GQR',
 description:
 'Excel-Vorlage: Gefahrstoffverzeichnis für Audit & Gefährdungsbeurteilung. Pflichtfelder-orientiert · Download ohne Registrierung.',
 ogImageAlt:
 'Excel-Vorlage Gefahrstoffverzeichnis — audit-tauglich für Gefährdungsbeurteilung nach GefStoffV',
} as const;

export const VORLAGE_GQR_BENEFITS = [
 {
 title: 'KI-gestützte Sicherheitsdatenblatt-Extraktion',
 description: 'Nie wieder manuell tippen — KI liest Sicherheitsdatenblätter und füllt Pflichtfelder.',
 },
 {
 title: 'Archivierung mit Revisionsverlauf und Prüfsummen',
 description: 'Historie mit Revisionsverlauf: jede Sicherheitsdatenblatt-Version nachvollziehbar für Audits und BG-Prüfungen.',
 },
 {
 title: 'QR-Code für Notfallinfos am Arbeitsplatz',
 description: 'H- und P-Sätze, Lagerklasse und Erste-Hilfe-Infos direkt am Einsatzort per Scan.',
 },
 {
 title: 'Mandanten- und Standortverwaltung',
 description: 'Komplexe Betriebskontexte: mehrere Standorte und Mandanten in einem Compliance-Cockpit.',
 },
] as const;
