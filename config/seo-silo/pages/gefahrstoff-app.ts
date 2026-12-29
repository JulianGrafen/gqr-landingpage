import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import type { SeoSiloPageConfig } from '@/config/seo-silo/types';

export const GEFAHrstoff_APP_SILO_PATH = '/gefahrstoff-app/';

export const GEFAHrstoff_APP_SILO_CONFIG: SeoSiloPageConfig = {
 slug: 'gefahrstoff-app',
 path: GEFAHrstoff_APP_SILO_PATH,
 intent: 'mobile-app',
 seo: {
 title: 'Gefahrstoff App für Betriebe: QR-Scan & Notfallinfos',
 description:
 'Gefahrstoff App für Betriebe: QR-Code am Gebinde scannen, GHS, P-Sätze und Erste Hilfe Ihrer eigenen Stoffe im Browser öffnen, ohne App-Store.',
 ogImageAlt:
 'Gefahrstoff App Gefahrstoff-QR: mobile Notfallansicht mit GHS-Piktogrammen am Einsatzort',
 canonicalPath: GEFAHrstoff_APP_SILO_PATH,
 },
 breadcrumb: [
 { label: 'Start', href: '/' },
 { label: 'Gefahrstoff App', href: GEFAHrstoff_APP_SILO_PATH },
 ],
 hero: {
 eyebrow:
 'Für Werkstatt, Lager und Baustelle · ohne App-Store',
 h1: 'Gefahrstoff App für Betriebe: Stoffinfos per QR-Scan am Gebinde',
 lead:
 'Das Sicherheitsdatenblatt liegt im Büro, der Kanister steht in der Halle. Mit Gefahrstoff-QR scannen Beschäftigte und Ersthelfer den QR-Code am Gebinde und sehen auf dem Smartphone Piktogramme, Erste-Hilfe-Maßnahmen, H- und P-Sätze zu genau diesem Produkt.',
 proofLine:
 'Beschäftigte brauchen Zugang zu Betriebsanweisung und Sicherheitsdatenblatt (§ 14 GefStoffV). Das Sicherheitsdatenblatt darf nach TRGS 555 auch digital bereitstehen.',
 primaryCta: {
 label: REGISTER_CTA_LABEL,
 href: 'https://app.gefahrstoff-qr.de/register',
 external: true,
 },
 secondaryCta: {
 label: 'Scan-Demo ansehen',
 href: '#qr-scan-demo',
 external: false,
 },
 trustBullets: [
 'Öffnet im Browser, keine Installation',
 'Notfallansicht ohne Login',
 'Notruf 112 und Giftnotruf als Taste',
 ],
 },
 features: {
 sectionTitle:
 'Was Beschäftigte nach dem Scan sehen',
 sectionSubline:
 'Die Notfallansicht zeigt die Angaben, die im Gefahrstoffverzeichnis Ihres Betriebs hinterlegt sind.',
 items: [
 {
 id: 'qr-scan',
 title: 'QR-Code am Gebinde',
 description:
 'Der Code klebt am Fass, Kanister oder Regal. Der Scan öffnet direkt die Seite zu diesem Stoff.',
 },
 {
 id: 'ghs',
 title: 'Signalwort und Piktogramme',
 description:
 'Signalwort, GHS-Piktogramme sowie H- und P-Sätze stammen aus dem Sicherheitsdatenblatt Ihres Lieferanten.',
 },
 {
 id: 'erste-hilfe',
 title: 'Erste Hilfe weit oben',
 description:
 'Die Maßnahmen aus Abschnitt 4 des Sicherheitsdatenblatts stehen vor den H- und P-Sätzen. Niemand muss dafür ein PDF durchsuchen.',
 },
 {
 id: 'ba',
 title: 'Betriebsanweisung und Sicherheitsdatenblatt',
 description:
 'Sind beide Dokumente hinterlegt, lassen sie sich aus der Notfallansicht öffnen.',
 },
 {
 id: 'kataster-mobil',
 title: 'Verzeichnis auch unterwegs',
 description:
 'Angemeldete Nutzer rufen das Gefahrstoffverzeichnis im Browser auf, am Rechner wie am Smartphone.',
 },
 {
 id: 'notruf',
 title: 'Notruf und Giftnotruf',
 description:
 'Am unteren Rand stehen Tasten für die 112 und den Giftnotruf. Ein Tippen startet den Anruf.',
 },
 ],
 },
 sources: ['gefstoffv-6', 'gefstoffv-14', 'trgs-555'],
 faq: [
 {
 question: 'Welche Gefahrstoff App eignet sich für Betriebe?',
 answer:
 'Das hängt vom Zweck ab. Nachschlage-Apps von Behörden enthalten allgemeine Stoffdaten für Einsatzkräfte und Fachleute. Im Betrieb geht es um die Produkte, die dort tatsächlich verwendet werden. Gefahrstoff-QR zeigt nach dem Scan die Angaben aus Ihrem eigenen Gefahrstoffverzeichnis.',
 },
 {
 question: 'Müssen Mitarbeiter eine App installieren?',
 answer:
 'Nein. Die Smartphone-Kamera liest den QR-Code, die Stoffansicht öffnet sich im Browser. Ein Login ist für die Notfallansicht nicht nötig. Das Gerät braucht am Scan-Ort eine Internetverbindung.',
 },
 {
 question: 'Reicht ein ausgedrucktes Sicherheitsdatenblatt im Ordner?',
 answer:
 'Ein Ordner ist zulässig, wenn die Beschäftigten Zugang dazu haben und die Blätter aktuell sind. Sicherheitsdatenblätter dürfen nach TRGS 555 Nummer 4 auch digital bereitstehen. Die Betriebsanweisung ersetzt das Sicherheitsdatenblatt nicht: Sie muss zusätzlich vorliegen, möglichst in der Nähe des Arbeitsplatzes.',
 },
 {
 question: 'Was sehen Ersthelfer nach dem Scan?',
 answer:
 'Signalwort, Produktname, Piktogramme und die Erste-Hilfe-Maßnahmen aus Abschnitt 4 des Sicherheitsdatenblatts, darunter H- und P-Sätze sowie die hinterlegten Dokumente. Tasten für 112 und Giftnotruf bleiben am unteren Rand sichtbar. Die Ansicht dient der Erstinformation und ersetzt keine ärztliche Hilfe.',
 },
 {
 question: 'Funktioniert das auch auf der Baustelle?',
 answer:
 'Ja, solange das Smartphone Internetempfang hat. Der QR-Code klebt am Gebinde und bleibt damit beim Stoff, auch wenn der Container umzieht. Für Bereiche ohne Empfang sollten Betriebsanweisung und Sicherheitsdatenblatt zusätzlich ausgedruckt vorliegen.',
 },
 {
 question: 'Was ist der Unterschied zur Gefahrstoffkataster Software?',
 answer:
 'Es sind zwei Seiten derselben Anwendung. Im Kataster pflegt der Betrieb Stoffe, Lagerorte und Sicherheitsdatenblätter. Die App-Ansicht zeigt den Beschäftigten den passenden Ausschnitt am Gebinde. Eine getrennte Pflege gibt es nicht.',
 },
 {
 question: 'Wie starte ich mit QR-Codes am Gebinde?',
 answer:
 'Sicherheitsdatenblatt hochladen, ausgelesene Angaben prüfen, Etikett mit QR-Code drucken und aufkleben. Im Testzugang geht das mit bis zu 3 Sicherheitsdatenblättern, ohne Kreditkarte. Dauerhaft aktive QR-Codes gibt es ab KMU Basis.',
 },
 ],
 closingCta: {
 headline:
 'Testen Sie den Scan an einem Gebinde aus Ihrem Betrieb',
 subline:
 'Ein Sicherheitsdatenblatt hochladen, Angaben prüfen, QR-Code drucken und mit dem eigenen Smartphone scannen.',
 primaryCta: {
 label: REGISTER_CTA_LABEL,
 href: 'https://app.gefahrstoff-qr.de/register',
 external: true,
 },
 disclaimer:
 'Unverbindlich · Keine Kreditkarte · Bis zu 3 Sicherheitsdatenblätter im Test',
 },
};

