import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import type { SeoSiloPageConfig } from '@/config/seo-silo/types';

export const KATASTER_SOFTWARE_SILO_PATH = '/gefahrstoffkataster-software/';

export const KATASTER_SOFTWARE_SILO_CONFIG: SeoSiloPageConfig = {
 slug: 'gefahrstoffkataster-software',
 path: KATASTER_SOFTWARE_SILO_PATH,
 intent: 'software-buy',
 seo: {
 title: 'Gefahrstoffkataster Software: § 6, TRGS 510 & QR-Codes',
 description:
 'Gefahrstoffkataster Software im Browser: KI-gestützter SDB-Import, Verzeichnis nach § 6 GefStoffV mit Versionsstand, TRGS 510 & QR-Codes. Jetzt testen.',
 ogImageAlt:
 'Cloud Gefahrstoffmanagement Software Gefahrstoff-QR — Dashboard mit Sicherheitsdatenblatt-Status und Compliance-KPIs',
 canonicalPath: KATASTER_SOFTWARE_SILO_PATH,
 },
 breadcrumb: [
 { label: 'Start', href: '/' },
 { label: 'Gefahrstoffkataster Software', href: KATASTER_SOFTWARE_SILO_PATH },
 ],
 hero: {
 eyebrow: 'Gefahrstoffkataster-Software · § 6 GefStoffV',
 h1: 'Gefahrstoffkataster Software: Sicherheitsdatenblatt hochladen statt abtippen',
 lead:
 'In Excel veralten SDB-Versionen, und niemand sieht, wer was geändert hat. Gefahrstoff-QR führt beides in einem Verzeichnis zusammen. Sie prüfen und geben frei.',
 proofLine:
 'Rechenbeispiel: 50 Stoffe × 20 Minuten manuelles Abtippen = über 16 Stunden Ersterfassung, dazu die laufende Pflege.',
 primaryCta: {
 label: REGISTER_CTA_LABEL,
 href: 'https://app.gefahrstoff-qr.de/register',
 external: true,
 },
 secondaryCta: {
 label: 'ROI vergleichen',
 href: '#silo-roi',
 external: false,
 },
 },
 features: {
 sectionTitle: 'Was professionelle Gefahrstoffkataster-Software leisten muss',
 sectionSubline:
 'Checkliste für die Anbieterauswahl — abgeleitet aus GefStoffV, TRGS 400, TRGS 510 und Praxis bei BG-Kontrollen.',
 items: [
 {
 id: 'cloud',
 title: 'Cloud Gefahrstoffmanagement ohne Installation',
 description:
 'Browserbasiert statt On-Premise: Schnell startklar auf Desktop, Tablet und Smartphone — keine Server-Projekte, keine Client-Rollouts.',
 },
 {
 id: 'sdb-import',
 title: 'KI-gestützter Sicherheitsdatenblatt-Workflow',
 description:
 'Strukturierte Daten aus dem PDF — H-/P-Sätze, Lagerklasse, WGK — ohne Copy-Paste. Tagesaktuelle P-Sätze statt veralteter Excel-Zellen.',
 },
 {
 id: 'revision',
 title: 'Nachweisführung mit Revisionsverlauf & Aktivitätsprotokoll',
 description:
 'Nachvollziehbar, wer wann welche Sicherheitsdatenblatt-Version hochgeladen oder Felder geändert hat — entscheidend bei Arbeitsunfällen und Audits.',
 },
 {
 id: 'verzeichnis',
 title: '§ 6 GefStoffV Verzeichnis & Export',
 description:
 'Durchsuchbares Kataster mit Filter, KMR-Hinweisen und Export als PDF und Excel für die nächste Begehung.',
 },
 {
 id: 'trgs510',
 title: 'TRGS 510 Lagerlogik',
 description:
 'Lagerklassen aus dem Sicherheitsdatenblatt, automatische Konfliktprüfung pro Lagerort — statt manueller Matrixsuche im Ordner.',
 },
 {
 id: 'unterweisung',
 title: 'Bezug zu Unterweisung (§ 14 GefStoffV)',
 description:
 'Verzeichnis als Basis für Unterweisungsinhalte — weniger Word-Betriebsanweisung-Pflege, wenn Daten aus dem Sicherheitsdatenblatt zentral und aktuell liegen.',
 },
 {
 id: 'notfall',
 title: 'Information am Arbeitsplatz',
 description:
 'QR-Notfallpass am Gebinde: Ersthelfer greifen auf GHS, Erste-Hilfe und P-Sätze zu — nicht auf Ordner im Büro.',
 },
 ],
 },
 sources: ['gefstoffv-6', 'trgs-400', 'trgs-510', 'trgs-555'],
 faq: [
 {
 question: 'Was ist Gefahrstoffkataster Software?',
 answer:
 'Eine Anwendung, in der Gefahrstoffverzeichnis nach § 6 GefStoffV, Sicherheitsdatenblätter und Betriebsanweisungen nach TRGS 555 auf derselben Datenbasis liegen, statt in getrennten Excel-, Word- und PDF-Dateien. Chemikalienkataster Software meint in der Praxis dasselbe.',
 },
 {
 question: 'Was unterscheidet Gefahrstoffkataster-Software von Excel?',
 answer:
 'Excel erfasst Stoffe — es führt sie nicht. Keine Sicherheitsdatenblatt-Historie mit Revisionsverlauf-Historie, keine automatische CLP-Aktualisierung, keine TRGS-510-Prüfung, kein Nachweis der Datenherkunft beim Export. Software adressiert genau die Mängel, die bei BG-Kontrollen zu Beanstandungen führen: fehlende Aktualität, undokumentierte Änderungen, getrennte Ablage von Sicherheitsdatenblatt-PDF und Tabellenzeile.',
 },
 {
 question: 'Lohnt sich GQR für kleine Betriebe mit unter 20 Stoffen?',
 answer:
 'Abhängig von Update-Frequenz und Haftungsexposition. Auch kleine Betriebe mit wenigen, aber hochriskanten Stoffen profitieren von schnellem Sicherheitsdatenblatt-Import und QR-Notfallpass. Der Testzugang erlaubt einen Realitätscheck ohne IT-Projekt — ob sich der Wechsel lohnt, sehen Sie am Aufwand für die nächste Sicherheitsdatenblatt-Runde.',
 },
 {
 question: 'Wie unterstützt GQR die Gefährdungsbeurteilung nach TRGS 400?',
 answer:
 'Das Verzeichnis liefert die strukturierte Stoffbasis für die GB chemischer Arbeitsstoffe: Mengen, Einsatzbereiche, Kennzeichnung, Schutzmaßnahmen aus dem Sicherheitsdatenblatt. GQR ersetzt nicht die fachliche Bewertung der SiFa — aber es reduziert die Zeit für Datensammlung und hält Informationen verknüpft statt in Excel-, Word- und PDF-Inseln.',
 },
 {
 question: 'Sind die Daten audit- und für Audits exportierbar?',
 answer:
 'Ja. Das Verzeichnis exportiert mit Bezug zum hinterlegten Sicherheitsdatenblatt. Das Aktivitätsprotokoll dokumentiert Änderungen. Das ist der Unterschied zu einem Excel-Export ohne Herkunftsnachweis — Prüfer fragen nach Nachvollziehbarkeit, nicht nach Dateiformat.',
 },
 {
 question: 'Wie schnell ist der Umstieg von Excel?',
 answer:
 'Typisch: Bestands-Sicherheitsdatenblätter hochladen, extrahierte Felder prüfen, Lagerorte zuordnen — erste Stoffe oft in einem Vormittag. Kein ERP-Integrationszwang für den Start. SiFa-Zeit fließt in fachliche Freigabe, nicht in Abtippen.',
 },
 {
 question: 'Was kostet Gefahrstoff-QR?',
 answer:
 'Im Testzugang prüfen Sie bis zu 3 eigene Sicherheitsdatenblätter ohne Kreditkarte. Professional-Pakete skalieren mit Nutzerzahl und Standorten — in der Regel deutlich unter dem Jahresaufwand einer SiFa für manuelle Excel- und Word-Pflege. Konkrete Preise finden Sie auf der Homepage unter Preise.',
 },
 ],
 closingCta: {
 headline: 'Nachvollziehbare Änderungen statt Tabellenpflege',
 subline:
 'Testen Sie GQR mit Ihren echten Sicherheitsdatenblätter — und vergleichen Sie den Pflegeaufwand mit Ihrem Excel-Kataster.',
 primaryCta: {
 label: REGISTER_CTA_LABEL,
 href: 'https://app.gefahrstoff-qr.de/register',
 external: true,
 },
 disclaimer: 'Unverbindlich · Keine Kreditkarte · Hosting in Deutschland (inkl. AVV) · Made in Germany',
 },
};

