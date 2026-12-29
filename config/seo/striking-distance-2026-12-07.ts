import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import type { IndustrySlug } from '@/config/industry-solutions';
import type { StrikingDistanceMidPageCtaCopy } from '@/components/marketing/StrikingDistanceMidPageCta';
import { HOME_LIVE_DEMO_HREF } from '@/config/home-sections/hero';
import { SITE_URL } from '@/config/site-seo';
import type { BetriebsanweisungStrikingSeoOverride } from '@/config/seo/striking-distance-2026-11-30';

export const STRIKING_DISTANCE_CAMPAIGN_DATE = '2026-12-07' as const;
export const STRIKING_DISTANCE_GSC_PERIOD = '2026-11-07 bis 2026-12-04' as const;

export const BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_07: Partial<
  Record<HazardousSubstanceSlug, BetriebsanweisungStrikingSeoOverride>
> = {
  'startpilot-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Startpilot TRGS 555: Kfz Muster SDB',
      'Betriebsanweisung Startpilot (TRGS 555): Kfz Muster',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Startpilot nach TRGS 555: Muster und SDB-Upload für Werkstatt und Fuhrpark. Entwurf zur fachlichen Prüfung. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Startpilot: TRGS-555-Entwurf aus Ihrem Lieferanten-PDF',
      body: 'Winterstart und Pannendienst nutzen unterschiedliche Sprays. Laden Sie Ihr Sicherheitsdatenblatt in den Livetest und prüfen Sie den Entwurf vor der Freigabe.',
      primaryLabel: 'SDB-Livetest auf der Startseite öffnen',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'fensterkitt-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Fensterkitt TRGS 555: Muster & SDB',
      'Betriebsanweisung Fensterkitt (TRGS 555): Glaser PDF',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Fensterkitt nach TRGS 555: Muster und SDB-Upload für Fensterbau und SHK. Entwurf zur fachlichen Prüfung. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Fensterkitt: eigenes SDB in einen TRGS-555-Entwurf übernehmen',
      body: 'Kittmassen unterscheiden sich je Hersteller. Der Entwurf orientiert sich an Ihrem PDF und hilft bei der Prüfung vor der Freigabe durch den Arbeitgeber (§ 14 GefStoffV).',
      primaryLabel: 'Zur Dropzone auf der Startseite',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
  'katalysatorreiniger-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Katalysatorreiniger TRGS 555: Kfz',
      'Betriebsanweisung Katalysatorreiniger (TRGS 555): PDF',
    ],
    descriptionCandidates: [
      'Betriebsanweisung Katalysatorreiniger nach TRGS 555: Muster und SDB für Abgasservice und Werkstatt. Entwurf zur fachlichen Prüfung. Livetest ohne Login.',
    ],
    midPageCta: {
      headline: 'Katalysatorreiniger: Entwurf aus dem Hersteller-SDB',
      body: 'In der Werkstatt hängt die Betriebsanweisung am Reinigerregal. Gefahrstoff-QR unterstützt den strukturierten Entwurf aus Ihrem PDF, freigegeben wird er im Betrieb.',
      primaryLabel: 'Livetest mit eigener SDB-Datei',
      secondaryLabel: 'Zur Dropzone auf dieser Seite',
    },
  },
};

export const BETRIEBSANWEISUNG_STRIKING_OVERRIDES_2026_12_07 = Object.fromEntries(
  Object.entries(BETRIEBSANWEISUNG_STRIKING_SEO_2026_12_07).map(([slug, value]) => [
    slug,
    { midPageCta: value.midPageCta },
  ]),
) as Partial<Record<HazardousSubstanceSlug, { midPageCta: StrikingDistanceMidPageCtaCopy }>>;

export type LoesungenProseSegment =
  | { kind: 'text'; value: string }
  | { kind: 'link'; href: string; label: string };

export type LoesungenStrikingOverride = {
  metaTitle: string;
  metaDescription: string;
  midPageCta: StrikingDistanceMidPageCtaCopy;
  vorteilProse?: readonly { segments: readonly LoesungenProseSegment[] }[];
};

