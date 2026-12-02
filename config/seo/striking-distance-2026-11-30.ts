import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import type { IndustrySlug } from '@/config/industry-solutions';
import type { StrikingDistanceMidPageCtaCopy } from '@/components/marketing/StrikingDistanceMidPageCta';
import { HOME_LIVE_DEMO_HREF } from '@/config/home-sections/hero';
import { SITE_URL } from '@/config/site-seo';

export const STRIKING_DISTANCE_CAMPAIGN_DATE = '2026-11-30' as const;
export const STRIKING_DISTANCE_GSC_PERIOD = '2026-10-31 bis 2026-11-27' as const;

export type BetriebsanweisungStrikingSeoOverride = {
  titleCandidates: readonly string[];
  descriptionCandidates: readonly string[];
  midPageCta: StrikingDistanceMidPageCtaCopy;
};

export type BetriebsanweisungStrikingOverride = {
  midPageCta: StrikingDistanceMidPageCtaCopy;
};

/** SERP + Mid-CTA für Betriebsanweisungs-Bucket A/B (2026-11-30). */
export const BETRIEBSANWEISUNG_STRIKING_SEO_2026_11_30: Partial<
  Record<HazardousSubstanceSlug, BetriebsanweisungStrikingSeoOverride>
> = {
  'acryllack-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Acryllack TRGS 555: Lack Muster & SDB',
      'Betriebsanweisung Acryllack (TRGS 555): Lack & SDB',
      'Betriebsanweisung Acryllack (TRGS 555): Muster',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Acryllack nach TRGS 555: Muster und SDB-Upload. Entwurf zur fachlichen Prüfung für Lackierbereich und Lager. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Acryllack: eigenes SDB in einen TRGS-555-Entwurf übernehmen',
      body: 'Lackierbetrieb und Werkstatt: Lieferanten-PDF hochladen, Entwurf zur fachlichen Prüfung durch SiFa oder Arbeitgeber vorbereiten. Livetest ohne Login.',
      primaryLabel: 'SDB-Livetest auf der Startseite öffnen',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'scheuermilch-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Scheuermilch TRGS 555: Muster & SDB',
      'Betriebsanweisung Scheuermilch (TRGS 555): Vorlage',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Scheuermilch nach TRGS 555: Muster und SDB-Upload. Entwurf zur fachlichen Prüfung durch SiFa oder Arbeitgeber. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Scheuermilch: Betriebsanweisung aus Ihrem Sicherheitsdatenblatt',
      body: 'Reinigungsmittel variieren je Lieferant. Der Entwurf orientiert sich an Ihrem SDB und unterstützt SiFa und Arbeitgeber bei der Freigabe nach § 14 GefStoffV.',
      primaryLabel: 'Livetest mit eigener SDB-Datei',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'klarspueler-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Klarspüler TRGS 555: Muster & SDB',
      'Betriebsanweisung Klarspüler (TRGS 555): Vorlage',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Klarspüler nach TRGS 555: Muster, SDB-Upload und Entwurf zur fachlichen Prüfung. Für Spültechnik und Hauswirtschaft. Livetest ohne Login.',
      'TRGS-555-Muster Klarspüler: Lieferanten-SDB hochladen, Entwurf zur SiFa-Freigabe. Kostenloser Livetest.',
    ],
    midPageCta: {
      headline: 'Klarspüler: Vorschau sehen, dann Ihr SDB-PDF testen',
      body: 'Die Musterstruktur folgt TRGS 555. Für Ihr Produkt gilt das Lieferanten-SDB: Upload unterstützt den Entwurf, Freigabe bleibt im Betrieb.',
      primaryLabel: 'Zur Dropzone auf der Startseite',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'mineraloel-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Mineralöl TRGS 555: Kfz-Vorlage SDB',
      'Betriebsanweisung Mineralöl (TRGS 555): Muster',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Mineralöl nach TRGS 555 mit Muster und SDB-Upload. Entwurf zur fachlichen Prüfung in Werkstatt und Industrie. Livetest ohne Login.',
      'TRGS-555-Vorlage Mineralöl: SDB hochladen, Entwurf zur Freigabe durch SiFa. Kostenloser Livetest.',
    ],
    midPageCta: {
      headline: 'Mineralöl: TRGS-555-Entwurf aus Ihrem Lieferanten-PDF',
      body: 'Schmier- und Hydrauliköle unterscheiden sich je Produkt. Laden Sie Ihr Sicherheitsdatenblatt hoch und prüfen Sie den strukturierten Entwurf vor der Freigabe.',
      primaryLabel: 'Livetest auf gefahrstoff-qr.de',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'bremsfluessigkeit-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Bremsflüssigkeit TRGS 555: Kfz PDF',
      'Betriebsanweisung Bremsflüssigkeit (TRGS 555): Muster',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Bremsflüssigkeit nach TRGS 555: Muster, SDB-Upload und Entwurf zur fachlichen Prüfung für Kfz-Betriebe. Livetest ohne Login.',
      'TRGS-555-Muster Bremsflüssigkeit: SDB hochladen, Entwurf zur SiFa-Freigabe. Kostenloser Livetest.',
    ],
    midPageCta: {
      headline: 'Bremsflüssigkeit: Entwurf aus dem Hersteller-SDB',
      body: 'In der Werkstatt hängt die BA am Ölschrank. Gefahrstoff-QR unterstützt den Entwurf aus Ihrem PDF, Meister und SiFa geben frei.',
      primaryLabel: 'SDB auf der Startseite hochladen',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
};

