import type { StrikingDistanceMidPageCtaCopy } from '@/components/marketing/StrikingDistanceMidPageCta';
import type { HeroCtaRow, NavLink } from '@/config/home-sections/hero';
import { LIVE_DEMO_ANCHOR_ID } from '@/config/home-sections/hero';
import { PRICING_PAGE_SIFA_TAB_HREF } from '@/config/home-sections/pricing-audience';
import type { SeoFaqItem } from '@/lib/seo/seo-faq-types';
import { formatPricingAmountEur, SIFA_MULTI_MANDANT_PRICE } from '@/lib/pricing-config';

/** Kampagnen-Metadaten (keine GSC-Zeile für diese URL im Repo hinterlegt). */
export const GEMINI_CRO_SIFA_SELBSTSTAENDIG_SOURCE = 'gemini-cro' as const;
export const GEMINI_CRO_SIFA_SELBSTSTAENDIG_CAMPAIGN_DATE = '2026-12-04' as const;

const LIVE_DEMO_HREF = `#${LIVE_DEMO_ANCHOR_ID}` as const;

const SIFA_PRICE_MONTHLY = formatPricingAmountEur(SIFA_MULTI_MANDANT_PRICE.monthlyEur);
const SIFA_PRICE_YEARLY_EFFECTIVE = formatPricingAmountEur(SIFA_MULTI_MANDANT_PRICE.yearlyMonthlyEur);

export const GEMINI_CRO_SIFA_SELBSTSTAENDIG_META = {
  metaTitle: 'SiFa Software: Kataster, TRGS 510 & BA aus SDB',
  metaDescription:
    `Für externe SiFas: Gefahrstoffkataster aus SDB-PDF, TRGS-510 je Lagerort, Betriebsanweisungs-Entwürfe und PDF/Excel je Mandant. Ab ${SIFA_PRICE_MONTHLY}/Monat.`,
} as const;

export const GEMINI_CRO_SIFA_SELBSTSTAENDIG_HERO = {
  eyebrow: 'Gefahrstoff-QR für selbstständige Sicherheitsfachkräfte',
  headline: 'Gefahrstoffkataster für alle Mandanten',
  headlineAccent: 'aus dem Sicherheitsdatenblatt-PDF.',
  subheadlineParagraphs: [
    'Laden Sie Lieferanten-SDBs hoch: Die App erstellt einen KI-gestützten Entwurf für § 6 GefStoffV und Betriebsanweisungen (gemäß TRGS 555). Sie prüfen und geben fachlich frei (§ 14 GefStoffV).',
    'Mandanten, Werke und Lagerorte bleiben getrennt. Exporte und Betriebsanweisungs-Entwürfe beziehen sich immer nur auf den gewählten Betrieb.',
  ],
  outcomeBullets: [
    'Gefahrstoffkataster aus SDB-PDF',
    'TRGS-510-Prüfung pro Lagerort',
    'Entwürfe von Betriebsanweisungen aus dem SDB',
    'PDF/Excel-Export pro Mandant, Werk und Lagerort',
  ],
  ctaRow: {
    primary: { label: 'Eigenes SDB-PDF in der Dropzone testen', href: LIVE_DEMO_HREF },
    secondary: { label: 'SiFa-Tarif & Preise', href: PRICING_PAGE_SIFA_TAB_HREF },
  } satisfies HeroCtaRow,
  secondaryLinks: [
    { label: 'SiFa-Preise öffnen', href: PRICING_PAGE_SIFA_TAB_HREF },
    { label: 'TRGS-510-Check', href: '/trgs-510-zusammenlagerungs-check/' },
    { label: 'Mandanten im Überblick', href: '/loesungen/sifa-mehrere-mandanten/' },
    { label: 'SDB-Livetest', href: LIVE_DEMO_HREF },
  ] satisfies readonly NavLink[],
} as const;

export type SifaFeatureSellingPoint = {
  title: string;
  description: string;
};

/** Nur live nachweisbare Funktionen (ohne Rechnungskauf, Mandanten-Limits, Testdauer). */
export const GEMINI_CRO_SIFA_SELBSTSTAENDIG_FEATURES = {
  sectionId: 'fuer-sifas',
  eyebrow: 'Was die App für externe SiFas leistet',
  headlineLead: 'Vier Bausteine für Ihre Mandanten',
  headlineRest: 'vom SDB bis zum Export je Werk.',
  intro:
    'Gefahrstoffkataster, Lagerortprüfung nach TRGS 510, Betriebsanweisungs-Entwürfe und Ausgabe pro Mandant: alles aus einer Oberfläche, strikt getrennt nach Betrieb.',
  sellingPoints: [
    {
      title: 'Gefahrstoffkataster aus SDB-PDF',
      description:
        'Sicherheitsdatenblätter pro Mandant hochladen. Die Auswertung unterstützt Sie mit einem strukturierten Entwurf für das Verzeichnis nach § 6 GefStoffV zur fachlichen Prüfung.',
    },
    {
      title: 'TRGS-510-Prüfung pro Lagerort',
      description:
        'Je Lagerort prüfen Sie die Zusammenlagerung mit den erfassten Stoffen. Hinweise unterstützen Ihre Begehung, die Freigabe bleibt bei Ihnen oder dem Arbeitgeber.',
    },
    {
      title: 'Betriebsanweisungs-Entwürfe aus dem SDB',
      description:
        'Aus demselben Sicherheitsdatenblatt entsteht ein KI-gestützter Entwurf (gemäß TRGS 555) als Vorprüfung zur fachlichen Freigabe durch die SiFa / den Arbeitgeber (§ 14 GefStoffV).',
    },
    {
      title: 'PDF/Excel-Export je Mandant, Werk, Lagerort',
      description:
        'Geben Sie das Verzeichnis je Mandant frei und exportieren Sie PDF oder Excel mit GHS-Piktogrammen. Werke und Lagerorte bleiben in der Struktur getrennt.',
    },
  ] satisfies readonly SifaFeatureSellingPoint[],
  primaryCta: { label: 'SDB in der Dropzone testen', href: LIVE_DEMO_HREF },
  secondaryCta: { label: 'SiFa-Tarif ansehen', href: PRICING_PAGE_SIFA_TAB_HREF },
} as const;

