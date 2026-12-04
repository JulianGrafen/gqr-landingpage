/**
 * Erzeugt die SiFa-Zielgruppenseite (ASCII-Slug, siehe `SIFA_SELBSTSTAENDIG_DIR`) aus index.html.
 */
import fs from 'node:fs';
import path from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { HomeFaqItems } from '@/components/home/HomeFaqItems';
import { HomeHeroCopy } from '@/components/home/HomeHeroCopy';
import { CeoGeminiClickPageMidCta } from '@/components/marketing/CeoGeminiClickPageMidCta';
import { SifaSelbststaendigContextLinks } from '@/components/silo/SifaSelbststaendigContextLinks';
import { SifaSelbststaendigFaqFooter } from '@/components/silo/SifaSelbststaendigFaqFooter';
import { SifaSelbststaendigFeatureSection } from '@/components/silo/SifaSelbststaendigFeatureSection';
import { AEO_CONTENT_UPDATED } from '@/config/aeo-config';
import { GEMINI_CRO_SIFA_SELBSTSTAENDIG_BOTTOM_CTA } from '@/config/seo/gemini-cro-sifa-selbststaendig-2026-12';
import { GEMINI_CRO_SIFA_SELBSTSTAENDIG_MID_CTA } from '@/config/seo/gemini-cro-sifa-selbststaendig-2026-12';
import { SIFA_SELBSTSTAENDIG } from '@/config/silo-pages/sifa-selbststaendig';
import { SIFA_SELBSTSTAENDIG_DIR } from '@/config/static-redirects';
import { buildBreadcrumbSchema } from '@/lib/seo/build-breadcrumb-schema';
import { buildFaqPageSchema } from '@/lib/seo/build-faq-page-schema';
import { buildSiloBreadcrumbs, buildSiloPageSeoMeta } from '@/lib/seo/build-silo-page-seo';
import { buildWebPageSchema } from '@/lib/seo/build-webpage-schema';
import { renderStaticHeadMeta } from '@/lib/seo/render-static-head-meta';
import { serializeJsonLd, type JsonLdObject } from '@/lib/seo/serialize-json-ld';
import { replaceMarkedBlocks } from '@/lib/static-html/replace-marked-blocks';

const ROOT = process.cwd();
const SOURCE = path.join(ROOT, 'index.html');
const OUT_DIR = path.join(ROOT, SIFA_SELBSTSTAENDIG_DIR);
const OUT_FILE = path.join(OUT_DIR, 'index.html');

const silo = SIFA_SELBSTSTAENDIG;
const seoMeta = buildSiloPageSeoMeta({
  path: silo.path,
  metaTitle: silo.metaTitle,
  metaDescription: silo.metaDescription,
  breadcrumbLabel: 'SiFa Software',
});
const faqItems = [...silo.faq];
const bottomCta = GEMINI_CRO_SIFA_SELBSTSTAENDIG_BOTTOM_CTA;

function renderJsonLdScript(data: JsonLdObject): string {
  return `<script type="application/ld+json">\n${serializeJsonLd(data, 1)}\n </script>`;
}

let html = replaceMarkedBlocks(fs.readFileSync(SOURCE, 'utf8'), {
  HEAD_META: () => renderStaticHeadMeta(seoMeta),
  WEBPAGE_JSONLD: () =>
    renderJsonLdScript(buildWebPageSchema(seoMeta, { dateModified: AEO_CONTENT_UPDATED })),
  FAQ_JSONLD: () =>
    [
      renderJsonLdScript(buildFaqPageSchema(faqItems)),
      renderJsonLdScript(buildBreadcrumbSchema(buildSiloBreadcrumbs('SiFa Software'))),
    ].join('\n'),
  FAQ_ITEMS: () => renderToStaticMarkup(<HomeFaqItems items={faqItems} />),
  FAQ_FOOTER: () => renderToStaticMarkup(<SifaSelbststaendigFaqFooter />),
  HERO_COPY: () => renderToStaticMarkup(<HomeHeroCopy copy={silo.staticHero} />),
  MULTI_TENANT_SIFA: () => renderToStaticMarkup(<SifaSelbststaendigFeatureSection />),
  CEO_GEMINI_POST_HERO_CTA: () =>
    renderToStaticMarkup(<CeoGeminiClickPageMidCta copy={GEMINI_CRO_SIFA_SELBSTSTAENDIG_MID_CTA} />),
});

