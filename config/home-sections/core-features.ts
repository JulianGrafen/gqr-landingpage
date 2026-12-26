/**
 * Produkt-Showcase der Startseite (#funktionen): Dashboard-Screenshot, Video-Tabs, A4-BA-Vorschau
 * und Hinweis auf den Altdaten-Import.
 * Konsument: <ProductShowcaseSection> · Sync: npm run sync:home
 */

export interface CoreFeaturesImportHint {
  title: string;
  text: string;
  link: { label: string; href: string };
}

export interface CoreFeaturesAppShowcase {
  src: string;
  src2x?: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export const CORE_FEATURES = {
  sectionId: 'funktionen',
  headlineId: 'funktionenHeadline',
  eyebrow: 'Produkt',
  headline: 'Vom Sicherheitsdatenblatt zum digitalen Chemikalienkataster',
  lead: 'Alles, was Betriebe und SiFas für Verzeichnis, Lager und Notfall brauchen, in einer Datenbasis.',
  appShowcase: {
    src: '/images/app-screenshot-dashboard.png',
    src2x: '/images/app-screenshot-dashboard@2x.png',
    alt: 'Gefahrstoffverzeichnis mit Statusübersicht, Stoffliste und Lagerorten in Gefahrstoff-QR',
    width: 1024,
    height: 581,
    caption:
      'So sieht das Kataster in der Anwendung aus: Verifizierung, TRGS-510-Hinweise und alle Stoffe mit Lagerort auf einen Blick.',
  } satisfies CoreFeaturesAppShowcase,
  importHint: {
    title: 'Altdaten per Batch-Upload',
    text: 'Ab KMU Pro laden Sie 20 bis 250 Sicherheitsdatenblätter auf einmal hoch. Für mehrere Werke oder sehr große Bestände gibt es individuelles Onboarding im Tarif Industrie / Beratungshaus.',
    link: { label: 'Tarife ansehen →', href: '#preise' },
  } satisfies CoreFeaturesImportHint,
} as const;