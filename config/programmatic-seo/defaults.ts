import { HOME_HERO, HOME_LIVE_DEMO_HREF } from '@/config/home-sections/hero';
import { DSGVO_HOSTING_BADGE } from '@/config/legal/site-copy';

/** Standard-USP unter dem Hero (Startseite + Branchen-Slugs ohne eigene Liste). */
export const DEFAULT_SLUG_HERO_USP_BULLETS = HOME_HERO.benefitBullets;

/** Vertrauensmerkmale unter der SDB-Dropzone (überall gleich). */
export const SDB_DROPZONE_TRUST_FEATURES = [
  DSGVO_HOSTING_BADGE,
  'Keine Installation',
  'Extraktion aus Ihrem SDB-PDF',
] as const;

/** Lösungssatz unter dem branchenspezifischen Pain (Branchen-Slugs ohne eigene Lead-Absätze). */
export const DEFAULT_SLUG_HERO_SOLUTION =
  'Gefahrstoff-QR liest Ihre Sicherheitsdatenblätter aus und erstellt daraus den KI-gestützten Entwurf für Verzeichnis und Betriebsanweisung. Sie prüfen und geben frei.';

/** Zweiter Weg neben der Registrierung: Live-Test auf der Startseite. */
export const DEFAULT_SLUG_HERO_DEMO_CTA = { label: 'Ohne Login live testen', href: HOME_LIVE_DEMO_HREF } as const;

/** Microcopy unter Hero-CTAs auf Produkt-Slugs. */
export const SLUG_HERO_PROOF_LINE = '3 eigene SDBs kostenlos testen · ohne Kreditkarte · Hosting in Deutschland';
