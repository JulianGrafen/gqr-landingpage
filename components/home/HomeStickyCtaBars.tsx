import { HOME_CTA_MICROCOPY, HOME_PRIMARY_CTA } from '@/config/home-sections/cta';

/**
 * Sticky-CTA-Leisten der statischen Marketing-Seiten (Sichtbarkeit: `/scripts/sticky-cta-bars.js`).
 * Desktop: Leiste unter dem Header · Mobil: Leiste am unteren Bildschirmrand.
 */

export function HeaderStickyCtaBar() {
  return (
    <div className="header-sticky-cta-bar" data-header-sticky-cta="" hidden>
      <a className="header-sticky-cta-bar__action" href={HOME_PRIMARY_CTA.href}>
        {HOME_PRIMARY_CTA.label} <span aria-hidden="true">→</span>
      </a>
      <p className="header-sticky-cta-bar__microcopy">{HOME_CTA_MICROCOPY}</p>
    </div>
  );
}

export function MobileStickyCtaBar() {
  return (
    <div className="mobile-sticky-cta" data-mobile-sticky-cta="" hidden>
      <a className="btn-cta-orange btn-cta-orange--block" href={HOME_PRIMARY_CTA.href}>
        {HOME_PRIMARY_CTA.label}
      </a>
      <p className="mobile-sticky-cta__hint">{HOME_CTA_MICROCOPY}</p>
    </div>
  );
}
