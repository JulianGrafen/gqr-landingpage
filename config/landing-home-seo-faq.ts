import type { SeoFaqItem } from '@/lib/seo/seo-faq-types';
import { PRICING_TRIAL_VALUE_PROPOSITION } from '@/config/pricing-trial-copy';
import { formatEuroAmount, SIFA_MANDANT_INCLUDED, SIFA_MANDANT_EXTENSION_LABEL } from '@/config/sifa-mandant-pricing';
import { PRICING_SECTION_LEGAL_LINE } from '@/config/pricing-vat';
import { describePlanPricesForText } from '@/lib/pricing-config';

/**
 * Homepage FAQPage (AEO): jede Antwort beginnt mit einer direkten, zitierfähigen Kernaussage.
 * Wird per `npm run sync:home` in index.html gerendert (sichtbare #faq und FAQPage JSON-LD aus derselben Quelle).
 * Copy-Regeln: keine Gedankenstriche; Compliance-Begriffe laut AGENTS.md.
 *
 * Aufteilung: Kauf-FAQs sind sofort sichtbar, Fachfragen stehen hinter einem Toggle,
 * bleiben aber im DOM und vollständig im FAQPage-Schema (`LANDING_HOME_SEO_FAQ`).
 */

/** Die wichtigsten Kauf-Fragen (SiFa & KMU), standardmäßig sichtbar. */
export const LANDING_HOME_PURCHASE_FAQ: readonly SeoFaqItem[] = [
  {
    question: 'Eignet sich Gefahrstoff-QR für externe SiFas mit mehreren Mandanten?',
    answer:
      'Ja, Gefahrstoff-QR bietet für externe SiFas und Ingenieurbüros eine Multi-Mandanten-Verwaltung, in der Kundenbetriebe als Mandanten, darunter Werke und Arbeitsbereiche bzw. Tätigkeiten strikt getrennt geführt werden. Stofflisten Ihrer Kunden übernehmen Sie per Excel-Import, auch wenn noch Sicherheitsdatenblätter fehlen. Über den Filter „Ohne SDB-PDF“ sehen Sie, wo noch etwas nachzureichen ist.',
  },
  {
    question: 'Wie viele Mandantenbetriebe sind im SiFa Multi-Mandant-Tarif enthalten?',
    answer: `Im SiFa Multi-Mandant-Tarif sind bis zu ${SIFA_MANDANT_INCLUDED} Mandantenbetriebe im Grundpreis enthalten (189 €/Monat oder 159 €/Monat bei Jahreszahlung, jeweils zzgl. MwSt.). Das deckt rund 90 % aller freiberuflichen Einzel-SiFas ohne Aufpreis ab. ${SIFA_MANDANT_EXTENSION_LABEL}. Beispiel bei Jahreszahlung: 35 Firmen ${formatEuroAmount(317)}/Monat, 55 Firmen ${formatEuroAmount(475)}/Monat.`,
  },
  {
    question: 'Ersetzt die KI-Auswertung die fachliche Prüfung nach TRGS 555 und § 14 GefStoffV?',
    answer:
      'Nein, Gefahrstoff-QR erstellt aus dem Sicherheitsdatenblatt des Lieferanten strukturierte Entwürfe, die fachliche Prüfung bleibt beim Menschen. Jeder KI-gestützte Entwurf (gemäß TRGS 555) ist eine Vorprüfung. Sie passen ihn an die Bedingungen am Arbeitsplatz an. Die SiFa prüft fachlich, der Arbeitgeber gibt frei (§ 14 GefStoffV).',
  },
  {
    question: 'Können Unternehmen und SiFas Gefahrstoff-QR auf Rechnung beziehen?',
    answer:
      'Ja, neben der direkten Online-Buchung können Geschäftskunden und SiFas im Multi-Mandanten-Tarif per monatlicher PDF-Rechnung und Überweisung zahlen. Eine langfristige Vertragsbindung besteht nicht, die Pakete sind monatlich kündbar. Das Angebot richtet sich ausschließlich an Unternehmen, Gewerbetreibende und freiberufliche Sicherheitsfachkräfte (§ 14 BGB).',
  },
  {
    question: 'Wo werden die Daten gehostet und gibt es einen AVV?',
    answer:
      'Die Daten werden in Deutschland (Frankfurt am Main) gehostet, ein Auftragsverarbeitungsvertrag (AVV) nach Art. 28 DSGVO ist inklusive. Die Verbindung ist verschlüsselt, Konten lassen sich mit Zwei-Faktor-Authentifizierung schützen. Details zu Zweckbindung und Löschfristen stehen in der Datenschutzerklärung.',
  },
  {
    question: 'Kann ich Gefahrstoff-QR vor dem Kauf testen und meine Daten exportieren?',
    answer: `Ja, die Gefahrstoffkataster Software lässt sich im Testzugang ohne Kreditkarte ausprobieren: ${PRICING_TRIAL_VALUE_PROPOSITION}. Für Exporte ohne Testkennzeichnung, Excel und dauerhafte QR-Links wählen Sie anschließend einen KMU- oder SiFa-Tarif. In den bezahlten Tarifen exportieren Sie Ihre Katasterdaten jederzeit vollständig als Excel und PDF, ohne Vendor-Lock-in.`,
  },
];

