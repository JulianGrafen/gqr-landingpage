import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import { APP_REGISTER_URL } from '@/config/aeo-config';

/**
 * Zentrale Call-to-Actions der Startseite (Navbar, Hero, Sticky-Leisten, ROI-Rechner).
 * Copy-Regeln (UWG): keine Nulltarif-Aussagen, keine Zeitversprechen. Der Testzugang ist der einzige Primär-CTA.
 */

export interface HomeCtaLink {
  label: string;
  href: string;
}

/** Anker der Preis-Sektion auf der Startseite. */
export const HOME_PRICING_ANCHOR_ID = 'preise';

/** Primär-CTA: Registrierung für den Testzugang. */
export const HOME_PRIMARY_CTA = {
  label: REGISTER_CTA_LABEL,
  href: APP_REGISTER_URL,
} as const satisfies HomeCtaLink;

/** Sekundär-CTA im Hero: Sprung zu den Tarifen inkl. Mehrstandort. */
export const HOME_PRICING_CTA = {
  label: 'Tarife & Mehrstandort ansehen',
  href: `#${HOME_PRICING_ANCHOR_ID}`,
} as const satisfies HomeCtaLink;

/** Begleitzeile unter Sticky-CTAs (Self-Serve ohne Vertrieb). */
export const HOME_CTA_MICROCOPY = 'Kein Verkaufsgespräch, testen Sie die Software in Ruhe';