export const GEMINI_CRO_SIFA_SELBSTSTAENDIG_MID_CTA: StrikingDistanceMidPageCtaCopy = {
  headline: 'Zuerst SDB-Entwurf prüfen, dann SiFa-Tarif wählen',
  body:
    'Ziehen Sie ein Lieferanten-PDF in die Dropzone auf dieser Seite. Sie sehen einen KI-gestützten Entwurf für Kataster und Betriebsanweisung zur fachlichen Freigabe durch SiFa oder Arbeitgeber.',
  primaryLabel: 'Zur SDB-Dropzone scrollen',
  primaryHref: LIVE_DEMO_HREF,
  secondaryLabel: 'SiFa-Preise ansehen',
  secondaryHref: PRICING_PAGE_SIFA_TAB_HREF,
};

export const GEMINI_CRO_SIFA_SELBSTSTAENDIG_FAQ_HEADLINE =
  'Häufige Fragen zur SiFa Software und Multi-Mandant';

export const GEMINI_CRO_SIFA_SELBSTSTAENDIG_FAQ: readonly SeoFaqItem[] = [
  {
    question: 'Wie funktioniert die Mandantentrennung für selbstständige SiFas?',
    answer:
      'Jeder Kundenbetrieb ist ein eigener Mandant mit eigenen Werken, Lagerorten und Stoffen. Sie wechseln in der Oberfläche zwischen Mandanten, ohne Daten zu vermischen. PDF- und Excel-Exporte beziehen sich immer nur auf den jeweiligen Betrieb.',
  },
  {
    question: 'Unterstützt Gefahrstoff-QR die TRGS-510-Prüfung je Lagerort?',
    answer:
      'Ja. Pro Lagerort können Sie die Zusammenlagerung mit den erfassten Stoffen prüfen. Das Ergebnis dient als Arbeitshilfe für Ihre Begehung; die fachliche Bewertung und Freigabe obliegt der SiFa bzw. dem Arbeitgeber.',
  },
  {
    question: 'Was kostet Gefahrstoff-QR für externe SiFas?',
    answer: `Der SiFa Multi-Mandant-Tarif beginnt bei ${SIFA_PRICE_MONTHLY} pro Monat (${SIFA_PRICE_YEARLY_EFFECTIVE}/Monat bei Jahreszahlung, jeweils zzgl. MwSt.). Details und Leistungsumfang finden Sie unter SiFa-Preise auf der Preisseite.`,
  },
  {
    question: 'Ersetzt die Software meine fachliche Freigabe als SiFa?',
    answer:
      'Nein. Gefahrstoff-QR liefert KI-gestützte Entwürfe für Verzeichnis und Betriebsanweisungen (gemäß TRGS 555) als Vorprüfung. Die fachliche Freigabe erfolgt weiterhin durch Sie als SiFa bzw. den Arbeitgeber (§ 14 GefStoffV).',
  },
  {
    question: 'Wie starte ich ohne Verkaufsgespräch?',
    answer:
      'Nutzen Sie den SDB-Livetest in der Dropzone auf dieser Seite oder registrieren Sie sich in der App. Sie prüfen Entwürfe mit eigenen Sicherheitsdatenblättern im Browser, ohne dass ein Beratungstermin nötig ist.',
  },
];

export const GEMINI_CRO_SIFA_SELBSTSTAENDIG_FAQ_FOOTER = {
  primaryLabel: 'SDB-PDF in der Dropzone testen',
  primaryHref: LIVE_DEMO_HREF,
  secondaryLabel: 'SiFa-Tarif & Preise',
  secondaryHref: PRICING_PAGE_SIFA_TAB_HREF,
  microcopy: 'Kein Verkaufsgespräch: Livetest mit eigenen Sicherheitsdatenblättern im Browser.',
} as const;

export const GEMINI_CRO_SIFA_SELBSTSTAENDIG_BOTTOM_CTA = {
  headline: 'Eigenes Sicherheitsdatenblatt in der Dropzone prüfen',
  body:
    'Laden Sie ein PDF hoch, sehen Sie den KI-gestützten Entwurf für Kataster und Betriebsanweisung und entscheiden Sie in Ruhe über den SiFa-Tarif.',
  primaryLabel: 'Zur SDB-Dropzone',
  primaryHref: LIVE_DEMO_HREF,
  priceLine: `SiFa Multi-Mandant ab ${SIFA_PRICE_MONTHLY}/Monat`,
  priceHref: PRICING_PAGE_SIFA_TAB_HREF,
} as const;

export const GEMINI_CRO_SIFA_SELBSTSTAENDIG_CONTEXT_LINKS: readonly NavLink[] = [
  { label: 'Gefahrstoffkataster erstellen (Leitfaden)', href: '/wissen/gefahrstoffkataster-erstellen/' },
  { label: 'TRGS 510 Zusammenlagerung prüfen', href: '/trgs-510-zusammenlagerungs-check/' },
  { label: 'SiFa mit mehreren Mandanten', href: '/loesungen/sifa-mehrere-mandanten/' },
];