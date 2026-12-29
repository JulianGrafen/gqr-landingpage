/**
 * Einstieg des Bundles `scripts/article-cta-tracking.js` für statische Seiten ohne Next-Layout
 * (Blog, Rechtstexte): Seitenaufruf, Registrierungslinks und Artikel-CTAs.
 */
import { registerArticleCtaClickTracking } from '../lib/analytics/article-cta-click-tracking';
import { trackLandingViewOnce } from '../lib/analytics/funnel';
import { bindRegisterLinks } from '../lib/analytics/register-link-source';

trackLandingViewOnce();
bindRegisterLinks();
registerArticleCtaClickTracking();
