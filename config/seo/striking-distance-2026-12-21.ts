import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import type { StrikingDistanceMidPageCtaCopy } from '@/components/marketing/StrikingDistanceMidPageCta';
import { PRICING_PAGE_SERP_STRIKING_2026_12_21 } from '@/config/pricing-page-seo';
import { SITE_URL } from '@/config/site-seo';

/** Gleicher Anker wie `LIVE_DEMO_ANCHOR_ID` in hero.ts (kein Import wegen Zyklus mit pricing-page-seo). */
const LIVE_DEMO_ANCHOR_ID = 'live-demo' as const;
const HOME_LIVE_DEMO_PATH = `/#${LIVE_DEMO_ANCHOR_ID}` as const;
import type { BetriebsanweisungStrikingSeoOverride } from '@/config/seo/striking-distance-2026-11-30';

export const STRIKING_DISTANCE_CAMPAIGN_DATE = '2026-12-21' as const;
export const STRIKING_DISTANCE_GSC_PERIOD = '2026-11-21 bis 2026-12-18' as const;

export const BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_21: Partial<
  Record<HazardousSubstanceSlug, BetriebsanweisungStrikingSeoOverride>
> = {
  'isopropanol-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Isopropanol TRGS 555: Muster SDB',
      'Betriebsanweisung Isopropanol (TRGS 555): Muster',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Isopropanol nach TRGS 555: Muster und SDB-Upload für Werkstatt und Reinigung. Entwurf zur fachlichen Prüfung. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Isopropanol: Betriebsanweisung aus Ihrem Lieferanten-PDF',
      body: 'Reiniger und Lösemittel unterscheiden sich je Marke. Laden Sie Ihr Sicherheitsdatenblatt in den Livetest und prüfen Sie den TRGS-555-Entwurf vor der Freigabe.',
      primaryLabel: 'SDB-Livetest auf der Startseite öffnen',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'waschbenzin-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Waschbenzin TRGS 555: Kfz Muster',
      'Betriebsanweisung Waschbenzin (TRGS 555): SDB',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Waschbenzin nach TRGS 555: Muster und SDB für Teilereinigung in der Werkstatt. Entwurf zur fachlichen Prüfung. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Waschbenzin: TRGS-555-Entwurf aus dem Werkstatt-SDB',
      body: 'Teilereinigung und Lacklöser variieren je Produkt. Der Entwurf orientiert sich an Ihrem PDF und hilft bei der Prüfung vor der Freigabe durch den Arbeitgeber (§ 14 GefStoffV).',
      primaryLabel: 'Zur Dropzone auf der Startseite',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'aceton-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Aceton TRGS 555: Lackier Muster SDB',
      'Betriebsanweisung Aceton (TRGS 555): Muster SDB',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Aceton nach TRGS 555: Muster und SDB-Upload für Lackierbereich und Werkstatt. Entwurf zur fachlichen Prüfung. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Aceton: Muster ansehen, dann Ihr SDB-PDF testen',
      body: 'Die Vorschau zeigt den Aufbau nach TRGS 555. Für Ihr Produkt gilt das Lieferanten-SDB: Upload unterstützt den Entwurf, die Freigabe bleibt beim Betrieb.',
      primaryLabel: 'Livetest mit eigener SDB-Datei',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'argon-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Argon TRGS 555: Schweißgas Muster',
      'Betriebsanweisung Argon (TRGS 555): Muster SDB',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Argon nach TRGS 555: Muster und SDB für Schweißgas. Entwurf zur fachlichen Prüfung. Livetest ohne Login auf der Startseite.',
      'Betriebsanweisung Argon nach TRGS 555: Muster und SDB für Schweißgas. Entwurf zur fachlichen Prüfung. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Argon: Betriebsanweisung aus Ihrem Lieferanten-PDF',
      body: 'Schweißgas-Angaben variieren je Gebinde. Der Entwurf orientiert sich an Ihrem Sicherheitsdatenblatt und dient der Vorprüfung vor der betrieblichen Freigabe.',
      primaryLabel: 'Livetest ohne Kreditkarte',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'zement-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Zement TRGS 555: Muster & SDB',
      'Betriebsanweisung Zement (TRGS 555): Vorlage',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Zement nach TRGS 555: Muster und SDB-Upload für Bau und Handwerk. Entwurf zur fachlichen Prüfung. Livetest ohne Login auf der Startseite.',
    ],
    midPageCta: {
      headline: 'Zement: Entwurf aus dem Hersteller-Sicherheitsdatenblatt',
      body: 'Bindemittel und Zusatzstoffe unterscheiden sich je Lieferant. Laden Sie Ihr PDF hoch und prüfen Sie den strukturierten Entwurf vor der Freigabe im Betrieb.',
      primaryLabel: 'SDB auf der Startseite hochladen',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'toluol-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Toluol TRGS 555: Muster & SDB',
      'Betriebsanweisung Toluol (TRGS 555): PDF',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Toluol nach TRGS 555: Muster und SDB für Lack und Industrie. Entwurf zur fachlichen Prüfung. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Toluol: TRGS-555-Vorschlag aus Ihrem SDB',
      body: 'Lösemittel in Lack und Industrie brauchen eine betriebliche Betriebsanweisung. Gefahrstoff-QR unterstützt den Entwurf aus Ihrem PDF, freigegeben wird er im Betrieb.',
      primaryLabel: 'Zur Dropzone auf der Startseite',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
};