export const LOESUNGEN_SHK_STRIKING: LoesungenStrikingOverride = {
  metaTitle: 'Gefahrstoffverzeichnis SHK: Sanitär Kataster TRGS',
  metaDescription:
    'SHK Gefahrstoffverzeichnis: Lötmittel, Kleber und Reiniger nach § 6 GefStoffV, TRGS-555-Entwürfe und TRGS 510. SDB-Livetest ohne Login auf der Startseite.',
  midPageCta: {
    headline: 'SHK-Betrieb: SDB-Entwürfe für Wagen, Lager und Montage',
    body: 'Monteure wechseln Gebinde im Transporter. PDF hochladen, Entwurf für Verzeichnis und Betriebsanweisung prüfen. Livetest ohne Login auf der Startseite.',
    primaryLabel: 'SDB-Livetest auf der Startseite öffnen',
    secondaryLabel: 'TRGS-510-Lagerung prüfen',
    secondaryHref: '/trgs-510-zusammenlagerungs-check/',
  },
  vorteilProse: [
    {
      segments: [
        { kind: 'text', value: 'Verzeichnis und Betriebsanweisungen starten Sie mit dem ' },
        { kind: 'link', href: '/', label: 'Livetest auf der Startseite' },
        { kind: 'text', value: '. Lagerkonflikte bei Klebern und Säuren prüfen Sie im ' },
        {
          kind: 'link',
          href: '/trgs-510-zusammenlagerungs-check/',
          label: 'Zusammenlagerungs-Check nach TRGS 510',
        },
        { kind: 'text', value: '.' },
      ],
    },
  ],
};

export const LOESUNGEN_SIFA_MANDANTEN_STRIKING: LoesungenStrikingOverride = {
  metaTitle: 'SiFa Gefahrstoffverzeichnis: Mandanten Kataster',
  metaDescription:
    'SiFa Multi-Mandant: Gefahrstoffverzeichnis je Kunde, TRGS-555-Entwurf aus SDB und Export vor der Begehung. Livetest ohne Login auf der Startseite.',
  midPageCta: {
    headline: 'Mehrere Mandanten: SDB-Entwürfe je Betrieb getrennt prüfen',
    body: 'Laden Sie ein Lieferanten-PDF in den Livetest und prüfen Sie, ob Mandantentrennung und BA-Entwurf zu Ihrem Begehungsprozess passen. Freigabe bleibt bei Ihnen.',
    primaryLabel: 'Zur Dropzone auf der Startseite',
    secondaryLabel: 'SiFa Software im Überblick',
    secondaryHref: '/gefahrstoff-software-sicherheitsfachkraft-selbststaendig/',
    primaryHref: `${SITE_URL}${HOME_LIVE_DEMO_HREF}`,
  },
  vorteilProse: [
    {
      segments: [
        { kind: 'text', value: 'Für Werkstätten im Mandantenportfolio bündelt die ' },
        { kind: 'link', href: '/loesungen/kfz-werkstatt/', label: 'Kfz-Werkstatt-Lösung' },
        { kind: 'text', value: ' Verzeichnis und QR-Codes. Lagerfragen klären Sie mit dem ' },
        {
          kind: 'link',
          href: '/trgs-510-zusammenlagerungs-check/',
          label: 'TRGS-510-Zusammenlagerungs-Check',
        },
        { kind: 'text', value: '.' },
      ],
    },
  ],
};

export const LOESUNGEN_STRIKING_OVERRIDES_2026_12_07: Partial<Record<IndustrySlug, LoesungenStrikingOverride>> = {
  'shk-betrieb': LOESUNGEN_SHK_STRIKING,
  'sifa-mehrere-mandanten': LOESUNGEN_SIFA_MANDANTEN_STRIKING,
};