/** Abgrenzung zu Nachschlage-Apps: Google zeigt für "gefahrstoff app" überwiegend Behörden- und Store-Apps. */
export const GEFAHrstoff_APP_TYPES = {
 id: 'app-arten',
 eyebrow: 'Auswahlhilfe',
 title: 'Welche Gefahrstoff App brauchen Sie?',
 intro:
 'Unter dem Begriff laufen drei Arten von Anwendungen. Sie ergänzen sich, ersetzen einander aber nicht.',
 items: [
 {
 lead: 'Stoffauskunft für Einsatzkräfte:',
 text: 'Apps von Behörden liefern allgemeine Daten zu vielen Stoffen und Gemischen. Lagerort, Mengen und die Betriebsanweisung aus Ihrem Betrieb kennen sie nicht.',
 },
 {
 lead: 'Hilfen für die Gefährdungsbeurteilung:',
 text: 'Sie unterstützen Fachleute bei der Bewertung einer Tätigkeit. Ein Gefahrstoffverzeichnis nach § 6 GefStoffV führen sie nicht zwangsläufig.',
 },
 {
 lead: 'Betriebliche Gefahrstoff App:',
 text: 'Sie zeigt Beschäftigten die Angaben zu den Produkten, die im eigenen Betrieb stehen. So arbeitet Gefahrstoff-QR: Das Verzeichnis pflegen Sie am Rechner, der QR-Code am Gebinde öffnet die passende Stoffansicht auf dem Smartphone.',
 },
 ],
} as const;

export const GEFAHrstoff_APP_COMPARISON = {
 targetAudience: 'Werkstatt, Lager und Baustelle',
 rows: [
 {
 criterion: 'Ort der Information',
 manual: 'Ordner im Büro oder Ausdruck am Regal',
 gqr: 'QR-Code am Gebinde',
 },
 {
 criterion: 'Neues Sicherheitsdatenblatt',
 manual: 'Jeden Ausdruck einzeln austauschen',
 gqr: 'Im Verzeichnis ersetzen, der QR-Code bleibt gleich',
 },
 {
 criterion: 'Erste Hilfe',
 manual: 'Abschnitt 4 im Sicherheitsdatenblatt suchen',
 gqr: 'Steht in der Notfallansicht vor den H- und P-Sätzen',
 },
 {
 criterion: 'Betriebsanweisung',
 manual: 'Aushang am Arbeitsplatz',
 gqr: 'Aus der Notfallansicht abrufbar, wenn hinterlegt',
 },
 {
 criterion: 'Ohne Internetempfang',
 manual: 'Funktioniert',
 gqr: 'Funktioniert nicht, dafür Ausdruck bereithalten',
 },
 ],
} as const;
