/**
 * Produkt-Showcase der Startseite (#funktionen): Dashboard-Screenshot, Video-Tabs, A4-BA-Vorschau
 * und 3 Kernfunktionen-Karten (nur Funktionen, die live sind) + Hinweis auf den Altdaten-Import.
 * Konsument: <ProductShowcaseSection> · Sync: npm run sync:home
 */

export interface CoreFeatureCard {
  eyebrow: string;
  title: string;
  description: string;
  points: readonly string[];
}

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
  headline: 'Vom Sicherheitsdatenblatt zum prüffähigen Gefahrstoffverzeichnis',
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
  cardsHeadline: 'Kernfunktionen',
  cards: [
    {
      eyebrow: 'Nachvollziehbarkeit',
      title: 'Revisionsverlauf für ISO- und BG-Audits',
      description: 'Jede Änderung wird mit Zeitstempel und Nutzer protokolliert.',
      points: ['Lückenlose Freigaben', 'Exakte Feldänderungen', 'Klare Antwort auf „Wer hat was geändert?“'],
    },
    {
      eyebrow: 'Multi-Standort',
      title: 'Werke, Bereiche und Lagerorte getrennt führen',
      description: 'Compliance-Übersicht pro Standort für Betriebsleitung und SiFa.',
      points: ['Hierarchie bis zum Lagerort', 'SDB-Vollständigkeit pro Bereich', 'Exportierbare Listen pro Ort'],
    },
    {
      eyebrow: 'Notfall-QR',
      title: 'Notfallinfos per QR-Code am Gebinde',
      description: 'Erste Hilfe und Schutzmaßnahmen per Smartphone, direkt am Lagerort.',
      points: ['Notfallansicht je Gefahrstoff', 'Erste Hilfe und Schutzmaßnahmen aus dem SDB', 'Einsatzbereit in Lager und Produktion'],
    },
  ] satisfies readonly CoreFeatureCard[],
  importHint: {
    title: 'Altdaten per Batch-Upload',
    text: 'Ab KMU Pro laden Sie 20 bis 250 Sicherheitsdatenblätter auf einmal hoch. Für mehrere Werke oder sehr große Bestände gibt es individuelles Onboarding im Tarif Industrie / Beratungshaus.',
    link: { label: 'Tarife ansehen →', href: '#preise' },
  } satisfies CoreFeaturesImportHint,
} as const;