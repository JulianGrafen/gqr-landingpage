/**
 * Rendert die konfigurationsgetriebenen Startseiten-Blöcke in die statische index.html (9 Sektionen):
 * Hero, Pain/Lösung, Social Proof, Produkt-Showcase, QR-Praxis + Zielgruppen-Weiche, Excel-Vergleich, ROI-Rechner,
 * Preise, Gründer/Datenschutz/FAQ sowie Navigation, Sticky-CTAs und JSON-LD.
 *
 * Ausführen: npm run sync:home
 * Quelle: config/aeo-config.ts, config/home-sections/*, config/landing-home-seo-faq.ts
 */
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AudienceSplitSection } from '@/components/home/AudienceSplitSection';
import { HeaderStickyCtaBar, MobileStickyCtaBar } from '@/components/home/HomeStickyCtaBars';
import { PainSolutionSection } from '@/components/home/PainSolutionSection';
import { PricingDecisionLinks } from '@/components/home/PricingDecisionLinks';
import { ProductShowcaseSection } from '@/components/home/ProductShowcaseSection';
import { QrPracticeSection } from '@/components/home/QrPracticeSection';
import { RoiCalculatorSection } from '@/components/home/RoiCalculatorSection';
import { SocialProofSection } from '@/components/home/SocialProofSection';
import { ExcelComparisonSection } from '@/components/home/ExcelComparisonSection';
import { HomeFaqContactFooter } from '@/components/home/HomeFaqContact';
import { HomeFaqItems } from '@/components/home/HomeFaqItems';
import { HomeHeroCopy } from '@/components/home/HomeHeroCopy';
import { HeroSdbSupplierHint } from '@/components/home/HeroSdbSupplierHint';
import { HomeNavigation } from '@/components/home/HomeNavigation';
import { HomeFaqExpertToggle } from '@/components/home/HomeFaqExpertToggle';
import { HomeFounderTrustSection } from '@/components/home/HomeFounderTrustSection';
import { ComplianceAssuranceSection } from '@/components/compliance/ComplianceAssuranceSection';
import { HomePricingSection } from '@/components/home/HomePricingSection';
import { EnterpriseSiteFooter } from '@/components/site/EnterpriseSiteFooter';
import { LANDING_HOME_PURCHASE_FAQ, LANDING_HOME_SEO_FAQ } from '@/config/landing-home-seo-faq';
import { AEO_CONTENT_UPDATED } from '@/config/aeo-config';
import { OUTPUT_PREVIEW } from '@/config/home-sections/output-preview';
import { QR_PRACTICE } from '@/config/home-sections/qr-practice';
import { HOME_SEO, HOME_SPEAKABLE_SELECTORS } from '@/config/site-seo';
import { buildFaqPageSchema } from '@/lib/seo/build-faq-page-schema';
import { renderStaticHeadMeta } from '@/lib/seo/render-static-head-meta';
import { buildWebPageSchema } from '@/lib/seo/build-webpage-schema';
import { buildOrganizationSchema } from '@/lib/seo/build-organization-schema';
import { buildSoftwareApplicationSchema } from '@/lib/seo/build-software-application-schema';
import { buildWebSiteSchema } from '@/lib/seo/build-website-schema';
import { serializeJsonLd, type JsonLdObject } from '@/lib/seo/serialize-json-ld';
import { replaceMarkedBlocks } from '@/lib/static-html/replace-marked-blocks';

const INDEX_HTML_PATH = resolve(process.cwd(), 'index.html');

/**
 * Die statische LP (`index.html`) lädt Assets vom Repo-Root, nicht aus `public/`.
 * Diese Pfade werden bei jedem Sync aus `public/` gespiegelt (Dateien oder ganze Ordner).
 */
