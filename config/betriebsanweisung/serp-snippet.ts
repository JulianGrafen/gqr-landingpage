/**
 * SERP-Snippets (Title + Meta-/OG-Description) aller Betriebsanweisungs-Stoffseiten.
 *
 * - Eine Quelle für alle `/betriebsanweisung/[slug]/`-Seiten; Einzel-Overrides nur über
 *   `resolve-gemini-cro-ba-override.ts` bzw. `BA_SERP_FROZEN_SLUGS`.
 * - Kein Haftungs-Disclaimer im Snippet: Der Hinweis „KI-gestützter Entwurf (gemäß TRGS 555)“
 *   steht sichtbar in der BA-Vorschau auf der Seite selbst.
 * - Keine Gedankenstriche (Em-/En-Dash); Kandidaten absteigend nach Länge für lange Stoffnamen.
 */

type SnippetCandidates = readonly ((substanceName: string) => string)[];

/** Standard-Snippet: kostenloses Muster, Stand und QR-Aushang sofort sichtbar (GSC-Audit 12/2026). */
export const BA_SERP_TITLE_CANDIDATES: SnippetCandidates = [
  (name) => `Betriebsanweisung ${name}: Kostenloses Muster TRGS 555`,
  (name) => `Betriebsanweisung ${name} (TRGS 555): Muster 2026`,
  (name) => `Betriebsanweisung ${name} (TRGS 555): Muster`,
  (name) => `Betriebsanweisung ${name} (TRGS 555)`,
  (name) => `Betriebsanweisung ${name}`,
];

export const BA_SERP_DESCRIPTION_CANDIDATES: SnippetCandidates = [
  (name) =>
    `Kostenloses Muster der Betriebsanweisung für ${name} nach TRGS 555, Stand 2026: H-Sätze, PSA, Erste Hilfe und QR-Code-Aushang. Eigenes SDB testen.`,
  (name) =>
    `Kostenloses Muster der Betriebsanweisung für ${name} nach TRGS 555, Stand 2026: H-Sätze, PSA und QR-Code-Aushang. Eigenes SDB ohne Login testen.`,
  (name) =>
    `Kostenloses Muster der Betriebsanweisung für ${name} nach TRGS 555, Stand 2026, mit H-Sätzen, PSA und QR-Code-Aushang. Eigenes SDB testen.`,
  (name) =>
    `Betriebsanweisung ${name}: kostenloses Muster nach TRGS 555 (Stand 2026) mit H-Sätzen und QR-Code-Aushang. Eigenes SDB testen.`,
];

/**
 * Seiten, die mit dem bisherigen Snippet bereits Klicks liefern: Snippet bewusst eingefroren,
 * damit die Umstellung des Standard-Snippets ihre CTR nicht verändert.
 */
export const BA_SERP_FROZEN_SLUGS: ReadonlySet<string> = new Set([
  'schwefelsaure-trgs-555',
  'grundierung-trgs-555',
  'haftgrund-trgs-555',
]);

export const BA_SERP_FROZEN_TITLE_CANDIDATES: SnippetCandidates = [
  (name) => `Betriebsanweisung ${name} (TRGS 555): Muster & PDF`,
];

export const BA_SERP_FROZEN_DESCRIPTION_CANDIDATES: SnippetCandidates = [
  (name) =>
    `TRGS-555-Betriebsanweisung für ${name} mit H-Sätzen, PSA & Lagerklasse. Eigenes SDB-PDF reinziehen und fertige BA inkl. QR-Code ohne Login testen.`,
];

export const BA_OG_IMAGE_ALT = (substanceName: string) => `Muster-Betriebsanweisung ${substanceName} nach TRGS 555`;
