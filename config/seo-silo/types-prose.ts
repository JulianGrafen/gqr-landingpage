/** Fließtext-Abschnitt einer Silo-Seite (Darstellung: LandingProseSections). */
export interface ProseSectionCopy {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  paragraphs: readonly { lead?: string; text: string }[];
}
