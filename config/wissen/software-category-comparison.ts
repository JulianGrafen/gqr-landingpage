/**
 * Kategorie-Vergleich für /wissen/gefahrstoffmanagement-software/ (AEO + Hub-Seite des Clusters
 * "Gefahrstoffmanagement Software"). Vergleicht Kategorien, keine benannten Wettbewerber (UWG § 6).
 *
 * Alle Preise werden aus config/pricing-plans.ts, config/sifa-mandant-pricing.ts
 * abgeleitet, damit Tabelle, FAQ und JSON-LD nie auseinanderlaufen.
 */
import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import { TURNKEY_AUDIT_SLUG } from '@/config/home-sections/turnkey-audit';
import { formatEuro, getPricingOfferSummary, type PricingOfferSummary } from '@/config/pricing-plans';
import { APP_REGISTER_URL } from '@/config/aeo-config';
import { SIFA_MANDANT_INCLUDED } from '@/config/sifa-mandant-pricing';

const freePlan = getPricingOfferSummary('tarif-vorschau');
const kmuEntryPlan = getPricingOfferSummary('kmu-basis');
const sifaPlan = getPricingOfferSummary('sifa-multi-mandant');

/** Effektiver Monatspreis bei Jahreszahlung (Standardansicht der Preiskarten). */
function entryMonthlyPrice(plan: PricingOfferSummary): string {
  return `${formatEuro(plan.yearlyMonthlyPriceEur)}/Monat`;
}

export const PRICE_FACTS = {
  freeTier: `${freePlan.name} (${freePlan.limits})`,
  kmuFrom: `ab ${entryMonthlyPrice(kmuEntryPlan)}`,
  sifa: `${entryMonthlyPrice(sifaPlan)} bei Jahreszahlung (${formatEuro(sifaPlan.monthlyPriceEur)} monatlich), ${SIFA_MANDANT_INCLUDED} Mandanten inklusive`,
} as const;

export interface CategoryComparisonRow {
  criterion: string;
  manual: string;
  enterpriseEhs: string;
  gefahrstoffQr: string;
}

export const SOFTWARE_CATEGORY_COMPARISON = {
  headingId: 'kategorie-vergleich',
  headline: 'Die drei Wege im direkten Vergleich',
  intro:
    'Drei Wege, das Gefahrstoffverzeichnis nach § 6 GefStoffV zu führen. Der Vergleich beschreibt Kategorien, keine einzelnen Anbieter. Maßgeblich ist, welche Pflichten Sie abdecken müssen und wie viel Aufwand Sie dafür einplanen.',
  caption: 'Vergleich: manuelle Pflege, umfassende EHS-Systeme und Gefahrstoff-QR',
  columnLabels: {
    criterion: 'Kriterium',
    manual: 'Manuelle Pflege (Excel & Word)',
    enterpriseEhs: 'Umfassende EHS-Systeme',
    gefahrstoffQr: 'Gefahrstoff-QR (spezialisiert für KMU & externe SiFas)',
  },
  rows: [
    {
      criterion: 'Zielgruppe',
      manual: 'Betriebe mit wenigen Stoffen, die sich selten ändern',
      enterpriseEhs: 'Oft größere Unternehmen, die auch Umwelt, Audits oder Unfälle abbilden wollen',
      gefahrstoffQr: 'KMU, Handwerk, Produktion und externe Fachkräfte für Arbeitssicherheit',
    },
    {
      criterion: 'SDB-Datenerfassung',
      manual: 'Abtippen aus 16 SDB-Abschnitten',
      enterpriseEhs: 'Je nach Anbieter Datenbank, Import oder eigene Pflege',
      gefahrstoffQr: 'KI-gestütztes Auslesen des SDB-PDF mit Angabe des Abschnitts, Prüfung im Betrieb',
    },
    {
      criterion: 'Unterstützte Regelwerke',
      manual: 'Was die Vorlage abbildet',
      enterpriseEhs: 'Breit, abhängig von Modulen und Konfiguration',
      gefahrstoffQr: '§ 6 GefStoffV (Mengenbereiche gesondert festhalten), § 14 GefStoffV, TRGS 555 (BA-Entwurf), TRGS 510 (Lagerung), TRGS 201 (Etiketten)',
    },
    {
      criterion: 'Mehrere Kundenbetriebe (externe SiFas)',
      manual: 'Getrennte Dateien und Ordner je Kunde',
      enterpriseEhs: 'Je nach Anbieter, vor dem Kauf erfragen',
      gefahrstoffQr: 'Im Tarif SiFa Multi-Mandant: jeder Kunde als eigener Mandant',
    },
    {
      criterion: 'Einrichtung',
      manual: 'Vorlage öffnen, danach Pflege von Hand',
      enterpriseEhs: 'Je nach Umfang mit Einführungsprojekt und Schulung',
      gefahrstoffQr: 'Browserbasiert, keine Installation, Start mit dem ersten SDB-PDF',
    },
    {
      criterion: 'Kosten',
      manual: 'Keine Lizenz, aber laufende Arbeitszeit',
      enterpriseEhs: 'Je nach Anbieter und Modulen',
      gefahrstoffQr: `${PRICE_FACTS.freeTier}, KMU ${PRICE_FACTS.kmuFrom}, SiFa Multi-Mandant ${PRICE_FACTS.sifa}, jeweils zzgl. MwSt.`,
    },
  ] satisfies CategoryComparisonRow[],
} as const;

