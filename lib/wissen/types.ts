import type { LegalSourceId } from '@/config/legal/legal-sources';

/**
 * Deepinfo Landingpages — zentrale Typen für MDX-Frontmatter und UI.
 * Eine Datei pro Slug unter content/wissen/{slug}.mdx
 */

export interface DeepinfoFaqItem {
  question: string;
  answer: string;
}

export interface DeepinfoComparisonRow {
  criterion: string;
  manual: string;
  gqr: string;
}

export interface DeepinfoComparisonConfig {
  leftColumnTitle?: string;
  rightColumnTitle?: string;
  rows?: DeepinfoComparisonRow[];
}

/**
 * YAML-Frontmatter jeder Deepinfo-MDX-Datei.
 * `title` = H1; `slug` muss dem Dateinamen (ohne .mdx) entsprechen.
 */
export interface DeepinfoPageMeta {
  slug: string;
  title: string;
  metaDescription: string;
  subheadline: string;
  targetAudience: string;
  painPoint: string;
  ctaText: string;
  stickyCtaText: string;
  /** Optional: Ziel des Sticky-CTA (Default App-Registrierung). */
  ctaHref?: string;
  breadcrumbLabel: string;
  /** Optional: `<title>` ohne Layout-Suffix (z. B. High-Intent SERP). */
  documentTitle?: string;
  /** DFY-Turnkey-Block ganz oben (2.900-€-Paket). */
  showTurnkeyAudit?: boolean;
  comparison?: DeepinfoComparisonConfig;
  /** ISO-Datum der Erstveröffentlichung. */
  datePublished: string;
  /** ISO-Datum der letzten inhaltlichen Änderung (nicht bei Rebuilds oder Tippfehlern anpassen). */
  dateModified: string;
  /** Primärquellen aus config/legal/legal-sources.ts (Quellenblock und JSON-LD `citation`). */
  sources: LegalSourceId[];
  faq: DeepinfoFaqItem[];
}

export interface DeepinfoPage {
  meta: DeepinfoPageMeta;
  mdxSource: string;
}

/** Druckbare Browser-Vorlage (Formularfelder) auf Wissensseiten. */
export type PrintableTemplateField =
  | { kind: 'text' | 'date'; id: string; label: string; hint?: string }
  | { kind: 'textarea'; id: string; label: string; hint?: string; rows?: number }
  | { kind: 'checkboxes' | 'radio'; id: string; label: string; hint?: string; options: readonly string[] };

export type PrintableTemplateSection = {
  id: string;
  title: string;
  fields: readonly PrintableTemplateField[];
};

export type PrintableTemplate = {
  id: string;
  title: string;
  intro: string;
  sections: readonly PrintableTemplateSection[];
  footnote: string;
};
