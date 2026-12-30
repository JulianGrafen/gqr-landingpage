/**
 * Single Source of Truth für die Video-Landingpage `/sifa-einblick/`.
 *
 * Zielgruppe: selbstständige SiFas aus warmen LinkedIn-Kontakten (Hand-Raiser).
 * Die Seite ist bewusst `noindex, nofollow` und nicht in der Sitemap.
 *
 * Texte unterliegen `scripts/validate-legal-copy.mjs` (UWG) sowie den Seitenregeln:
 * keine Gedankenstriche, nur live verfügbare Funktionen, konsequent „Sie“.
 */
import { APP_REGISTER_URL, CONTACT_EMAIL } from '@/config/aeo-config';
import { COMPANY } from '@/config/company';
import { PRICING_PAGE_PATH } from '@/config/pricing-page-seo';

export const SIFA_EINBLICK_PATH = '/sifa-einblick/' as const;

/** Wert für `?ref=` auf der App-Registrierung (Attribution ohne Cookies). */
const REGISTER_REF = 'sifa-einblick';

// ---------------------------------------------------------------------------
// Typen
// ---------------------------------------------------------------------------

export type SifaCtaLocation = 'sifa_video_header' | 'sifa_video_primary' | 'sifa_video_pricing';

export interface SifaCtaLink {
  label: string;
  href: string;
  /** Wird als `data-cta-location` gerendert und im Tracking-Event mitgesendet. */
  location: SifaCtaLocation;
}

export interface VideoChapter {
  /** Startzeit als Sekundenwert (Sprungziel für `currentTime`). */
  startSeconds: number;
  label: string;
}

export interface SifaVideoConfig {
  src: string;
  posterSrc: string;
  mimeType: string;
  /** Barrierefreier Name des Players. */
  title: string;
  /** Hinweis, falls die Videodatei nicht geladen werden kann. */
  loadErrorHint: string;
}

