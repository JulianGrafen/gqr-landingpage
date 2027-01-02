import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import type { SeoSiloPageConfig } from '@/config/seo-silo/types';
import { VORLAGE_LANDING_PATH } from '@/config/vorlage-landing';

export const EXCEL_VORLAGE_SILO_CONFIG: SeoSiloPageConfig = {
 slug: 'gefahrstoffverzeichnis-excel-vorlage',
 path: VORLAGE_LANDING_PATH,
 intent: 'excel-intercept',
 seo: {
 title: 'Gefahrstoffverzeichnis Excel-Vorlage: Download & Grenzen',
 description:
 'Excel-Vorlage für das Gefahrstoffverzeichnis nach § 6 GefStoffV zum Download. Dazu: wo Tabellen an Grenzen stoßen und wann Software sinnvoller ist.',
 ogImageAlt:
 'Excel-Vorlage Gefahrstoffverzeichnis — audit-tauglicher Einstieg und Upgrade zu Gefahrstoff-QR',
 canonicalPath: VORLAGE_LANDING_PATH,
 },
 breadcrumb: [
 { label: 'Start', href: '/' },
 { label: 'Excel-Vorlage Gefahrstoffverzeichnis', href: VORLAGE_LANDING_PATH },
 ],
 hero: {
 eyebrow: 'Excel-Vorlage · § 6 GefStoffV · TRGS 400',
 h1: 'Gefahrstoffverzeichnis Excel-Vorlage — strukturiert starten, Grenzen kennen',
 lead:
 'Sie suchen eine Vorlage für Ihr Gefahrstoffverzeichnis? Unsere XLSX enthält Spalten für die Mindestangaben nach § 6 Abs. 12 GefStoffV: Bezeichnung, Einstufung, Mengenbereich, Arbeitsbereich und Verweis auf das Sicherheitsdatenblatt.',
 proofLine:
 'Gut zu wissen: Die Vorlage deckt die Erfassung ab. SDB-Versionen und Änderungen halten Sie selbst nach. Wenn das zu viel wird, übernehmen Sie die Stoffe per PDF-Upload in Gefahrstoff-QR.',
 primaryCta: {
 label: 'Excel-Vorlage herunterladen',
 href: '#vorlage-download',
 external: false,
 },
 trustBullets: [
 'Keine Kreditkarte',
 'Direkt in Excel nutzbar',
 'Struktur für Gefährdungsbeurteilung nach TRGS 400',
 ],
 },
 features: {
 sectionTitle: 'Was die Vorlage abdeckt — und was Sie selbst pflegen müssen',
 sectionSubline:
 'Die XLSX ersetzt keine Sicherheitsfachkraft. Sie liefert die Spalten für den Start, die inhaltliche Pflege bleibt bei Ihnen.',
 items: [
 {
 id: 'pflichtfelder',
 title: 'Mindestangaben nach § 6 GefStoffV',
 description:
 'Produktname, Einstufung mit H-Sätzen, Mengenbereich, Arbeitsbereich und Verweis auf das Sicherheitsdatenblatt. Dazu CAS-Nummer, Signalwort, Hersteller und Lagermenge als aktueller Bestand.',
 },
 {
 id: 'trgs400',
 title: 'Bezug zur Gefährdungsbeurteilung (TRGS 400)',
 description:
 'Das Verzeichnis ist die Grundlage für die Gefährdungsbeurteilung. Die Vorlage erfasst die Stoffe, die Bewertung dokumentieren Sie getrennt.',
 },
 {
 id: 'ausfuellhinweise',
 title: 'Auswahllisten und Ausfüllhinweise',
 description:
 'Signalwort und Einheit wählen Sie aus einer Liste. Das zweite Blatt erklärt jede Spalte. Eine Spalte für die Lagerklasse ergänzen Sie bei Bedarf selbst.',
 },
 {
 id: 'excel-import',
 title: 'Import in Gefahrstoff-QR',
 description:
 'Der Excel-Import übernimmt Produktname, CAS-Nummer, Signalwort und Hersteller. Einstufung, Lagermenge, Arbeitsbereich und Sicherheitsdatenblatt ergänzen Sie in der App. Enthalten im Testzugang, in KMU Pro und SiFa Multi-Mandant, nicht in KMU Basis.',
 },
 ],
 },
 sources: ['gefstoffv-6', 'gefstoffv-14', 'trgs-400', 'trgs-510'],
 faq: [
 {
 question: 'Reicht eine Excel-Vorlage für ein Gefahrstoffverzeichnis nach Vorgaben von § 6 GefStoffV & TRGS?',
 answer:
 'Als Übergangslösung für wenige Stoffe ja — als dauerhaftes System selten. § 6 GefStoffV verlangt aktuelle Informationen aus Sicherheitsdatenblättern. Excel speichert keine Historie mit Revisionsverlauf: Wer welche Zelle wann geändert hat, lässt sich bei Audits kaum belegen. Fehlt die Sicherheitsdatenblatt-Version hinter einem Eintrag, entsteht Haftungsrisiko — nicht wegen der Vorlage, sondern wegen fehlender Nachweiskette.',
 },
 {
 question: 'Warum scheitern Betriebe bei BG-Kontrollen trotz Excel-Liste?',
 answer:
 'Typische Mängel: veraltete Sicherheitsdatenblatt-PDFs ohne Bezug zur Tabellenzeile, fehlende Dokumentation von Rezepturänderungen, keine Historie bei CLP-Umstellung (H-/P-Sätze bei Gemischen), fehlende Unterweisungsnachweise nach § 14 GefStoffV. Prüfer fragen nicht nach der Dateiendung — sie prüfen Nachvollziehbarkeit und Aktualität.',
 },
 {
 question: 'Was muss in die Gefährdungsbeurteilung nach TRGS 400 einfließen?',
 answer:
 'Die GB chemischer Arbeitsstoffe baut auf dem Verzeichnis auf: Exposition, Mengen, Verwendungsart, Schutzmaßnahmen, Substitution. Die Excel-Vorlage hilft bei der Stoffliste — die Bewertung und Dokumentation der Maßnahmen bleiben separate Pflichten. Word-Vorlagen für Betriebsanweisungen kosten SiFa oft hunderte Stunden pro Jahr, wenn Daten aus dem Sicherheitsdatenblatt erneut abgetippt werden.',
 },
 {
 question: 'Ab wann lohnt sich Gefahrstoff-QR statt Excel?',
 answer:
 'Faustregel ab 15–20 Stoffen, mehreren Standorten oder wechselnden Lieferanten: Dann übersteigt die manuelle Pflege die Softwarekosten. GQR extrahiert Daten aus dem Sicherheitsdatenblatt per KI, führt ein Aktivitätsprotokoll und prüft TRGS-510-Lagerkonflikte — mit QR-Notfallpass am Gebinde für Ersthelfer.',
 },
 {
 question: 'Was brauche ich für den Download und wo liegen die Daten bei GQR?',
 answer:
 'Nichts weiter: Ein Klick startet den Download der XLSX, ohne E-Mail-Adresse und ohne Kreditkarte. Was Sie in die Tabelle eintragen, bleibt bei Ihnen.',
 },
 {
 question: 'Wie geht es nach dem Excel-Start mit GQR weiter?',
 answer:
 'Viele Betriebe nutzen die Vorlage für die Erstaufnahme und wechseln bei wachsendem Bestand zu GQR: Sicherheitsdatenblatt hochladen, Felder prüfen, Verzeichnis exportieren — ohne erneutes Abtippen. Der Testzugang umfasst bis zu 3 eigene Sicherheitsdatenblätter ohne Zahlungsdaten.',
 },
 ],
 closingCta: {
 headline: 'Excel war der Start — GQR hält Sie nachweisorientiert',
 subline:
 'Wenn Sicherheitsdatenblatt-Revisionen, CLP-Anpassungen und BG-Nachweise mehr Zeit kosten als Ihre SiFa einplanen kann: testen Sie die automatisierte Alternative.',
 primaryCta: {
 label: REGISTER_CTA_LABEL,
 href: 'https://app.gefahrstoff-qr.de/register',
 external: true,
 },
 disclaimer: 'Unverbindlich · Keine Kreditkarte · KI-Sicherheitsdatenblatt-Import',
 },
};

