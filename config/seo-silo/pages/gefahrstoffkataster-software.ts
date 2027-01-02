import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import type { SeoSiloPageConfig } from '@/config/seo-silo/types';

export const KATASTER_SOFTWARE_SILO_PATH = '/gefahrstoffkataster-software/';

export const KATASTER_SOFTWARE_SILO_CONFIG: SeoSiloPageConfig = {
 slug: 'gefahrstoffkataster-software',
 path: KATASTER_SOFTWARE_SILO_PATH,
 intent: 'software-buy',
 seo: {
 title: 'Gefahrstoffkataster & Gefahrstoffverzeichnis Software',
 description:
 'Gefahrstoffkataster Software im Browser: Gefahrstoffverzeichnis nach § 6 GefStoffV aus SDB-PDFs, Versionsstand, TRGS 510 und Export. Jetzt testen.',
 ogImageAlt:
 'Gefahrstoffkataster Software Gefahrstoff-QR: Dashboard mit Status der Sicherheitsdatenblätter',
 canonicalPath: KATASTER_SOFTWARE_SILO_PATH,
 },
 breadcrumb: [
 { label: 'Start', href: '/' },
 { label: 'Gefahrstoffkataster Software', href: KATASTER_SOFTWARE_SILO_PATH },
 ],
 hero: {
 eyebrow: 'Für KMU und SiFas · Verzeichnis nach § 6 GefStoffV',
 h1: 'Gefahrstoffkataster Software: Sicherheitsdatenblatt hochladen statt abtippen',
 lead:
 'Sie laden das PDF Ihres Lieferanten hoch, die KI trägt die Angaben ins Gefahrstoffverzeichnis ein. Sie prüfen und geben frei. Kommt eine neue Version, bleibt die alte im Verlauf erhalten.',
 proofLine:
 'Tarife ab 49 € im Monat bei Jahreszahlung, zzgl. MwSt.',
 primaryCta: {
 label: REGISTER_CTA_LABEL,
 href: 'https://app.gefahrstoff-qr.de/register',
 external: true,
 },
 secondaryCta: {
 label: 'Aufwand berechnen',
 href: '#silo-roi',
 external: false,
 },
 },
 features: {
 sectionTitle: 'Was Sie mit Gefahrstoff-QR erledigen',
 sectionSubline:
 'Vom Sicherheitsdatenblatt bis zum QR-Code am Gebinde, im Browser und ohne Installation.',
 items: [
 {
 id: 'sdb-import',
 title: 'Sicherheitsdatenblatt hochladen',
 description:
 'Die KI liest unter anderem H- und P-Sätze, Lagerklasse und Wassergefährdungsklasse aus dem PDF. Neben den Feldern steht der SDB-Abschnitt, damit Sie nachprüfen können.',
 },
 {
 id: 'verzeichnis',
 title: 'Verzeichnis nach § 6 GefStoffV',
 description:
 'Bezeichnung, Einstufung, aktuelle Lagermenge, Arbeitsbereich und Verweis auf das Sicherheitsdatenblatt stehen in einer durchsuchbaren Liste. CMR-Stoffe sind gekennzeichnet. Die Mengenbereiche nach § 6 Abs. 12 GefStoffV halten Sie gesondert fest.',
 },
 {
 id: 'trgs510',
 title: 'Zusammenlagerung je Lagerort',
 description:
 'Die Software vergleicht die Lagerklassen an einem Lagerort nach TRGS 510 und zeigt mögliche Konflikte an. Die Bewertung bleibt bei Ihnen.',
 },
 {
 id: 'revision',
 title: 'Wer hat wann was geändert?',
 description:
 'Das Aktivitäten-Protokoll zeigt Nutzer, Zeitpunkt und Änderung. Frühere Versionen des Sicherheitsdatenblatts bleiben im Revisionsverlauf abrufbar.',
 },
 {
 id: 'export',
 title: 'Export als PDF und Excel',
 description:
 'Für die Begehung oder die Übergabe an die Aufsicht exportieren Sie das Verzeichnis ab KMU Basis als PDF oder Excel-Datei.',
 },
 {
 id: 'notfall',
 title: 'QR-Code am Gebinde',
 description:
 'Beschäftigte und Ersthelfer scannen den Code und sehen Piktogramme, Erste Hilfe, H- und P-Sätze auf dem Smartphone.',
 },
 ],
 },
 sources: ['gefstoffv-6', 'trgs-400', 'trgs-510', 'trgs-555'],
 faq: [
 {
 question: 'Was ist Gefahrstoffkataster Software?',
 answer:
 'Eine Anwendung, in der Gefahrstoffverzeichnis, Sicherheitsdatenblätter und Betriebsanweisungen zusammenliegen, statt in getrennten Excel-, Word- und PDF-Dateien. Gefahrstoffkataster, Chemikalienkataster und Gefahrstoffverzeichnis meinen im Betrieb meist dasselbe. Die Gefahrstoffverordnung spricht vom Verzeichnis.',
 },
 {
 question: 'Ist Gefahrstoff-QR eine Gefahrstoffdatenbank?',
 answer:
 'Ja, für die Stoffe Ihres eigenen Betriebs. Die Daten kommen aus den Sicherheitsdatenblättern Ihrer Lieferanten. Eine vorbefüllte Stoffdatenbank zum Nachschlagen wie GESTIS ist es nicht. Beides ergänzt sich.',
 },
 {
 question: 'Darf ich das Verzeichnis auch in Excel führen?',
 answer:
 'Ja. § 6 GefStoffV schreibt die Angaben vor, nicht das Werkzeug. Für wenige Stoffe, die sich selten ändern, kann eine Tabelle genügen. Aufwendig wird es, wenn Lieferanten neue Sicherheitsdatenblätter schicken, mehrere Personen in der Datei arbeiten oder Sie einen früheren Stand belegen möchten.',
 },
 {
 question: 'Lohnt sich das bei weniger als 20 Stoffen?',
 answer:
 'Das hängt davon ab, wie oft sich Ihre Stoffe ändern und wer die Informationen vor Ort braucht. Laden Sie im Testzugang bis zu 3 eigene Sicherheitsdatenblätter hoch und vergleichen Sie das Ergebnis mit Ihrer Tabelle.',
 },
 {
 question: 'Ersetzt die Software die Gefährdungsbeurteilung?',
 answer:
 'Nein. Das Verzeichnis liefert Stoffdaten, mit denen Sie die Gefährdungsbeurteilung nach TRGS 400 vorbereiten. Welche Gefährdung bei einer Tätigkeit entsteht und welche Maßnahmen nötig sind, beurteilt der Arbeitgeber mit fachkundiger Unterstützung.',
 },
 {
 question: 'Wie läuft der Umstieg von Excel ab?',
 answer:
 'Sie laden die vorhandenen Sicherheitsdatenblätter hoch, prüfen die ausgelesenen Felder und ordnen Lagerorte und Mengen zu. Eine Anbindung an ein ERP-System brauchen Sie dafür nicht. Ihre Excel-Liste können Sie bis zum Abschluss weiterführen.',
 },
 {
 question: 'Was kostet Gefahrstoff-QR?',
 answer:
 'Im Testzugang prüfen Sie bis zu 3 eigene Sicherheitsdatenblätter ohne Kreditkarte. KMU Basis kostet 59 € im Monat (49 € bei Jahreszahlung), KMU Pro 119 € (99 €), SiFa Multi-Mandant 189 € (159 €), jeweils zzgl. MwSt. Den Leistungsumfang je Tarif zeigt die Preisseite.',
 },
 ],
 closingCta: {
 headline: 'Prüfen Sie es mit Ihren eigenen Sicherheitsdatenblättern',
 subline:
 'Laden Sie bis zu 3 Datenblätter hoch und vergleichen Sie das Ergebnis mit Ihrer Excel-Liste.',
 primaryCta: {
 label: REGISTER_CTA_LABEL,
 href: 'https://app.gefahrstoff-qr.de/register',
 external: true,
 },
 disclaimer: 'Unverbindlich · Keine Kreditkarte · Hosting in Deutschland (inkl. AVV)',
 },
};
