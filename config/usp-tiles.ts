/**
 * USP-Kacheln der Hero-Bereiche (Startseite, Branchen, Betriebsanweisungen, Produktseiten).
 * Regel: Titel höchstens vier Wörter, Text eine kurze Zeile, damit alles auf einen Blick erfassbar ist.
 * Copy-Regeln: keine Zeitversprechen, keine Konformitätsaussagen, KI-Ergebnis = Entwurf.
 *
 * Konsument: <UspTiles>
 */

export type UspIconId = 'document' | 'warehouse' | 'qr' | 'audit' | 'approval' | 'clients';

export interface UspTile {
  icon: UspIconId;
  title: string;
  text: string;
}

export const USP_TILES_LABEL = 'Zentrale Vorteile';

const QR_TILE: UspTile = { icon: 'qr', title: 'Notfallinfo per QR', text: 'Am Gebinde scannen, ohne App' };

/** Standard: die vier Alleinstellungsmerkmale des Produkts. */
export const DEFAULT_USP_TILES: readonly UspTile[] = [
  { icon: 'document', title: 'Kein Abtippen', text: 'SDB auslesen, jede Angabe mit Fundstelle' },
  { icon: 'warehouse', title: 'Lagerkonflikte sehen', text: 'TRGS-510-Hinweise je Lagerort' },
  QR_TILE,
  { icon: 'audit', title: 'Lücken vor dem Audit', text: 'Fehlende Menge im Export rot markiert' },
];

export const BETRIEBSANWEISUNG_USP_TILES: readonly UspTile[] = [
  { icon: 'document', title: 'Kein Abtippen', text: 'Angaben aus Ihrem Lieferanten-SDB' },
  { icon: 'audit', title: 'KI-gestützter Entwurf', text: 'Gemäß TRGS 555 gegliedert' },
  { icon: 'approval', title: 'Freigabe bei Ihnen', text: 'Durch den Arbeitgeber (§ 14 GefStoffV)' },
  { icon: 'qr', title: 'QR-Code am Gebinde', text: 'Mit Kataster und Anweisung verknüpft' },
];

export const SIFA_USP_TILES: readonly UspTile[] = [
  { icon: 'clients', title: 'Mandanten getrennt', text: 'Nach Betrieb, Werk und Tätigkeit' },
  { icon: 'document', title: 'Kein Abtippen', text: 'SDB auslesen, jede Angabe mit Fundstelle' },
  { icon: 'approval', title: 'Excel-Import', text: 'Stofflisten übernehmen, auch ohne SDB' },
  { icon: 'audit', title: 'Export je Mandant', text: 'Verzeichnis als PDF und Excel' },
];