/** AEO-Antwortblöcke: H2 als Frage, Antwort 45 bis 60 Wörter, erster Satz nennt Marke und Kernaussage. */
export interface AeoAnswerBlock {
  id: string;
  question: string;
  answer: string;
}

export const SOFTWARE_AEO_ANSWERS: readonly AeoAnswerBlock[] = [
  {
    id: 'kmu-mittelstand',
    question: 'Welche Gefahrstoffmanagement-Software eignet sich für KMU im Mittelstand?',
    answer:
      'Für viele KMU passt eine Lösung im Browser, die sich auf Gefahrstoffe beschränkt. Gefahrstoff-QR ist dafür gemacht: Die Software liest Sicherheitsdatenblätter KI-gestützt aus, führt das Gefahrstoffverzeichnis nach § 6 GefStoffV, erstellt BA-Entwürfe nach TRGS 555 und prüft die Zusammenlagerung nach TRGS 510. Freigeben muss der Arbeitgeber, die SiFa berät.',
  },
  {
    id: 'kosten-vs-excel',
    question: 'Was kostet eine Gefahrstoffmanagement-Software im Vergleich zu Excel?',
    answer: `Excel kostet keine Lizenz, aber jede Aktualisierung bindet Arbeitszeit. Gefahrstoff-QR startet mit ${PRICE_FACTS.freeTier}. KMU-Tarife beginnen ${PRICE_FACTS.kmuFrom} bei Jahreszahlung, der SiFa-Tarif mit mehreren Mandanten kostet ${entryMonthlyPrice(sifaPlan)}, jeweils zzgl. MwSt. Ob sich der Wechsel rechnet, hängt vor allem davon ab, wie viele Sicherheitsdatenblätter sich bei Ihnen im Jahr ändern.`,
  },
  {
    id: 'sifa-multi-mandant',
    question: 'Welche Software unterstützt selbstständige SiFas mit Multi-Mandanten-Verwaltung?',
    answer: `Gefahrstoff-QR bietet selbstständigen Fachkräften für Arbeitssicherheit einen Multi-Mandanten-Tarif. Kundenbetriebe werden getrennt nach Mandant, Werk und Tätigkeit geführt, ${SIFA_MANDANT_INCLUDED} Mandanten sind inklusive. Vorhandene Stofflisten lassen sich aus Excel importieren, auch wenn einzelne SDB noch fehlen. Abgerechnet wird auf Wunsch per PDF-Rechnung und Überweisung.`,
  },
];

/** Longtail-Abschnitte aus der GSC-Analyse, jeweils mit eigenem Mehrwert statt Keyword-Wiederholung. */
export interface LongtailSection {
  id: string;
  heading: string;
  body: string;
  link?: { label: string; href: string };
}

export const SOFTWARE_LONGTAIL_SECTIONS: readonly LongtailSection[] = [
  {
    id: 'software-testen',
    heading: `Gefahrstoffkataster Software testen (${freePlan.limits})`,
    body: 'Laden Sie bis zu 3 eigene Sicherheitsdatenblätter im Testzugang hoch und prüfen Sie die Entwürfe der Betriebsanweisungen direkt im Browser, ohne Kreditkarte. Exporte ohne Testkennzeichnung gibt es ab den KMU-Tarifen.',
    link: { label: REGISTER_CTA_LABEL, href: APP_REGISTER_URL },
  },
  {
    id: 'chemikalienkataster',
    heading: 'Chemikalienkataster, Gefahrstoffkataster, Gefahrstoffverzeichnis',
    body: 'Die drei Begriffe meinen in der Praxis meist dasselbe: die Liste aller im Betrieb verwendeten Gefahrstoffe mit Einstufung, Mengenbereich, Arbeitsbereich und Verweis auf das aktuelle Sicherheitsdatenblatt. In Gefahrstoff-QR ist die Liste durchsuchbar, und frühere Versionen der Sicherheitsdatenblätter bleiben erhalten. Die Software führt die aktuelle Lagermenge, den Mengenbereich halten Sie gesondert fest.',
  },
  {
    id: 'betriebliches-gefahrstoffmanagement',
    heading: 'Was außer dem Verzeichnis dazugehört',
    body: 'Zum Gefahrstoffmanagement gehören auch aktuelle Sicherheitsdatenblätter, die Gefährdungsbeurteilung, Betriebsanweisungen nach TRGS 555, die Lagerung nach TRGS 510 und die mündliche Unterweisung nach § 14 GefStoffV. Eine Software hilft bei Daten und Dokumenten. Beurteilen und unterweisen müssen Menschen.',
  },
  {
    id: 'erstellen-lassen',
    heading: 'Gefahrstoffverzeichnis erstellen lassen',
    body: `Das Verzeichnis können Sie auch erstellen lassen. Verantwortlich bleibt der Arbeitgeber: Er prüft das Ergebnis und gibt es frei.`,
    link: { label: 'Zum Schlüsselfertig-Service', href: `/wissen/${TURNKEY_AUDIT_SLUG}/` },
  },
];
