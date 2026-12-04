/**
 * Single Source of Truth für alle Tarife (Preiskarten #preise, /pricing/, JSON-LD, llms.txt).
 *
 * Struktur: Zielgruppe (`PricingAudience`) → Tarife (`PricingPlan`) → Leistungen (`PlanFeature`).
 * Add-on-Staffeln (`PlanAddOn`) werden einmal definiert und in Feature-Texte gerendert,
 * damit Preis und Text nie auseinanderlaufen.
 *
 * Textregeln: nur live verfügbare Funktionen, Betriebsanweisungen ausschließlich als Entwürfe,
 * keine Gedankenstriche als Satzzeichen (siehe scripts/validate-legal-copy.mjs).
 */

import { APP_REGISTER_URL, INDUSTRIE_INQUIRY_MAILTO, SIFA_GROSS_INQUIRY_MAILTO } from '@/config/aeo-config';
import { PRICING_SECTION_LEGAL_LINE } from '@/config/pricing-vat';
import {
  SIFA_MANDANT_BLOCK_PRICE_MONTHLY_EUR,
  SIFA_MANDANT_BLOCK_SIZE,
  SIFA_MANDANT_INCLUDED,
} from '@/config/sifa-mandant-pricing';

export const PRICING_CURRENCY = 'EUR';

/** Stoff-Limits der KMU-Tarife (Preiskarten, ROI-Tarifwahl, JSON-LD). */
export const KMU_BASIS_SUBSTANCE_LIMIT = 30;
export const KMU_PRO_SUBSTANCE_LIMIT = 250;

/** Mitarbeitenden-Grenze für einen KMU-Standort bzw. KMU-Mandanten. */
export const KMU_EMPLOYEE_LIMIT = 150;

// ─── Typen ───────────────────────────────────────────────────────────────────

export type PricingAudienceId = 'betriebe' | 'sifa';

export interface PricingAudience {
  id: PricingAudienceId;
  /** Beschriftung im Tab-Umschalter. */
  label: string;
}

export type PricingBillingInterval = 'monthly' | 'yearly';

export type PricingPlanId =
  | 'kmu-basis'
  | 'kmu-pro'
  | 'industrie'
  | 'sifa-multi-mandant'
  | 'beratungshaus-gross-sifa';

export interface PlanFeature {
  text: string;
}

/** Fester Preis mit Monats- und Jahresabrechnung (Self-Serve). */
export interface PricingPlanPriceFixed {
  kind: 'fixed';
  monthlyEur: number;
  yearlyMonthlyEur: number;
  yearlyTotalEur: number;
}

/** Einstiegspreis mit individuellem Angebot (Jahresvertrag). */
export interface PricingPlanPriceFrom {
  kind: 'from';
  fromMonthlyEur: number;
  fromYearlyTotalEur: number;
}

export type PricingPlanPrice = PricingPlanPriceFixed | PricingPlanPriceFrom;

export type PricingPlanCtaVariant = 'primary' | 'secondary';

export interface PricingPlanCta {
  kind: 'register' | 'inquiry';
  label: string;
  href: string;
  variant: PricingPlanCtaVariant;
}

export interface PricingPlan {
  id: PricingPlanId;
  audience: PricingAudienceId;
  name: string;
  description: string;
  badge?: string;
  highlighted: boolean;
  price: PricingPlanPrice;
  features: readonly PlanFeature[];
  cta: PricingPlanCta;
}

/** Zukaufbare Erweiterung in festen Paketgrößen (z. B. +5 Standorte, +10 Mandanten). */
export interface PlanAddOn {
  /** Anzahl Einheiten je Paket. */
  unitsPerPackage: number;
  /** Nettopreis je Paket und Monat. */
  monthlyEurPerPackage: number;
}

// ─── Formatierung ────────────────────────────────────────────────────────────

const EURO_INTEGER = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 });

export function formatPricingAmountEur(amount: number): string {
  return `${EURO_INTEGER.format(amount)} ${PRICING_CURRENCY}`;
}

export function formatYearlyTotalNote(totalEur: number): string {
  return `${EURO_INTEGER.format(totalEur)} ${PRICING_CURRENCY} jährlich abgerechnet`;
}

export const PRICING_MONTHLY_CANCELLABLE_NOTE = 'monatlich kündbar';

// ─── Add-on-Staffeln ─────────────────────────────────────────────────────────

