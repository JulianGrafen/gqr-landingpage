import type { HomeCtaLink } from '@/config/home-sections/cta';
import { LIVE_DEMO_ANCHOR_ID } from '@/config/home-sections/hero';

/**
 * Pain → Lösung direkt unter dem Hero: drei Alltagsprobleme und was Gefahrstoff-QR daran ändert.
 * Jede Lösung nennt ein Alleinstellungsmerkmal (SDB-Fundstelle, Lückenmarkierung, QR ohne App).
 * Copy-Regeln: keine Zeitversprechen, keine Konformitätsaussagen, KI-Ergebnis = Entwurf.
 *
 * Konsument: <PainSolutionSection> · Sync: npm run sync:home
 */

export interface PainSolutionCard {
  id: string;
  pain: string;
  solutionTitle: string;
  solution: string;
}

export const PAIN_SOLUTION = {
  sectionId: 'pain-loesung',
  headlineId: 'painSolutionHeadline',
  eyebrow: 'Kennen Sie das?',
  headline: 'Drei Stellen, an denen Excel im Alltag scheitert',
  painLabel: 'Heute',
  cards: [
    {
      id: 'abtippen',
      pain: 'Sie tippen H-Sätze, Lagerklasse und Schutzmaßnahmen aus 16 SDB-Abschnitten ab.',
      solutionTitle: 'PDF hochladen statt abtippen',
      solution: 'Die Angaben werden ausgelesen, mit Verweis auf den SDB-Abschnitt. So prüfen Sie direkt an der Quelle.',
    },
    {
      id: 'begehung',
      pain: 'Die Begehung steht an, und die SDB-Versionen liegen in E-Mails und Ordnern.',
      solutionTitle: 'Lücken vor der Prüfung sehen',
      solution: 'Ein Verzeichnis mit Revisionsverlauf. Fehlende Angaben sind im PDF- und Excel-Export rot markiert.',
    },
    {
      id: 'notfall',
      pain: 'Am Regal passiert etwas, und die Betriebsanweisung hängt im Büro.',
      solutionTitle: 'QR-Code am Gebinde scannen',
      solution: 'Erste Hilfe und Schutzmaßnahmen erscheinen auf dem Smartphone, ohne App-Installation.',
    },
  ] satisfies readonly PainSolutionCard[],
  cta: { label: 'Mit Beispiel-SDB ausprobieren', href: `#${LIVE_DEMO_ANCHOR_ID}` } satisfies HomeCtaLink,
} as const;
