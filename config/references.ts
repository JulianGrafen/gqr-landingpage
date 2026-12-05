/**
 * Kundenstimmen (Betriebe, Träger und SiFas) für die Startseite (Social Proof unter dem Hero)
 * und den SiFa-Preis-Tab. Einzige Quelle für Testimonials.
 *
 * So trägst du eine Referenz ein:
 * 1. Einen der Slots in CUSTOMER_REFERENCES befüllen (nur mit schriftlicher Freigabe).
 * 2. Pflicht: `name` (Person), `buro` (Firma, Träger oder Büro) und `zitat` (echter Wortlaut).
 * 3. Optional: `rolle`, `fotoSrc` (Datei unter `/public`, z. B. `/images/references/…`),
 *    `url` (Mandanten- oder Profil-Link).
 * 4. Erst `verified: true` schaltet die Stimme frei. Unverifizierte Slots werden nie gerendert;
 *    ohne freigegebene Stimme erscheint kein Referenz-Block (keine Platzhalter, keine Fake-Namen).
 */

export type CustomerReference = {
  /** Stabiler Schlüssel des Slots. */
  id: string;
  name: string;
  buro: string;
  rolle?: string;
  fotoSrc?: string;
  zitat?: string;
  url?: string;
  /** Nur `true` bei echter, schriftlich freigegebener Kundenstimme. */
  verified: boolean;
};

/** Startseite: höchstens zwei Stimmen (eine aus Betrieb/Träger, eine von einer externen SiFa). */
export const HOME_REFERENCES_MAX = 2;

export const CUSTOMER_REFERENCES: readonly CustomerReference[] = [
  { id: 'betrieb-traeger', name: '', buro: '', verified: false },
  { id: 'externe-sifa', name: '', buro: '', verified: false },
];

/** Freigegebene Stimmen mit vollständigem Namen, Organisation und Zitat. */
export function selectVerifiedReferences(limit?: number): CustomerReference[] {
  const verified = CUSTOMER_REFERENCES.filter(
    (reference) =>
      reference.verified &&
      reference.name.trim() !== '' &&
      reference.buro.trim() !== '' &&
      (reference.zitat ?? '').trim() !== '',
  );
  return limit === undefined ? verified : verified.slice(0, limit);
}
