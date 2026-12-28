import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import type { StrikingDistanceMidPageCtaCopy } from '@/components/marketing/StrikingDistanceMidPageCta';
import { LIVE_DEMO_ANCHOR_ID } from '@/config/home-sections/hero';
import { SITE_URL } from '@/config/site-seo';
import type { BetriebsanweisungStrikingSeoOverride } from '@/config/seo/striking-distance-2026-11-30';

export const STRIKING_DISTANCE_CAMPAIGN_DATE = '2026-12-28' as const;
export const STRIKING_DISTANCE_GSC_PERIOD = '2026-11-28 bis 2026-12-25' as const;

const HOME_LIVE_DEMO_PATH = `/#${LIVE_DEMO_ANCHOR_ID}` as const;

export const BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_28: Partial<
  Record<HazardousSubstanceSlug, BetriebsanweisungStrikingSeoOverride>
> = {
  'natronlauge-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Natronlauge TRGS 555: Muster SDB',
      'Betriebsanweisung Natronlauge (TRGS 555): Muster',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Natronlauge nach TRGS 555: Muster und SDB für CIP und Neutralisation. Entwurf zur fachlichen Prüfung. Livetest auf der Startseite.',
    ],
    midPageCta: {
      headline: 'Natronlauge: Betriebsanweisung aus Ihrem Lieferanten-SDB',
      body: 'Lauge und Konzentration variieren je Hersteller. Laden Sie Ihr Sicherheitsdatenblatt in den Livetest und prüfen Sie den TRGS-555-Entwurf vor der Freigabe nach § 14 GefStoffV.',
      primaryLabel: 'Zur Dropzone auf der Startseite',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'methanol-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Methanol TRGS 555: Muster SDB',
      'Betriebsanweisung Methanol (TRGS 555): Muster',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Methanol nach TRGS 555: Muster und SDB für Werkstatt und Labor. Entwurf zur fachlichen Prüfung. Livetest auf der Startseite ohne Login.',
    ],
    midPageCta: {
      headline: 'Methanol: TRGS-555-Entwurf aus dem Werkstatt- oder Labor-SDB',
      body: 'Speziallösungsmittel unterscheiden sich je Lieferant. Der Vorschlag orientiert sich an Ihrem PDF und unterstützt SiFa und Arbeitgeber bei der Vorprüfung vor der Freigabe.',
      primaryLabel: 'SDB-Livetest auf der Startseite öffnen',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
};

export const BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_28 = Object.fromEntries(
  Object.entries(BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_28).map(([slug, value]) => [
    slug,
    { midPageCta: value.midPageCta },
  ]),
) as Partial<Record<HazardousSubstanceSlug, { midPageCta: StrikingDistanceMidPageCtaCopy }>>;

export const ETIKETTEN_STRIKING_2026_12_28 = {
  seoTitle: 'Etikettensoftware Gefahrstoffe: TRGS 201 aus SDB',
  seoDescription:
    'Etikettensoftware Gefahrstoffe: TRGS 201 Etiketten aus Lieferanten-SDB. Livetest auf der Startseite. Tarife mit Etiketten und Kataster für SiFa.',
  midPageCta: {
    headline: 'Umfüllgebinde: Etikett und SDB-Entwurf im Livetest prüfen',
    body: 'Laden Sie ein Lieferanten-PDF in die Dropzone auf der Startseite und prüfen Sie, ob Kennzeichnung und Verzeichnis zu Ihrem Betrieb passen. Die Freigabe vor dem Druck bleibt bei SiFa und Arbeitgeber.',
    primaryLabel: 'Zur Dropzone auf der Startseite',
    primaryHref: `${SITE_URL}${HOME_LIVE_DEMO_PATH}`,
    secondaryLabel: 'SiFa-Tarife mit Etiketten',
    secondaryHref: '/pricing/?tab=sifa',
  },
} as const satisfies {
  seoTitle: string;
  seoDescription: string;
  midPageCta: StrikingDistanceMidPageCtaCopy;
};