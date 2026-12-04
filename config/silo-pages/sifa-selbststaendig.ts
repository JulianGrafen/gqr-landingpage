import { SIFA_SELBSTSTAENDIG_DIR } from '@/config/static-redirects';
import type { HeroCopy } from '@/config/home-sections/hero';
import type { SeoFaqItem } from '@/lib/seo/seo-faq-types';
import {
  GEMINI_CRO_SIFA_SELBSTSTAENDIG_FAQ,
  GEMINI_CRO_SIFA_SELBSTSTAENDIG_FAQ_HEADLINE,
  GEMINI_CRO_SIFA_SELBSTSTAENDIG_HERO,
  GEMINI_CRO_SIFA_SELBSTSTAENDIG_META,
} from '@/config/seo/gemini-cro-sifa-selbststaendig-2026-12';

/** ASCII-Slug; die alte Umlaut-URL leitet per Stub weiter (`config/static-redirects.ts`). */
export const SIFA_SELBSTSTAENDIG_PATH = `/${SIFA_SELBSTSTAENDIG_DIR}/` as const;

export const SIFA_SELBSTSTAENDIG = {
  path: SIFA_SELBSTSTAENDIG_PATH,
  metaTitle: GEMINI_CRO_SIFA_SELBSTSTAENDIG_META.metaTitle,
  metaDescription: GEMINI_CRO_SIFA_SELBSTSTAENDIG_META.metaDescription,
  faqSectionHeadline: GEMINI_CRO_SIFA_SELBSTSTAENDIG_FAQ_HEADLINE,
  staticHero: {
    ...GEMINI_CRO_SIFA_SELBSTSTAENDIG_HERO,
  } satisfies HeroCopy,
  faq: GEMINI_CRO_SIFA_SELBSTSTAENDIG_FAQ satisfies readonly SeoFaqItem[],
} as const;