import { BETRIEBSANWEISUNG_HERO_DISCLAIMER } from '@/config/legal/site-copy';

/** Hero-Subheadline der pSEO-Slug-Seiten (Absätze wie auf der Startseite). */

/** Hub /betriebsanweisung/ */
export const BETRIEBSANWEISUNG_HUB_HERO_LEAD: readonly string[] = [
  `Eine Betriebsanweisung nach TRGS 555 beschreibt für einen Gefahrstoff, welche Gefahren am Arbeitsplatz bestehen, welche Schutzmaßnahmen gelten und was im Notfall zu tun ist. Sie ist nach § 14 GefStoffV Pflicht und muss auf dem Sicherheitsdatenblatt des tatsächlich verwendeten Produkts beruhen.`,
  `${BETRIEBSANWEISUNG_HERO_DISCLAIMER} Diese Übersicht enthält bewusst keine CAS-, GHS- oder H/P-Angaben. Maßgeblich sind die Angaben im Sicherheitsdatenblatt Ihres Lieferanten.`,
] as const;

export function buildBetriebsanweisungHeroSubheadlineParagraphs(substanceName: string): readonly string[] {
  return [
    `Lieferanten-SDB für ${substanceName} hochladen, KI-gestützten Entwurf (gemäß TRGS 555) und Kataster-Eintrag prüfen.`,
    'Verantwortlich für Prüfung und Freigabe ist der Arbeitgeber (§ 14 GefStoffV), die SiFa berät.',
  ] as const;
}
