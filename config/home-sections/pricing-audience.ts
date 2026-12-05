/** Zielgruppen-Umschalter in #preise (Query: ?tab=sifa). */
export const HOME_PRICING_AUDIENCE_QUERY_KEY = 'tab' as const;

export const HOME_PRICING_AUDIENCE_SIFA_VALUE = 'sifa' as const;

export const HOME_PRICING_AUDIENCE_TABS = {
  kmu: {
    id: 'kmu',
    label: 'Betrieb / KMU',
  },
  sifa: {
    id: 'sifa',
    label: 'Externe SiFa',
  },
} as const;

export type HomePricingAudienceId = keyof typeof HOME_PRICING_AUDIENCE_TABS;

export const HOME_PRICING_SIFA_TAB_HREF = `/?${HOME_PRICING_AUDIENCE_QUERY_KEY}=${HOME_PRICING_AUDIENCE_SIFA_VALUE}#preise` as const;

/** Dedizierte Preisseite mit aktivem SiFa-Tab (Deep-Link). */
export const PRICING_PAGE_SIFA_TAB_HREF = `/pricing/?${HOME_PRICING_AUDIENCE_QUERY_KEY}=${HOME_PRICING_AUDIENCE_SIFA_VALUE}` as const;
/** In-Page-Sprung zur Preissektion der aktuellen Seite mit aktivem SiFa-Tab (siehe `usePricingUrlState`). */
export const IN_PAGE_PRICING_SIFA_TAB_HREF = `#preise?${HOME_PRICING_AUDIENCE_QUERY_KEY}=${HOME_PRICING_AUDIENCE_SIFA_VALUE}` as const;