export const UNTERWEISUNG_VORLAGE_STRIKING = {
  documentTitle: 'Gefahrstoffunterweisung Vorlage: § 14 GefStoffV Muster',
  title: 'Gefahrstoffunterweisung Vorlage: § 14 GefStoffV',
  metaDescription:
    'Gefahrstoffunterweisung Vorlage: Gliederung nach § 14 GefStoffV, Bezug zu Kataster und TRGS-555-BA. SDB-Livetest auf der Startseite ohne Login.',
  midPageCta: {
    headline: 'Unterweisung vorbereiten: BA-Entwurf und Kataster aus dem SDB',
    body: 'Die Vorlage strukturiert Themen und Nachweise. Im Livetest prüfen Sie, ob der KI-gestützte TRGS-555-Entwurf zu Ihrem Verzeichnis passt. Freigabe bleibt beim Arbeitgeber.',
    primaryLabel: 'Zur Dropzone auf der Startseite',
    secondaryLabel: 'Gefahrstoffkataster Schrittfolge',
    secondaryHref: '/wissen/gefahrstoffkataster-erstellen/',
  },
} as const;

export const KATASTER_ERSTELLEN_LASSEN_STRIKING = {
  documentTitle: 'Gefahrstoffkataster erstellen lassen: Express oder digital',
  title: 'Gefahrstoffkataster erstellen lassen: Express oder digital',
  metaDescription:
    'Gefahrstoffkataster erstellen lassen: Express-Paket oder Aufbau mit SDB-Livetest und TRGS 510. BA-Entwurf zur fachlichen Prüfung. Ohne Login testen.',
  midPageCta: {
    headline: 'Kataster: erst SDB testen, dann Express oder Selbstaufbau wählen',
    body: 'Laden Sie ein Lieferanten-PDF in den Livetest und prüfen Sie die Extraktion. Danach entscheiden Sie zwischen schlüsselfertigem Kickstart und eigenem Pflegeprozess im Account.',
    primaryLabel: 'SDB-Livetest auf der Startseite öffnen',
    secondaryLabel: 'Schrittfolge Gefahrstoffkataster',
    secondaryHref: '/wissen/gefahrstoffkataster-erstellen/',
  },
} as const;

export const SIFA_SELBSTSTAENDIG_STRIKING = {
  metaTitle: 'SiFa Software für Selbstständige: Mandanten & Kataster',
  metaDescription:
    'Chemikalienkataster für externe SiFas: Mandantentrennung, SDB-Import, TRGS-555-Entwürfe und § 6 Verzeichnis. Livetest ohne Login auf der Startseite.',
  midPageCta: {
    headline: 'Chemikalienkataster: SDB-Upload je Mandant testen',
    body: 'Legen Sie ein Kunden-SDB in den Livetest und prüfen Sie Entwürfe für Verzeichnis und Betriebsanweisungen. Sie prüfen als SiFa fachlich, der Arbeitgeber gibt frei.',
    primaryLabel: 'Zur Dropzone auf der Startseite',
    secondaryLabel: 'SiFa Multi-Mandant Lösung',
    secondaryHref: '/loesungen/sifa-mehrere-mandanten/',
    primaryHref: `${SITE_URL}${HOME_LIVE_DEMO_HREF}`,
  },
  proseSegments: [
    { kind: 'text' as const, value: 'Mandanten mit Werkstattbezug betreuen Sie über die ' },
    { kind: 'link' as const, href: '/loesungen/kfz-werkstatt/', label: 'Kfz-Werkstatt-Lösung' },
    { kind: 'text' as const, value: '. Das ' },
    { kind: 'link' as const, href: '/', label: 'Gefahrstoffverzeichnis auf der Startseite' },
    { kind: 'text' as const, value: ' testen Sie mit eigenen PDFs. Lagerkonflikte prüfen Sie im ' },
    {
      kind: 'link' as const,
      href: '/trgs-510-zusammenlagerungs-check/',
      label: 'TRGS-510-Zusammenlagerungs-Check',
    },
    { kind: 'text' as const, value: '.' },
  ],
} as const;