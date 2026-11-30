import type { HazardousSubstanceSlug } from '@/config/betriebsanweisung/entries';

export const GEMINI_CRO_CAMPAIGN_DATE = '2026-11-30' as const;
export const GEMINI_CRO_GSC_PERIOD = '2026-10-31 bis 2026-11-27' as const;
export const GEMINI_CRO_SOURCE = 'gemini-cro' as const;

/** Nur SERP (Title + Meta-Description), ohne H1- oder CTA-Overrides. */
export type GeminiCroBetriebsanweisungSerpOverride = {
  /** Kandidatenliste; `fitTitle` wählt den ersten Eintrag ≤58 Zeichen. */
  titleCandidates: readonly string[];
  descriptionCandidates: readonly string[];
};

export const GEMINI_CRO_BA_SERP_OVERRIDES_2026_11_30: Partial<
  Record<HazardousSubstanceSlug, GeminiCroBetriebsanweisungSerpOverride>
> = {
  'haftgrund-trgs-555': {
    titleCandidates: [
      'Betriebsanweisung Haftgrund (TRGS 555): Muster und SDB-Entwurf',
      'Betriebsanweisung Haftgrund (TRGS 555): Muster & SDB-Entwurf',
      'Betriebsanweisung Haftgrund (TRGS 555): Muster & SDB',
      'Betriebsanweisung Haftgrund (TRGS 555): SDB-Entwurf',
    ],
    descriptionCandidates: [
      'Vorlage zur Betriebsanweisung Haftgrund nach TRGS 555: Hersteller-SDB hochladen und einen Entwurf zur fachlichen Prüfung erzeugen lassen.',
    ],
  },
};