import type { HomeCtaLink } from '@/config/home-sections/cta';
import { LIVE_DEMO_ANCHOR_ID } from '@/config/home-sections/hero';

/**
 * Vorher/Nachher direkt unter dem Hero: vier Alltagssituationen, je eine kurze Zeile pro Seite.
 * Ersetzt auf der Startseite auch die frühere lange Excel-Vergleichstabelle.
 * Copy-Regeln: keine Zeitversprechen, keine Konformitätsaussagen, KI-Ergebnis = Entwurf.
 *
 * Konsument: <PainSolutionSection> · Sync: npm run sync:home
 */

export interface PainSolutionRow {
  situation: string;
  before: string;
  after: string;
}

export const PAIN_SOLUTION = {
  sectionId: 'pain-loesung',
  headlineId: 'painSolutionHeadline',
  headline: 'Was sich gegenüber Excel ändert',
  columnLabels: { situation: 'Situation', before: 'Heute', after: 'Mit Gefahrstoff-QR' },
  rows: [
    {
      situation: 'Neuer Stoff',
      before: '16 SDB-Abschnitte abtippen',
      after: 'PDF hochladen, Entwurf prüfen',
    },
    {
      situation: 'Begehung',
      before: 'SDB-Versionen in E-Mails suchen',
      after: 'Ein Verzeichnis, fehlende Mengen rot markiert',
    },
    {
      situation: 'Mehrere Standorte',
      before: 'Getrennte Excel-Dateien',
      after: 'Ein Zugang, sauber getrennt',
    },
    {
      situation: 'Notfall am Regal',
      before: 'Betriebsanweisung hängt im Büro',
      after: 'QR-Code am Gebinde scannen',
    },
  ] satisfies readonly PainSolutionRow[],
  cta: { label: 'Mit Beispiel-SDB ausprobieren', href: `#${LIVE_DEMO_ANCHOR_ID}` } satisfies HomeCtaLink,
} as const;