/** SEO- und Grundlagenfragen: hinter dem Toggle „Weitere Fachfragen anzeigen“, im DOM und im Schema. */
export const LANDING_HOME_EXPERT_FAQ: readonly SeoFaqItem[] = [
  {
    question: 'Wie unterstützt Gefahrstoff-QR beim Gefahrstoffverzeichnis nach § 6 GefStoffV?',
    answer:
      'Gefahrstoff-QR ist eine browserbasierte Software, die aus Sicherheitsdatenblättern einen KI-gestützten Entwurf für das Gefahrstoffverzeichnis nach § 6 GefStoffV erstellt. Die Angaben werden mit Verweis auf den jeweiligen SDB-Abschnitt ausgelesen, den Tätigkeiten und Arbeitsbereichen zugeordnet und als PDF oder Excel inklusive GHS-Piktogrammen exportiert. Die SiFa prüft fachlich, der Arbeitgeber gibt frei.',
  },
  {
    question: 'Was ist eine Gefahrstoffmanagement Software?',
    answer:
      'Eine Gefahrstoffmanagement Software ist ein digitales System, mit dem Betriebe ihr Gefahrstoffverzeichnis nach § 6 GefStoffV, die zugehörigen Sicherheitsdatenblätter, Betriebsanweisungen und Lagerinformationen an einer Stelle führen. Gegenüber Excel-Listen bietet sie Versionierung, Erinnerungen an SDB-Aktualisierungen und einen Revisionsverlauf. Gefahrstoff-QR läuft im Browser und erstellt aus dem Sicherheitsdatenblatt eine Vorprüfung zur fachlichen Freigabe durch den Arbeitgeber.',
  },
  {
    question:
      'Welche Pflichtangaben muss ein Gefahrstoffverzeichnis nach § 6 Abs. 12 GefStoffV enthalten?',
    answer:
      'Ein Gefahrstoffverzeichnis nach § 6 Abs. 12 GefStoffV enthält mindestens die Bezeichnung des Gefahrstoffs, die Einstufung bzw. die gefährlichen Eigenschaften (GHS-Gefahrenklassen und -kategorien), die verwendeten Mengenbereiche im Betrieb, die betroffenen Arbeitsbereiche und einen Verweis auf das aktuelle Sicherheitsdatenblatt. In Excel fehlen häufig die Verknüpfung zur gültigen SDB-Version und Zeitstempel pro Änderung. Gefahrstoff-QR liest Bezeichnung und Einstufung als Vorprüfung zur fachlichen Freigabe durch den Arbeitgeber aus dem SDB-PDF aus und führt einen Revisionsverlauf. Arbeitsbereich und aktuelle Lagermenge tragen Sie in der Software ein, die Mengenbereiche halten Sie gesondert fest.',
  },
  {
    question: 'Wie oft muss das Gefahrstoffverzeichnis aktualisiert werden?',
    answer:
      'Das Gefahrstoffverzeichnis muss bei wesentlichen Änderungen fortgeschrieben und mindestens einmal jährlich überprüft werden. Wesentliche Änderungen sind zum Beispiel neue Stoffe, geänderte Mengen oder Arbeitsbereiche und neue Versionen des Sicherheitsdatenblatts. Gefahrstoff-QR erinnert an fällige SDB-Aktualisierungen und dokumentiert jede Änderung mit Zeitstempel und Nutzer.',
  },
  {
    question: 'Reicht Excel als Gefahrstoffverzeichnis aus?',
    answer:
      'Excel kann die Pflichtfelder abbilden, deckt aber laufende Aktualität, Versionierung der Sicherheitsdatenblätter und den Nachweis von Änderungen nur mit viel Handarbeit ab. Genau diese Punkte prüfen SiFa und Aufsichtsbehörden bei Betriebsprüfungen. Gefahrstoff-QR führt KI-gestützte Extraktion, fachliche Freigabe und den PDF-Export des Verzeichnisses in einer Datenbasis zusammen, ohne Abtipp-Marathon.',
  },
  {
    question: 'Wie dokumentiere ich die Zusammenlagerungsprüfung nach TRGS 510?',
    answer:
      'Nach TRGS 510 gleichen Sie die Lagerklassen (LGK) der Stoffe über die Zusammenlagerungstabelle ab, und zwar bei jeder neuen Charge oder Lagerplatzänderung erneut. Ein Screenshot oder Excel-Hinweis zeigt bei Audits selten, welche Kombination zum Prüfzeitpunkt bewertet wurde. Gefahrstoff-QR ordnet Stoffe ihrer Lagerklasse zu und weist pro Lagerort auf mögliche Konflikte hin. Die Lagerentscheidung trifft die SiFa / Fachkraft, die Verantwortung liegt beim Arbeitgeber.',
  },
  {
    question: 'Woran erkennt eine Betriebsprüfung, dass das Gefahrstoffverzeichnis veraltet ist?',
    answer:
      'Prüfer vergleichen Verzeichnisstand, SDB-Versionen und Arbeitsbereiche mit der Situation vor Ort. Abweichungen zwischen Etikett, Lagerort und dokumentiertem Eintrag gelten als Organisationsverschulden. Ordner mit PDFs oder unversionierte Excel-Listen zeigen selten, wer wann welches Feld geändert hat. Gefahrstoff-QR protokolliert Revisionen, fordert SDB-Updates zyklisch an und verknüpft jeden Eintrag mit der gültigen SDB-Version.',
  },
  {
    question: 'Was kostet Gefahrstoff-QR?',
    answer:
      `Einstieg über den Testzugang: ${PRICING_TRIAL_VALUE_PROPOSITION}. ${describePlanPricesForText()} ${PRICING_SECTION_LEGAL_LINE}`,
  },
  {
    question: 'Unterstützt Gefahrstoff-QR auch TRGS 555, TRGS 600 und REACH?',
    answer:
      'Ja, im Rahmen der Vorprüfung. Die Einstufung erfolgt nach CLP-Verordnung, REACH-relevante Daten wie die UFI können geführt werden. Gefahrstoff-QR unterstützt bei TRGS 510 (Lagerung), TRGS 555 (Betriebsanweisung als Entwurf zur fachlichen Freigabe) und TRGS 600 (Hinweise zur Substitutionsprüfung bei KMR-Stoffen). Die SiFa prüft fachlich, der Arbeitgeber gibt frei.',
  },
  {
    question: 'Ist Gefahrstoff-QR auch eine Chemikalienkataster Software?',
    answer:
      'Ja, Chemikalienkataster, Gefahrstoffkataster und Gefahrstoffverzeichnis bezeichnen in der Praxis dieselbe Liste nach § 6 GefStoffV. Gefahrstoff-QR führt sie als digitale Gefahrstoffdatenbank mit Einstufung, aktueller Lagermenge, Arbeitsbereich, Verweis auf das aktuelle Sicherheitsdatenblatt und Revisionsverlauf. Die Mengenbereiche nach § 6 Abs. 12 GefStoffV halten Sie gesondert fest. Einen ausführlichen Vergleich der Software-Kategorien finden Sie im Leitfaden zur Gefahrstoffmanagement Software.',
  },
  {
    question: 'Wie aufwendig ist der Umstieg von Excel auf Gefahrstoff-QR?',
    answer:
      'Der Umstieg braucht kein IT-Projekt, weil Gefahrstoff-QR im Browser läuft. Vorhandene Sicherheitsdatenblätter laden Sie ab KMU Pro per Batch-Upload in einem Rutsch hoch. Für mehrere Werke oder sehr große Bestände stimmen wir den Erstimport im Tarif Industrie / Beratungshaus individuell ab.',
  },
];

/** Vollständige Liste für das FAQPage-JSON-LD (sichtbare + eingeklappte Fragen). */
export const LANDING_HOME_SEO_FAQ: readonly SeoFaqItem[] = [
  ...LANDING_HOME_PURCHASE_FAQ,
  ...LANDING_HOME_EXPERT_FAQ,
];
