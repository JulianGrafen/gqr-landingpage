import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import type { StrikingDistanceMidPageCtaCopy } from '@/components/marketing/StrikingDistanceMidPageCta';
import type { BetriebsanweisungStrikingSeoOverride } from '@/config/seo/striking-distance-2026-11-30';

export const STRIKING_DISTANCE_CAMPAIGN_DATE = '2026-12-14' as const;
export const STRIKING_DISTANCE_GSC_PERIOD = '2026-11-14 bis 2026-12-11' as const;

/** Bucket A: keine internen Links auf den TRGS-510-Checker (Vorgabe). */
export const BETRIEBSANWEISUNG_SLUGS_WITHOUT_TRGS510_CHECK_LINK = [
  'bremsenreiniger-trgs-555',
  'ammoniumbifluorid-trgs-555',
] as const satisfies readonly HazardousSubstanceSlug[];

export const BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_14: Partial<
  Record<HazardousSubstanceSlug, BetriebsanweisungStrikingSeoOverride>
> = {
  'bremsenreiniger-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Bremsenreiniger TRGS 555: Kfz Muster SDB',
      'Betriebsanweisung Bremsenreiniger (TRGS 555): Kfz Muster',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Bremsenreiniger nach TRGS 555: Muster und SDB-Upload für die Werkstatt. Entwurf zur fachlichen Prüfung. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Bremsenreiniger: TRGS-555-Entwurf aus Ihrem Lieferanten-PDF',
      body: 'Sprays unterscheiden sich je Marke. Laden Sie Ihr Sicherheitsdatenblatt in den Livetest und prüfen Sie den Entwurf vor der SiFa-Freigabe in der Werkstatt.',
      primaryLabel: 'SDB-Livetest auf der Startseite öffnen',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'ammoniumbifluorid-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Ammoniumbifluorid TRGS 555: Muster SDB',
      'Betriebsanweisung Ammoniumbifluorid (TRGS 555): PDF',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Ammoniumbifluorid TRGS 555: Muster und SDB-Upload. Entwurf zur fachlichen Prüfung in Glasreinigung und Industrie. Livetest ohne Login.',
      'Betriebsanweisung Ammoniumbifluorid TRGS 555: Muster und SDB. Entwurf zur fachlichen Prüfung. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Ammoniumbifluorid: Entwurf aus dem Hersteller-SDB',
      body: 'Säurehaltige Mittel brauchen passende PSA und Lagerung. Der Entwurf orientiert sich an Ihrem PDF und unterstützt SiFa und Arbeitgeber bei der Freigabe nach § 14 GefStoffV.',
      primaryLabel: 'Zur Dropzone auf der Startseite',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
};

export const BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_14 = Object.fromEntries(
  Object.entries(BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_14).map(([slug, value]) => [
    slug,
    { midPageCta: value.midPageCta },
  ]),
) as Partial<Record<HazardousSubstanceSlug, { midPageCta: StrikingDistanceMidPageCtaCopy }>>;

export const KATASTER_WAS_MUSS_REIN_STRIKING = {
  documentTitle: 'Gefahrstoffkataster was muss rein: Pflichtfelder Praxis',
  title: 'Gefahrstoffkataster was muss rein: Pflichtfelder Praxis',
  metaDescription:
    'Gefahrstoffkataster was muss rein: Pflichtfelder nach § 6 GefStoffV, typische Excel-Lücken und SDB-Livetest zur Prüfung. Ohne Login auf der Startseite.',
  midPageCta: {
    headline: 'Pflichtfelder prüfen: Verzeichnis-Eintrag aus Ihrem SDB-PDF',
    body: 'Laden Sie ein Lieferanten-SDB in den Livetest und vergleichen Sie den Entwurf mit Ihrer Excel-Liste. Die fachliche Freigabe des Katasters bleibt beim Arbeitgeber.',
    primaryLabel: 'Zur Dropzone auf der Startseite',
    secondaryLabel: 'Schrittfolge Gefahrstoffkataster',
    secondaryHref: '/wissen/gefahrstoffkataster-erstellen/',
  },
} as const;