/** Multi-Standort & Industrie: Grundpaket und Standort-Erweiterung. */
export const MULTI_SITE_INCLUDED_SITES = 5;
export const MULTI_SITE_BASE_MONTHLY_EUR = 399;
export const MULTI_SITE_BASE_YEARLY_TOTAL_EUR = MULTI_SITE_BASE_MONTHLY_EUR * 12;
export const MULTI_SITE_PACKAGE_ADDON: PlanAddOn = { unitsPerPackage: 5, monthlyEurPerPackage: 100 };

/** Beispielstufen, die auf der Preiskarte genannt werden. */
const MULTI_SITE_EXAMPLE_SITE_COUNTS = [10, 15] as const;

export function multiSiteMonthlyEur(siteCount: number): number {
  const extraSites = Math.max(0, siteCount - MULTI_SITE_INCLUDED_SITES);
  const packages = Math.ceil(extraSites / MULTI_SITE_PACKAGE_ADDON.unitsPerPackage);
  return MULTI_SITE_BASE_MONTHLY_EUR + packages * MULTI_SITE_PACKAGE_ADDON.monthlyEurPerPackage;
}

/** SiFa Multi-Mandant: Erweiterungsblock für KMU-Mandanten (Werte aus config/sifa-mandant-pricing). */
export const SIFA_MANDANT_BLOCK_ADDON: PlanAddOn = {
  unitsPerPackage: SIFA_MANDANT_BLOCK_SIZE,
  monthlyEurPerPackage: SIFA_MANDANT_BLOCK_PRICE_MONTHLY_EUR,
};

/** SiFa Multi-Mandant: Aufpreis je Großmandant (über 150 Mitarbeitende oder mehrere Standorte). */
export const SIFA_LARGE_CLIENT_ADDON: PlanAddOn = { unitsPerPackage: 1, monthlyEurPerPackage: 190 };

/** Beratungshaus / Groß-SiFa: Einstieg ab dieser Mandantenzahl. */
export const SIFA_CONSULTANCY_MIN_CLIENTS = 35;

function multiSiteAddOnFeature(): string {
  const examples = MULTI_SITE_EXAMPLE_SITE_COUNTS.map(
    (sites) => `${sites} Standorte: ${EURO_INTEGER.format(multiSiteMonthlyEur(sites))} ${PRICING_CURRENCY}/Mo`,
  ).join(', ');
  return `Flexibel erweiterbar: +${formatPricingAmountEur(MULTI_SITE_PACKAGE_ADDON.monthlyEurPerPackage)} / Monat je weiteres ${MULTI_SITE_PACKAGE_ADDON.unitsPerPackage}er-Standort-Paket (${examples})`;
}

function sifaBlockAddOnFeature(): string {
  return `Flexibel erweiterbar: +${SIFA_MANDANT_BLOCK_ADDON.unitsPerPackage} KMU-Mandanten für ${formatPricingAmountEur(SIFA_MANDANT_BLOCK_ADDON.monthlyEurPerPackage)} / Monat`;
}

function sifaLargeClientAddOnFeature(): string {
  return `Großmandant-Erweiterung (über ${KMU_EMPLOYEE_LIMIT} Mitarbeitende oder mehrere Standorte): +${formatPricingAmountEur(SIFA_LARGE_CLIENT_ADDON.monthlyEurPerPackage)} / Monat je Großmandant`;
}

function features(...texts: string[]): readonly PlanFeature[] {
  return texts.map((text) => ({ text }));
}

// ─── Zielgruppen & Tarife ────────────────────────────────────────────────────

export const PRICING_AUDIENCES: readonly PricingAudience[] = [
  { id: 'betriebe', label: 'Für Betriebe, Träger & Organisationen' },
  { id: 'sifa', label: 'Für selbstständige SiFas & Beratungshäuser' },
];

const TRIAL_CTA_LABEL = 'Testzugang starten';
const INQUIRY_CTA_LABEL = 'Angebot anfragen';

function registerCta(variant: PricingPlanCtaVariant): PricingPlanCta {
  return { kind: 'register', label: TRIAL_CTA_LABEL, href: APP_REGISTER_URL, variant };
}

function inquiryCta(href: string): PricingPlanCta {
  return { kind: 'inquiry', label: INQUIRY_CTA_LABEL, href, variant: 'secondary' };
}

/** SiFa Multi-Mandant: zentral, damit Hero-Copy („ab … EUR/Monat“) und Preiskarte nicht auseinanderlaufen. */
export const SIFA_MULTI_MANDANT_PRICE: PricingPlanPriceFixed = {
  kind: 'fixed',
  monthlyEur: 189,
  yearlyMonthlyEur: 159,
  yearlyTotalEur: 1908,
};