export const KATASTER_SOFTWARE_COMPARISON = {
 targetAudience: 'SiFa, Betriebsleitung und Einkauf bei Software-Evaluierung',
 rows: [
 {
 criterion: 'Implementierungsaufwand',
 manual: 'Listen importieren, Spalten anpassen, Sicherheitsdatenblätter manuell verknüpfen',
 gqr: 'Sicherheitsdatenblatt hochladen, Felder prüfen — kein Abtipp-Marathon',
 },
 {
 criterion: 'Jährliche Sicherheitsdatenblatt-Revision (§ 6)',
 manual: 'Jede Zeile manuell gegen neues PDF prüfen',
 gqr: 'Upload neuer Version, Diff im Aktivitätsprotokoll',
 },
 {
 criterion: 'Neue CLP-Einstufungen bei Gemischen',
 manual: 'H-/P-Sätze in jeder Zeile nachziehen — Fehlerquote steigt',
 gqr: 'Extraktion aus aktuellem Sicherheitsdatenblatt, einheitliche Felder',
 },
 {
 criterion: 'Betriebsanweisungen (TRGS 555)',
 manual: 'Word-Vorlagen pro Stoff neu pflegen — hunderte SiFa-Stunden/Jahr',
 gqr: 'Daten aus dem Sicherheitsdatenblatt als Betriebsanweisung-Grundlage, Ergänzung betriebsspezifisch',
 },
 {
 criterion: 'ROI über 3 Jahre',
 manual: 'Steigende Pflegekosten mit jedem Stoff und Standort',
 gqr: 'Marginaler Mehraufwand pro neuem Sicherheitsdatenblatt — planbare SiFa-Zeit',
 },
 ],
} as const;
