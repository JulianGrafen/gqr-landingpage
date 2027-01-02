/**
 * Produkt-Showcase der Startseite (#funktionen): Kataster-Ansicht, Video-Tabs, A4-BA-Vorschau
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
    src: '/images/kataster-app-platzhalter.png',
    src2x: '/images/kataster-app-platzhalter@2x.png',
    alt: 'Aufbau des Gefahrstoffverzeichnisses in Gefahrstoff-QR mit Platzhaltern: Statusübersicht, Stoffliste und Lagerorte',
    width: 1024,
    height: 581,
    caption:
      'So ist das Kataster in der Anwendung aufgebaut: Verifizierung, TRGS-510-Hinweise und alle Stoffe mit Lagerort auf einen Blick.',
  } satisfies CoreFeaturesAppShowcase,
  importHint: {
    title: 'Altdaten per Batch-Upload',
    text: 'Ab KMU Pro laden Sie 20 bis 250 Sicherheitsdatenblätter auf einmal hoch. Für mehrere Werke oder sehr große Bestände gibt es individuelles Onboarding im Tarif Industrie / Beratungshaus.',
    link: { label: 'Tarife ansehen →', href: '#preise' },
  } satisfies CoreFeaturesImportHint,
} as const;