export const PRICING_PLANS_CATALOG: readonly PricingPlan[] = [
  {
    id: 'kmu-basis',
    audience: 'betriebe',
    name: 'KMU Basis',
    description: 'Für kleine Betriebe und Werkstätten an einem Standort.',
    highlighted: false,
    price: { kind: 'fixed', monthlyEur: 59, yearlyMonthlyEur: 49, yearlyTotalEur: 588 },
    features: features(
      '1 Standort / Betriebsstätte',
      `Bis zu ${KMU_BASIS_SUBSTANCE_LIMIT} Gefahrstoffe`,
      'SDB-Extraktion in das § 6 Gefahrstoffkataster',
      'Entwürfe der Betriebsanweisungen (gemäß TRGS 555)',
      'TRGS-510-Zusammenlagerungsprüfung pro Lagerort',
      'QR-Codes und Etiketten inkl. 100×50 mm',
      'Hosting in Frankfurt & AVV nach Art. 28 DSGVO',
    ),
    cta: registerCta('secondary'),
  },
  {
    id: 'kmu-pro',
    audience: 'betriebe',
    name: 'KMU Pro',
    description: 'Für wachsende Betriebe an einem Standort mit mehreren Lagerorten.',
    badge: 'Beliebt bei Betrieben',
    highlighted: true,
    price: { kind: 'fixed', monthlyEur: 119, yearlyMonthlyEur: 99, yearlyTotalEur: 1188 },
    features: features(
      `1 Standort / Betriebsstätte (bis ${KMU_EMPLOYEE_LIMIT} Mitarbeitende)`,
      `Bis zu ${KMU_PRO_SUBSTANCE_LIMIT} Gefahrstoffe`,
      'Alles aus KMU Basis',
      'Mehrere Lagerorte und Teilmengen im Betrieb',
      'Team-Rollen und Zugriffsrechte',
      'Audit-Historie sowie PDF- und Excel-Exporte',
      'Kauf auf Rechnung bei Jahresabrechnung',
    ),
    cta: registerCta('primary'),
  },
  {
    id: 'industrie',
    audience: 'betriebe',
    name: 'Multi-Standort & Industrie',
    description: 'Für Träger, Filialisten, Kliniken und Produktionswerke mit mehreren Standorten.',
    highlighted: false,
    price: {
      kind: 'from',
      fromMonthlyEur: MULTI_SITE_BASE_MONTHLY_EUR,
      fromYearlyTotalEur: MULTI_SITE_BASE_YEARLY_TOTAL_EUR,
    },
    features: features(
      `Inklusive ${MULTI_SITE_INCLUDED_SITES} Standorte / Einrichtungen und unbegrenzte Nutzer`,
      multiSiteAddOnFeature(),
      'Getrennte Kataster, TRGS-510-Prüfung und Exporte je Einrichtung',
      'Einrichtungsleitungen und externe SiFa gemeinsam im Account',
      'AVV nach Art. 28 DSGVO, Datenschutz-Dokumentation & Hosting Frankfurt',
      'Kauf auf Rechnung, schriftliches Angebot & optionale SDB-Ersteinrichtung',
    ),
    cta: inquiryCta(INDUSTRIE_INQUIRY_MAILTO),
  },
  {
    id: 'sifa-multi-mandant',
    audience: 'sifa',
    name: 'SiFa Multi-Mandant',
    description: 'Zentrale Verwaltung für selbstständige Fachkräfte für Arbeitssicherheit.',
    highlighted: true,
    price: SIFA_MULTI_MANDANT_PRICE,
    features: features(
      `Inklusive ${SIFA_MANDANT_INCLUDED} KMU-Mandanten (je 1 Standort, bis ${KMU_EMPLOYEE_LIMIT} Mitarbeitende)`,
      'Schneller Mandantenwechsel und getrennte § 6 Kataster',
      'SDB-Extraktion, TRGS-510-Prüfung und BA-Entwürfe (TRGS 555)',
      'Mandanten-Export (PDF/Excel) und QR-Codes am Schrank',
      sifaBlockAddOnFeature(),
      sifaLargeClientAddOnFeature(),
    ),
    cta: registerCta('primary'),
  },
  {
    id: 'beratungshaus-gross-sifa',
    audience: 'sifa',
    name: 'Beratungshaus / Groß-SiFa',
    description: `Für überbetriebliche Dienste und SiFa-Teams ab ${SIFA_CONSULTANCY_MIN_CLIENTS} Mandanten.`,
    highlighted: false,
    price: {
      kind: 'from',
      fromMonthlyEur: MULTI_SITE_BASE_MONTHLY_EUR,
      fromYearlyTotalEur: MULTI_SITE_BASE_YEARLY_TOTAL_EUR,
    },
    features: features(
      'Mehrere SiFa-Team-Zugänge unter einem Dach',
      'Individuelle Mandanten- und Standort-Kontingente',
      'Kunden-Lesezugänge für betreute Betriebe',
      'AVV nach Art. 28 DSGVO & Kauf auf Rechnung',
      'Persönliche Einrichtung und SDB-Import-Unterstützung',
    ),
    cta: inquiryCta(SIFA_GROSS_INQUIRY_MAILTO),
  },
];