export const BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_21 = Object.fromEntries(
  Object.entries(BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_21).map(([slug, value]) => [
    slug,
    { midPageCta: value.midPageCta },
  ]),
) as Partial<Record<HazardousSubstanceSlug, { midPageCta: StrikingDistanceMidPageCtaCopy }>>;

export const PRICING_STRIKING_2026_12_21 = {
  title: PRICING_PAGE_SERP_STRIKING_2026_12_21.title,
  description: PRICING_PAGE_SERP_STRIKING_2026_12_21.description,
  midPageCta: {
    headline: 'Vor dem Tarif: SDB-Entwurf im Livetest prüfen',
    body: 'Laden Sie ein Lieferanten-PDF in die Dropzone auf der Startseite und prüfen Sie Entwürfe für Gefahrstoffverzeichnis und TRGS-555-Betriebsanweisungen. Die fachliche Freigabe bleibt im Betrieb.',
    primaryLabel: 'Zur Dropzone auf der Startseite',
    primaryHref: `${SITE_URL}${HOME_LIVE_DEMO_PATH}`,
    secondaryLabel: 'Gefahrstoffkataster Schrittfolge',
    secondaryHref: '/wissen/gefahrstoffkataster-erstellen/',
  },
} as const satisfies {
  title: string;
  description: string;
  midPageCta: StrikingDistanceMidPageCtaCopy;
};

export const WISSEN_KFZ_MUSTER_STRIKING_2026_12_21 = {
  documentTitle: 'Gefahrstoffverzeichnis Kfz-Werkstatt: Muster Kataster',
  metaDescription:
    'Gefahrstoffverzeichnis Kfz-Werkstatt: Muster, Pflichtfelder nach § 6 GefStoffV und SDB-Livetest für Kataster und BA-Entwurf. Ohne Login auf der Startseite.',
  midPageCta: {
    headline: 'Kfz-Werkstatt: Verzeichnis aus SDB statt nur Muster tippen',
    body: 'Laden Sie ein Lieferanten-SDB in den Livetest, prüfen Sie den Entwurf für Verzeichnis und Betriebsanweisungen und planen Sie QR-Codes an Schrank und Hebebühne. Die Freigabe bleibt beim Arbeitgeber, die SiFa berät.',
    primaryLabel: 'Livetest auf der Startseite öffnen',
    primaryHref: `${SITE_URL}${HOME_LIVE_DEMO_PATH}`,
    secondaryLabel: 'Zur Kfz-Werkstatt-Lösung',
    secondaryHref: '/loesungen/kfz-werkstatt/',
  },
} as const satisfies {
  documentTitle: string;
  metaDescription: string;
  midPageCta: StrikingDistanceMidPageCtaCopy;
};