/** Vergleichstabelle — Excel vs. GQR für Seite 1 */
export const EXCEL_VORLAGE_COMPARISON = {
 targetAudience: 'Betriebe mit Excel-Vorlage oder Tabellenkalkulation',
 rows: [
 {
 criterion: 'Sicherheitsdatenblatt-Historie & Nachweisführung mit Revisionsverlauf',
 manual: 'Dateiversionen auf Laufwerk — kein durchgängiger Änderungsverlauf',
 gqr: 'Aktivitätsprotokoll: wer, wann, welche Sicherheitsdatenblatt-Felder geändert hat',
 },
 {
 criterion: 'Neue CLP-Einstufungen bei Gemischen',
 manual: 'H-/P-Sätze manuell in jeder Zeile nachziehen',
 gqr: 'Extraktion aus aktuellem Sicherheitsdatenblatt — tagesaktuelle P-Sätze im Verzeichnis',
 },
 {
 criterion: 'TRGS 510 Zusammenlagerung',
 manual: 'Matrix manuell — Konflikte leicht übersehen',
 gqr: 'Lagerklassen-Check mit Warnung pro Lagerort',
 },
 {
 criterion: 'BG- und Behördenaudit',
 manual: 'Export ohne Herkunftsnachweis der Daten',
 gqr: 'One-Click-Export mit Sicherheitsdatenblatt-Bezug und Dokumentation',
 },
 {
 criterion: 'Information am Arbeitsplatz',
 manual: 'Sicherheitsdatenblatt im Büro — am Regal nicht abrufbar',
 gqr: 'QR-Notfallpass: GHS, Erste-Hilfe, P-Sätze per Scan am Gebinde',
 },
 ],
} as const;