const STATIC_ROOT_ASSET_PATHS = [
  'images/trust',
  'images/cro',
  'videos',
  OUTPUT_PREVIEW.baSpotlight.a4Image.src.replace(/^\//, ''),
] as const;

function syncPublicAssetsToStaticRoot(): void {
  for (const relativePath of STATIC_ROOT_ASSET_PATHS) {
    const src = resolve(process.cwd(), 'public', relativePath);
    if (!existsSync(src)) continue;
    const dest = resolve(process.cwd(), relativePath);
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(src, dest, { recursive: true, force: true, filter: (path) => !basename(path).startsWith('.') });
  }
}

/** Echtes Schrank-Foto für den QR-Praxisblock vorhanden? Sonst bleibt das Smartphone-Mockup. */
const hasQrPracticePhoto = existsSync(resolve(process.cwd(), 'public', QR_PRACTICE.photo.src.replace(/^\//, '')));

function renderJsonLdScript(data: JsonLdObject): string {
  return ` <script type="application/ld+json">\n${serializeJsonLd(data, 1)}\n </script>`;
}

function renderHtml(element: ReactElement): string {
  return renderToStaticMarkup(element);
}

const html = readFileSync(INDEX_HTML_PATH, 'utf8');

const updatedHtml = replaceMarkedBlocks(html, {
  SOFTWARE_APPLICATION_JSONLD: () => renderJsonLdScript(buildSoftwareApplicationSchema()),
  ORGANIZATION_JSONLD: () => renderJsonLdScript(buildOrganizationSchema()),
  WEBSITE_JSONLD: () => renderJsonLdScript(buildWebSiteSchema()),
  FAQ_JSONLD: () => renderJsonLdScript(buildFaqPageSchema(LANDING_HOME_SEO_FAQ)),
  FAQ_ITEMS: () => renderHtml(<HomeFaqItems items={LANDING_HOME_PURCHASE_FAQ} />),
  FAQ_EXPERT_ITEMS: () => renderHtml(<HomeFaqExpertToggle />),
  FAQ_FOOTER: () => renderHtml(<HomeFaqContactFooter />),
  EXCEL_COMPARISON: () => renderHtml(<ExcelComparisonSection />),
  AUDIENCE_SPLIT: () => renderHtml(<AudienceSplitSection />),
  PRODUCT_SHOWCASE: () => renderHtml(<ProductShowcaseSection />),
  QR_PRACTICE: () => renderHtml(<QrPracticeSection hasPracticePhoto={hasQrPracticePhoto} />),
  ROI_CALCULATOR: () => renderHtml(<RoiCalculatorSection />),
  HEADER_STICKY_CTA: () => renderHtml(<HeaderStickyCtaBar />),
  MOBILE_STICKY_CTA: () => renderHtml(<MobileStickyCtaBar />),
  NAV_DESKTOP: () => renderHtml(<HomeNavigation variant="desktop" />),
  NAV_MOBILE: () => renderHtml(<HomeNavigation variant="mobile" />),
  HERO_COPY: () => renderHtml(<HomeHeroCopy />),
  HERO_SDB_SUPPLIER_HINT: () => renderHtml(<HeroSdbSupplierHint />),
  PAIN_SOLUTION: () => renderHtml(<PainSolutionSection />),
  COMPLIANCE_ASSURANCE: () => renderHtml(<ComplianceAssuranceSection />),
  SOCIAL_PROOF: () => renderHtml(<SocialProofSection />),
  HEAD_META: () => renderStaticHeadMeta(HOME_SEO),
  WEBPAGE_JSONLD: () =>
    renderJsonLdScript(
      buildWebPageSchema(HOME_SEO, { dateModified: AEO_CONTENT_UPDATED, speakableSelectors: HOME_SPEAKABLE_SELECTORS }),
    ),
  SITE_FOOTER: () => renderHtml(<EnterpriseSiteFooter />),
  FOUNDER_TRUST: () => renderHtml(<HomeFounderTrustSection />),
  PRICING_SECTION: () => renderHtml(<HomePricingSection />),
  PRICING_DECISION_LINKS: () => renderHtml(<PricingDecisionLinks />),
});

const PRICING_BOOTSTRAP_TAG =
  '<script src="/scripts/pricing-persona-bootstrap.js?v=1"></script>';
const PRICING_SCRIPT_TAG = '<script src="/scripts/pricing-section.js?v=6" defer></script>';
const LEGACY_PRICING_SCRIPTS =
  /\s*<script src="\/scripts\/pricing-billing\.js(?:\?v=\d+)?" defer><\/script>\s*<script src="\/scripts\/pricing-tier-features\.js" defer><\/script>/;

let finalHtml = updatedHtml;
if (!finalHtml.includes('/scripts/pricing-persona-bootstrap.js')) {
  finalHtml = finalHtml.replace('</head>', ` ${PRICING_BOOTSTRAP_TAG}\n</head>`);
}
if (LEGACY_PRICING_SCRIPTS.test(finalHtml)) {
  finalHtml = finalHtml.replace(LEGACY_PRICING_SCRIPTS, `\n ${PRICING_SCRIPT_TAG}`);
} else {
  finalHtml = finalHtml.replace(
    /<script src="\/scripts\/pricing-section\.js\?v=\d+" defer><\/script>/,
    PRICING_SCRIPT_TAG,
  );
  if (!finalHtml.includes('/scripts/pricing-section.js')) {
    finalHtml = finalHtml.replace(
      /(\s*<script src="\/scripts\/sdb-preview\.js[^"]*" defer><\/script>)/,
      `$1\n ${PRICING_SCRIPT_TAG}`,
    );
  }
}

writeFileSync(INDEX_HTML_PATH, finalHtml, 'utf8');
syncPublicAssetsToStaticRoot();
console.log('✓ index.html: AEO-Blöcke aus der zentralen Konfiguration synchronisiert');
console.log(`✓ Assets aus public/ gespiegelt: ${STATIC_ROOT_ASSET_PATHS.join(', ')}`);