html = html.replace(
  'Häufige Fragen zu Gefahrstoffverzeichnis und Gefahrstoff-Software',
  silo.faqSectionHeadline,
);

const contextLinksMarkup = renderToStaticMarkup(<SifaSelbststaendigContextLinks />);
html = html.replace(' <!-- FAQ -->', `${contextLinksMarkup}\n\n <!-- FAQ -->`);

html = html
  .replace(/href="style\.css/g, 'href="/style.css')
  .replace(/href="tw\.css/g, 'href="/tw.css')
  .replace('src="logo.png"', 'src="/logo.png"')
  .replace('src="./linkedIn.png"', 'src="/linkedIn.png"');

html = html.replace(
  / <!-- LEAD MAGNET -->[\s\S]*?<\/section>\s*\n/,
  '\n',
);

html = html.replace(
  /<section class="section cta-banner[\s\S]*?Direkt zur Beratung:[\s\S]*?<\/section>\s*/,
  `<section class="section cta-banner border-t border-white/[0.07]" aria-label="Abschließender Handlungsaufruf">
 <div class="container cta-banner-inner">
 <h2>${bottomCta.headline}</h2>
 <p>${bottomCta.body}</p>
 <a class="btn btn-primary btn-large" href="${bottomCta.primaryHref}" title="${bottomCta.primaryLabel}">${bottomCta.primaryLabel}</a>
 <p class="mt-4 text-sm opacity-[0.78]">${bottomCta.priceLine} · <a href="${bottomCta.priceHref}" class="text-inherit underline">Preise ansehen</a></p>
 </div>
 </section>
`,
);

html = html
  .replace(
    '<a class="btn btn-primary nav-cta" href="https://app.gefahrstoff-qr.de/register" data-nav-primary-cta="true">Kostenlos testen</a>',
    '<a class="btn btn-primary nav-cta" href="#live-demo" data-nav-primary-cta="true">SDB-Livetest starten</a>',
  )
  .replace(
    '<a class="btn btn-primary" href="https://app.gefahrstoff-qr.de/register">Kostenlos testen</a>',
    '<a class="btn btn-primary" href="#live-demo">SDB-Livetest starten</a>',
  )
  .replace(
    '<a class="btn-cta-orange btn-cta-orange--block" href="https://app.gefahrstoff-qr.de/register">Kostenlos testen</a>',
    '<a class="btn-cta-orange btn-cta-orange--block" href="#live-demo">SDB-Livetest starten</a>',
  )
  .replace(
    'Jetzt kostenlos testen',
    'SiFa-Zugang im Browser prüfen',
  )
  .replace(
    'Erstes Sicherheitsdatenblatt kostenlos hochladen',
    'Erstes Sicherheitsdatenblatt in der Dropzone testen',
  )
  .replace(
    'header-sticky-cta-bar__action" href="https://app.gefahrstoff-qr.de/register">Kostenlos testen',
    'header-sticky-cta-bar__action" href="#live-demo">SDB-Livetest starten',
  )
  .replace('href="/pricing?tab=sifa"', 'href="/pricing/?tab=sifa"')
  .replaceAll('prüffähigen Gefahrstoffverzeichnis', 'digitalen Gefahrstoffverzeichnis')
  .replaceAll('mit Revisionsverlauf als PDF bereit', 'als PDF bereit')
  .replaceAll('Revisionsverlauf', 'Änderungsnachweis')
  .replace('Kostenlos mit eigenem SDB testen', 'Eigenes SDB im Livetest prüfen')
  .replace('Kostenlos starten', 'Registrieren');

html = html.replace(
  /<details class="group\/more mt-6" id="weitere-fachfragen">[\s\S]*?<\/details>\s*/,
  '',
);

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, html, 'utf8');
console.log(`✓ ${SIFA_SELBSTSTAENDIG_DIR}/index.html`);