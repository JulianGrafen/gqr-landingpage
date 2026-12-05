import { APP_LOGIN_URL, APP_REGISTER_URL } from '@/config/aeo-config';
import { CEO_GEMINI_HOME_HERO_CTA_ROW } from '@/config/seo/ceo-gemini-cta-2026-11-27';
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

export interface NavLink {
  label: string;
  href: string;
}

/** Leak Rule: nur Sprungmarken auf derselben Seite plus Login und Primär-CTA. */
export const HOME_NAVIGATION = {
  anchorLinks: [
    { label: 'Live-Test', href: LIVE_DEMO_HREF },
    { label: 'Für SiFas', href: '#fuer-sifas' },
    { label: SITE_NAV_PRICING_LINK.label, href: SITE_NAV_PRICING_LINK.href },
  ] satisfies NavLink[],
  login: { label: 'Login', href: APP_LOGIN_URL },
  primaryCta: { label: 'Kostenlos testen', href: APP_REGISTER_URL },
} as const;

/** Textblock des Heros (Startseite und statische Branchen-Landingpages teilen dieselbe Struktur). */
export interface HeroCopy {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  subheadlineParagraphs: readonly string[];
  /** Optionale Sekundärlinks unter der Subheadline (Primär-CTA bleibt die SDB-Dropzone darunter). */
  secondaryLinks?: readonly NavLink[];
  /** Kompakte Ergebnis-Bullets direkt unter der Subheadline (je eine Zeile). */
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
    'SDB-PDF hochladen: Gefahrstoffverzeichnis nach § 6 GefStoffV, TRGS-510-Lagerprüfung und BA-Entwurf nach TRGS 555 entstehen strukturiert im Browser. Sie prüfen, geben frei und kleben den QR-Code an den Schrank.',
  ],
  outcomeBullets: [
    '§-6-Kataster & 1-Seiten-BA-Entwurf (TRGS 555) aus dem SDB',
    'TRGS-510-Zusammenlagerung & QR-Etiketten ohne Login vor Ort',
    'Für Einzelbetriebe, Mehrstandort-Träger & externe SiFas',
  ],
  ctaRow: CEO_GEMINI_HOME_HERO_CTA_ROW,
  trustLine: 'Hosting Frankfurt (EU) · AVV Art. 28 DSGVO · Kauf auf Rechnung',
  microcopy: 'Kein Verkaufsgespräch, testen Sie die Software in Ruhe',
  /** Linksspalte unter der Live-Demo: Nutzen (neben ROI-Rechner). */
  benefitBullets: [
    'Gefahrstoffe aus dem Sicherheitsdatenblatt anlegen statt abtippen',
    'TRGS-510-Zusammenlagerungscheck pro Lagerort',
    'Sicherheitsdatenblatt & Notfallinfos per QR-Code am Gebinde',
    'KI-gestützter Entwurf für Betriebsanweisungen (gemäß TRGS 555)',
  ],
  trustBadges: [
    { id: 'hosting', label: 'DSGVO & Hosting in Frankfurt' },
    { id: 'avv', label: 'AVV inklusive' },
    { id: 'regelwerk', label: 'TRGS 555, 510 & 400' },
    { id: 'no-credit-card', label: 'Keine Kreditkarte nötig' },
  ],
} as const;
