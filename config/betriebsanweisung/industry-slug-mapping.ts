import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';
import type { IndustrySlug } from '@/config/industry-solutions';

/**
 * Explizite Zuordnung Betriebsanweisungs-Stoffseite → Branchen-Landingpage `/loesungen/{slug}/`.
 * Ergänzt die Stichwort-Zuordnung (`industry-solution-keywords.ts`); gemappte Branchen werden zuerst angezeigt.
 * Erweitern: Slug in die Liste der Branche eintragen — nur existierende Slugs kompilieren.
 */
export const BA_INDUSTRY_SLUG_MAPPING: Partial<Record<IndustrySlug, readonly HazardousSubstanceSlug[]>> = {
  'kfz-werkstatt': [
    'bremsenreiniger-trgs-555',
    'startpilot-trgs-555',
    'frostschutzmittel-trgs-555',
    'felgenreiniger-trgs-555',
    'waschbenzin-trgs-555',
    'oelbindemittel-trgs-555',
    'scheibenfrostschutz-trgs-555',
  ],
  'shk-betrieb': ['kaeltemittel-trgs-555', 'heizoel-el-trgs-555'],
};

/** Standard-Hinweis unter jeder Betriebsanweisung: Lagerung des Stoffs nach TRGS 510 prüfen. */
export const BA_STORAGE_CHECK_LINK = {
  href: '/trgs-510-zusammenlagerungs-check/',
  label: (substanceName: string) => `Zusammenlagerung von ${substanceName} nach TRGS 510 prüfen`,
  description: 'Lagerklassen auswählen und sofort sehen, ob Zusammenlagerung erlaubt, eingeschränkt oder nur separat möglich ist.',
} as const;
