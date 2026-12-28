import { HOME_PRICING_CTA } from '@/config/home-sections/cta';
import { IN_PAGE_PRICING_SIFA_TAB_HREF } from '@/config/home-sections/pricing-audience';
import { COMMERCIAL_LANDING_LINKS } from '@/config/seo/commercial-landing-links';

/**
 * Zielgruppen-Weiche der Startseite (#fuer-sifas): Betriebe & Träger vs. externe SiFas.
 * Ersetzt die frühere Einzelsektion „Multi-Mandant“. Der Anker bleibt `fuer-sifas`
 * (Navigation, Footer und zahlreiche interne Links zeigen darauf).
 *
 * Konsument: <AudienceSplitSection> · Sync: npm run sync:home
 */

/** Stabiler Sprunganker, von Navigation und Footer verlinkt. */
export const AUDIENCE_SPLIT_ANCHOR_ID = 'fuer-sifas';

export interface AudienceColumn {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  points: readonly string[];
  cta: { label: string; href: string };
  /** Kontextlink auf die passende Landingpage. */
  landingLink: { label: string; href: string };
  /** Hervorgehobene Spalte (Teal-Rahmen wie die empfohlene Tarifkarte). */
  highlighted?: boolean;
}

export const AUDIENCE_SPLIT = {
  sectionId: AUDIENCE_SPLIT_ANCHOR_ID,
  headlineId: 'audienceSplitHeadline',
  eyebrow: 'Für wen?',
  headline: 'Ein Verzeichnis für Ihren Betrieb oder für alle Ihre Mandanten',
  columns: [
    {
      id: 'betriebe',
      eyebrow: 'Betriebe & Mehrstandort-Träger',
      title: 'Ihr Gefahrstoffverzeichnis selbst führen',
      intro:
        'Für Einzelbetriebe, Werke und Träger mit mehreren Einrichtungen, die Verzeichnis, Lager und Betriebsanweisungen intern pflegen.',
      points: [
        'Ein Zugang für alle Standorte und Einrichtungen',
        'Team-Rollen und Zugriffsrechte für Einrichtungsleitungen',
        'Kauf auf Rechnung mit Jahresabrechnung',
      ],
      cta: { label: 'Tarife für Betriebe ansehen →', href: HOME_PRICING_CTA.href },
      landingLink: COMMERCIAL_LANDING_LINKS.katasterSoftware,
    },
    {
      id: 'sifas',
      eyebrow: 'Externe SiFas & Arbeitsschutz-Büros (Multi-Mandant)',
      title: 'Mehrere Kundenbetriebe in einem Zugang',
      intro:
        'Für freiberufliche Fachkräfte für Arbeitssicherheit und Ingenieurbüros, die Gefahrstoffverzeichnisse für mehrere Kundenbetriebe führen.',
      points: [
        'Saubere Trennung nach Mandant, Werk und Tätigkeit',
        'Begehungs-Modus: Erfassung auch ohne SDB oder Mengenangabe',
        'Exporte als PDF oder Excel für die Betriebsprüfung',
        'Multi-Mandanten-Tarif mit monatlicher PDF-Rechnung',
      ],
      cta: { label: 'SiFa-Tarife ansehen →', href: IN_PAGE_PRICING_SIFA_TAB_HREF },
      landingLink: COMMERCIAL_LANDING_LINKS.sifaSoftware,
      highlighted: true,
    },
  ] satisfies readonly AudienceColumn[],
} as const;
