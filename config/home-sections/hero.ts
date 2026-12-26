import { APP_LOGIN_URL } from '@/config/aeo-config';
import { AUDIENCE_SPLIT_ANCHOR_ID } from '@/config/home-sections/audience-split';
import { HOME_PRIMARY_CTA, type HomeCtaLink } from '@/config/home-sections/cta';
import { PRICING_PAGE_PATH } from '@/config/pricing-page-seo';
import { SITE_NAV_PRICING_LINK } from '@/config/site-nav';

/**
 * Hero und Kopfnavigation der Startseite (5-Sekunden-Test: Was, für wen, welcher Nutzen).
 * Copy-Regeln: keine Zeitversprechen, keine Konformitätsaussagen, KI-Ergebnis = Entwurf.
 */

/** Anker der interaktiven SDB-Dropzone (Low-Friction-Einstieg ohne Login). */
export const LIVE_DEMO_ANCHOR_ID = 'live-demo';
const LIVE_DEMO_HREF = `#${LIVE_DEMO_ANCHOR_ID}`;

/** Absoluter Link zur Startseiten-Dropzone (pSEO / SiFa-LP). */
export const HOME_LIVE_DEMO_HREF = `/#${LIVE_DEMO_ANCHOR_ID}` as const;

export type NavLink = HomeCtaLink;

/** Leak Rule: nur Sprungmarken auf derselben Seite plus Preise, Login und Primär-CTA. */
export const HOME_NAVIGATION = {
  anchorLinks: [
    { label: 'Live-Test', href: LIVE_DEMO_HREF },
    { label: 'Für SiFas', href: `#${AUDIENCE_SPLIT_ANCHOR_ID}` },
    { label: SITE_NAV_PRICING_LINK.label, href: SITE_NAV_PRICING_LINK.href },
  ] satisfies NavLink[],
  login: { label: 'Login', href: APP_LOGIN_URL },
  primaryCta: HOME_PRIMARY_CTA,
} as const;

/** Textblock des Heros (Startseite und statische Branchen-Landingpages teilen dieselbe Struktur). */
export interface HeroCopy {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  subheadlineParagraphs: readonly string[];
  /** Optionale Sekundärlinks unter der Subheadline (Primär-CTA bleibt die SDB-Dropzone darunter). */
  secondaryLinks?: readonly NavLink[];
  /** Alleinstellungsmerkmale direkt unter der Subheadline (je eine Zeile). */
  outcomeBullets?: readonly string[];
  /** Kaufweg neben der Dropzone: Registrierung plus Text-Link für externe SiFas. */
  ctaRow?: HeroCtaRow;
  /** Kurze Vertrauenszeile direkt unter der Kaufzeile (Hosting, AVV, Zahlungsweg). */
  trustLine?: string;
}

export interface HeroCtaRow {
  primary: NavLink;
  secondary: NavLink;
}

/** Kompositum in der Hero-H1: darf nicht mit Bindestrich mitten im Wort umbrechen. */
export const HOME_HERO_H1_UNBROKEN_COMPOUND = 'Gefahrstoffmanagement';

export const HOME_HERO = {
  eyebrow: 'Gefahrstoffmanagement-Software für KMU, Träger & SiFas',
  headline: `${HOME_HERO_H1_UNBROKEN_COMPOUND} ohne Excel-Pflege`,
  headlineAccent: 'und Audit-Hektik.',
  subheadlineParagraphs: [
    'Schluss mit dem Abtippen von Sicherheitsdatenblättern: PDF hochladen, KI-gestützten Entwurf für Gefahrstoffverzeichnis (§ 6 GefStoffV) und Betriebsanweisung (TRGS 555) prüfen, freigeben.',
  ],
  outcomeBullets: [
    'Angaben mit Fundstelle im SDB, direkt nachprüfbar',
    'Hinweise auf TRGS-510-Konflikte je Lagerort',
    'Notfallinfos per QR-Code am Gebinde, ohne App',
  ],
  ctaRow: {
    primary: {
      label: 'Ohne Login live testen',
      href: LIVE_DEMO_HREF,
    },
    secondary: {
      label: 'Preise ansehen',
      href: PRICING_PAGE_PATH,
    },
  },
  trustLine: 'Hosting Frankfurt (EU) · AVV Art. 28 DSGVO · Kauf auf Rechnung',
  /** Nutzen-Bullets für pSEO-Heros (`config/programmatic-seo/defaults.ts`, Betriebsanweisung). */
  benefitBullets: [
    'Gefahrstoffe aus dem Sicherheitsdatenblatt anlegen statt abtippen',
    'TRGS-510-Zusammenlagerungscheck pro Lagerort',
    'Sicherheitsdatenblatt & Notfallinfos per QR-Code am Gebinde',
    'KI-gestützter Entwurf für Betriebsanweisungen (gemäß TRGS 555)',
  ],
} as const;