export const BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_11_30: Partial<
  Record<HazardousSubstanceSlug, BetriebsanweisungStrikingOverride>
> = Object.fromEntries(
  Object.entries(BETRIEBSANWEISUNG_STRIKING_SEO_2026_11_30).map(([slug, value]) => [
    slug,
    { midPageCta: value.midPageCta },
  ]),
) as Partial<Record<HazardousSubstanceSlug, BetriebsanweisungStrikingOverride>>;

export const KATASTER_ERSTELLEN_STRIKING = {
  title: 'Gefahrstoffkataster erstellen: § 6, TRGS 510 & 555',
  description:
    'Gefahrstoffkataster erstellen: Verzeichnis nach § 6 GefStoffV, Lagerung TRGS 510 und BA-Entwurf TRGS 555. Schrittfolge mit Livetest-SDB auf der Startseite.',
  midPageCta: {
    headline: 'Gefahrstoffkataster: SDB-Upload als erster Schritt',
    body: 'Statt nur eine Checkliste abzuhaken: Lieferanten-PDF in den Livetest laden, Entwurf für Verzeichnis und Betriebsanweisungen prüfen. Freigabe bleibt bei SiFa und Arbeitgeber.',
    primaryLabel: 'Livetest auf der Startseite öffnen',
    secondaryLabel: 'Zum Zusammenlagerungs-Check TRGS 510',
    secondaryHref: '/trgs-510-zusammenlagerungs-check/',
  },
} as const;

export const WISSEN_ONLINE_ERSTELLEN_STRIKING = {
  documentTitle: 'Gefahrstoffverzeichnis online erstellen: Schrittfolge GQR',
  title: 'Gefahrstoffverzeichnis online erstellen: ohne Excel-Chaos',
  metaDescription:
    'Gefahrstoffverzeichnis online erstellen: SDB hochladen, Pflichtfelder strukturieren und Entwurf für § 6 Verzeichnis und TRGS-555-BA zur fachlichen Prüfung.',
  midPageCta: {
    headline: 'Gefahrstoffverzeichnis online: mit SDB statt Abtippen',
    body: 'Laden Sie ein Lieferanten-SDB in den Livetest und prüfen Sie, ob die Extraktion zu Ihrem Kataster-Prozess passt. Die fachliche Freigabe bleibt beim Arbeitgeber.',
    primaryLabel: 'Zur Dropzone auf der Startseite',
    secondaryLabel: 'Kfz-Werkstatt-Lösung ansehen',
    secondaryHref: '/loesungen/kfz-werkstatt/',
  },
} as const;

export const LOESUNGEN_GERUESTBAU_STRIKING = {
  metaTitle: 'Gefahrstoffverzeichnis Gerüstbau: Kataster & TRGS',
  metaDescription:
    'Gefahrstoffverzeichnis Gerüstbau: Korrosionsschutz, Schmierfett und Reiniger. § 6 Verzeichnis, TRGS-555-Entwurf und Lagerung TRGS 510 im Überblick.',
  midPageCta: {
    headline: 'Gerüstbau: SDB-Entwürfe für Lager und Baustelle',
    body: 'Sprays und Kanister im Transporter gehören ins Verzeichnis. PDF hochladen, Entwurf für Betriebsanweisung und Kataster prüfen. Livetest ohne Login.',
    primaryLabel: 'SDB-Livetest auf der Startseite öffnen',
    secondaryLabel: 'Zur Dropzone im Hero',
    primaryHref: `${SITE_URL}${HOME_LIVE_DEMO_HREF}`,
  },
} as const;

export type LoesungenStrikingOverride = {
  metaTitle: string;
  metaDescription: string;
  midPageCta: StrikingDistanceMidPageCtaCopy;
  proseTail?: string;
};

export const LOESUNGEN_STRIKING_OVERRIDES_2026_11_30: Partial<Record<IndustrySlug, LoesungenStrikingOverride>> = {
  geruestbau: LOESUNGEN_GERUESTBAU_STRIKING,
};