export interface FactCard {
  title: string;
  body: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

// ---------------------------------------------------------------------------
// Video
// ---------------------------------------------------------------------------

/**
 * Self-hosted (gleiche Domain, keine Drittanbieter-Cookies).
 * Optional per `NEXT_PUBLIC_SIFA_VIDEO_URL` überschreibbar, z. B. für ein CDN.
 * Lokale Entwicklung: Datei unter `public/videos/sifa-einblick-platzhalter.mp4` ablegen.
 */
const SIFA_VIDEO_FALLBACK_SRC = '/videos/sifa-einblick-platzhalter.mp4';

function resolveSifaVideoSrc(): string {
  const configured = process.env.NEXT_PUBLIC_SIFA_VIDEO_URL?.trim();
  return configured ? configured : SIFA_VIDEO_FALLBACK_SRC;
}

export const SIFA_VIDEO: SifaVideoConfig = {
  src: resolveSifaVideoSrc(),
  posterSrc: '/images/sifa-einblick-platzhalter.webp',
  mimeType: 'video/mp4',
  title: 'Einblick in Gefahrstoff-QR für selbstständige SiFas',
  loadErrorHint:
    process.env.NODE_ENV === 'development'
      ? `Video nicht gefunden. Legen Sie die Datei unter public${SIFA_VIDEO_FALLBACK_SRC} ab oder setzen Sie NEXT_PUBLIC_SIFA_VIDEO_URL.`
      : `Das Video konnte gerade nicht geladen werden. Schreiben Sie uns gern an ${CONTACT_EMAIL}.`,
};

export const SIFA_VIDEO_CHAPTERS: readonly VideoChapter[] = [
  { startSeconds: 0, label: 'Kataster' },
  { startSeconds: 6, label: 'SDB-Upload & Prüfung' },
  { startSeconds: 12, label: 'Hinweise nach TRGS 510' },
  { startSeconds: 18, label: 'BA-Entwurf' },
  { startSeconds: 24, label: 'QR-Code & Notfallansicht' },
  { startSeconds: 30, label: 'Werke & Lagerorte' },
];

export const SIFA_VIDEO_CHAPTERS_ARIA_LABEL = 'Kapitel im Video';

// ---------------------------------------------------------------------------
// Header & Hero
// ---------------------------------------------------------------------------

export const SIFA_HEADER_CTA: SifaCtaLink = {
  label: 'Testzugang starten',
  href: `${APP_REGISTER_URL}?ref=${REGISTER_REF}`,
  location: 'sifa_video_header',
};

export const SIFA_HERO = {
  eyebrow: 'EINBLICK FÜR SELBSTSTÄNDIGE SIFAS & ARBEITSSCHUTZBÜROS',
  headline: 'Vom SDB zum Kataster in wenigen Klicks',
  subline:
    'Sehen Sie an Beispielansichten mit Platzhaltern, wie Gefahrstoffverzeichnis, TRGS-510-Prüfung, BA-Entwurf nach TRGS 555, Notfallansicht per QR-Code und Werke aufgebaut sind.',
} as const;

// ---------------------------------------------------------------------------
// Conversion-Karte
// ---------------------------------------------------------------------------

export const SIFA_CONVERSION = {
  headline: 'Mit 3 eigenen SDB-PDFs im Testzugang prüfen',
  body: 'Testen Sie die Extraktion, die TRGS-510-Lagerprüfung und den 1-Seiten-BA-Entwurf direkt an Ihren echten Sicherheitsdatenblättern. Alle Angaben bleiben bis zur fachlichen Freigabe Entwürfe.',
  primary: {
    label: 'Testzugang starten',
    href: `${APP_REGISTER_URL}?ref=${REGISTER_REF}`,
    location: 'sifa_video_primary',
  } satisfies SifaCtaLink,
  secondary: {
    label: 'SiFa-Tarife ab 159 EUR/Monat ansehen',
    href: `${PRICING_PAGE_PATH}?tab=sifa`,
    location: 'sifa_video_pricing',
  } satisfies SifaCtaLink,
  trustPoints: [
    'Hosting Frankfurt (EU)',
    'AVV nach Art. 28 DSGVO',
    'Kein KI-Training mit Kundendaten',
    'Kauf auf Rechnung (Jahresabo)',
  ],
} as const;

// ---------------------------------------------------------------------------
// Tarif- & Rückfragen-Box
// ---------------------------------------------------------------------------

export const SIFA_FACTS_HEADING = 'Konditionen und Rückfragen im Überblick';

export const SIFA_FACT_CARDS: readonly FactCard[] = [
  {
    title: 'SiFa Multi-Mandant',
    body: '159 EUR/Monat netto bei Jahreszahlung (1.908 EUR/Jahr) für bis zu 15 KMU-Mandanten (je 1 Standort, bis 150 Mitarbeitende). Monatliche Abrechnung: 189 EUR/Monat netto.',
  },
  {
    title: 'Wachstum & Großmandanten',
    body: 'Weitere 10 KMU-Mandanten: +79 EUR/Monat netto. Großmandanten mit mehreren Standorten oder über 150 Mitarbeitenden: +190 EUR/Monat netto. Beratungshaus ab 35 Mandanten ab 399 EUR/Monat netto.',
  },
  {
    title: 'Persönliche Rückfragen',
    body: `Spezieller Mandantenfall, bestehender SDB-Altbestand oder Wunsch nach einer kurzen 10-Minuten-Durchsprache? Antworten Sie einfach direkt auf meine Nachricht oder schreiben Sie an ${COMPANY.procurementEmail}.`,
  },
];

export const SIFA_PRICING_LEGAL_NOTE =
  'Alle Preise netto zzgl. gesetzlicher Umsatzsteuer. Das Angebot richtet sich ausschließlich an Unternehmer, Freiberufler, Behörden und Träger (§ 14 BGB).';

// ---------------------------------------------------------------------------
// Footer & SEO
// ---------------------------------------------------------------------------

export const SIFA_FOOTER_LINKS: readonly FooterLink[] = [
  { label: 'Impressum', href: '/impressum' },
  { label: 'Datenschutz', href: '/datenschutz' },
  { label: 'AGB', href: '/agb' },
  { label: 'AVV', href: '/sicherheit-avv/#avv' },
];

export const SIFA_EINBLICK_SEO = {
  title: 'SiFa-Einblick in Gefahrstoff-QR (Video)',
  description:
    'Videoeinblick für selbstständige SiFas: SDB-Extraktion ins §-6-Kataster, TRGS-510-Prüfung, 1-Seiten-BA-Entwurf nach TRGS 555 und Mandantenverwaltung.',
} as const;