export function getPricingPlan(id: PricingPlanId): PricingPlan {
  const plan = PRICING_PLANS_CATALOG.find((candidate) => candidate.id === id);
  if (!plan) throw new Error(`Unbekannter Tarif: ${id}`);
  return plan;
}

export function getPricingPlansForAudience(audience: PricingAudienceId): readonly PricingPlan[] {
  return PRICING_PLANS_CATALOG.filter((plan) => plan.audience === audience);
}

export function planFeatureTexts(id: PricingPlanId): readonly string[] {
  return getPricingPlan(id).features.map((feature) => feature.text);
}

// ─── Sektion & Defaults ──────────────────────────────────────────────────────

export const PRICING_SECTION_MARKETING = {
  kicker: 'Preise',
  headline: 'Klare Preise ohne versteckte Kosten',
  subheadline:
    'Jeden Tarif im Testzugang mit 3 eigenen SDBs prüfen. Entwürfe der Betriebsanweisungen direkt im Browser ansehen, keine Kreditkarte nötig.',
  billingLabels: {
    yearly: 'Jährlich: 2 Monate gratis',
    monthly: 'Monatlich',
  } as const satisfies Record<PricingBillingInterval, string>,
} as const;

/** B2B-Hinweis unter dem Tarif-Grid (§ 14 BGB, PAngV). */
export const PRICING_GRID_LEGAL_LINE = PRICING_SECTION_LEGAL_LINE;

export const PRICING_DEFAULT_BILLING: PricingBillingInterval = 'yearly';

export const PRICING_DEFAULT_AUDIENCE: PricingAudienceId = 'betriebe';

// ─── Preisanzeige ────────────────────────────────────────────────────────────

export function resolveDisplayedMonthlyEur(price: PricingPlanPrice, billing: PricingBillingInterval): number {
  if (price.kind === 'from') return price.fromMonthlyEur;
  return billing === 'yearly' ? price.yearlyMonthlyEur : price.monthlyEur;
}

/** Zeile unter dem Preis: Jahressumme bzw. Kündbarkeit bei Monatsabrechnung. */
export function resolvePriceNote(price: PricingPlanPrice, billing: PricingBillingInterval): string {
  if (price.kind === 'from') return formatYearlyTotalNote(price.fromYearlyTotalEur);
  return billing === 'yearly' ? formatYearlyTotalNote(price.yearlyTotalEur) : PRICING_MONTHLY_CANCELLABLE_NOTE;
}

export function pricingPricePrefix(price: PricingPlanPrice): string {
  return price.kind === 'from' ? 'ab ' : '';
}

/** Fließtext-Preisübersicht aller Tarife (FAQ, AEO), z. B. „KMU Basis (für …): 49 EUR / Monat …“. */
export function describePlanPricesForText(): string {
  return PRICING_PLANS_CATALOG.map((plan) => {
    const audience = `${plan.description.charAt(0).toLowerCase()}${plan.description.slice(1).replace(/\.$/, '')}`;
    const { price } = plan;
    const priceText =
      price.kind === 'fixed'
        ? `${formatPricingAmountEur(price.yearlyMonthlyEur)} / Monat bei Jahreszahlung (${formatYearlyTotalNote(price.yearlyTotalEur)}) oder ${formatPricingAmountEur(price.monthlyEur)} / Monat bei monatlicher Abrechnung`
        : `ab ${formatPricingAmountEur(price.fromMonthlyEur)} / Monat (${formatYearlyTotalNote(price.fromYearlyTotalEur)}, individuelles Angebot)`;
    return `${plan.name} (${audience}): ${priceText}.`;
  }).join(' ');
}
