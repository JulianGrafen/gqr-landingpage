import { CheckList } from '@/components/home/CheckList';
import { GqrProductScreenshot } from '@/components/home/GqrProductScreenshot';
import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { YouTubeFacade } from '@/components/home/YouTubeFacade';
import { BaPreviewTiltFrame } from '@/components/ui/BaPreviewTiltFrame';
import { CORE_FEATURES, type CoreFeatureCard } from '@/config/home-sections/core-features';
import { OUTPUT_PREVIEW } from '@/config/home-sections/output-preview';
import { PRODUCT_DEMO_TABS, type ProductDemoTab } from '@/config/home-sections/product-demo-tabs';

const tabButtonId = (tab: ProductDemoTab) => `demo-tab-${tab.id}`;
const tabPanelId = (tab: ProductDemoTab) => `demo-panel-${tab.id}`;

/** Unterüberschrift innerhalb des Showcase (gleiche Typo-Skala wie die Startseiten-H2, eine Stufe kleiner). */
const SUBHEADLINE_CLASS = 'text-xl font-black text-[#f0f6ff] sm:text-2xl lg:text-3xl';

function DemoTabPanel({ tab, isActive }: { tab: ProductDemoTab; isActive: boolean }) {
  return (
    <div
      id={tabPanelId(tab)}
      className="demo-tabs__panel"
      role="tabpanel"
      aria-labelledby={tabButtonId(tab)}
      data-demo-tab-panel={tab.id}
      hidden={!isActive}
    >
      <div className="demo-tabs__media">
        <YouTubeFacade youtubeId={tab.video.youtubeId} title={tab.video.title} playLabelPrefix={PRODUCT_DEMO_TABS.playLabelPrefix} />
      </div>
      <div className="demo-tabs__copy">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-teal-400">{tab.kicker}</p>
        <h4 className="text-xl font-bold text-[#f0f6ff] sm:text-2xl">{tab.title}</h4>
        <p className="mt-3 text-base leading-relaxed text-[#8fa4c0]">{tab.lead}</p>
        <CheckList
          items={tab.points}
          className="mt-4 list-none space-y-2.5 p-0"
          itemClassName="flex gap-2.5 text-sm leading-relaxed text-[#c5d0e2] sm:text-base"
        />
      </div>
    </div>
  );
}

/** Video-Demo in drei Tabs; `/scripts/home-demo-tabs.js` schaltet Tabs und Inline-Player. */
function DemoVideoTabs() {
  const { tabs } = PRODUCT_DEMO_TABS;

  return (
    <div id={PRODUCT_DEMO_TABS.anchorId} className="mt-10 scroll-mt-28 sm:mt-16 lg:mt-24" data-demo-tabs="">
      <header className={styles.headerTight}>
        <h3 id={PRODUCT_DEMO_TABS.headlineId} className={SUBHEADLINE_CLASS}>
          {PRODUCT_DEMO_TABS.headline}
        </h3>
        <p className={styles.lead}>{PRODUCT_DEMO_TABS.lead}</p>
      </header>

      <div className="mb-8 flex justify-center">
        <div className="pricing-persona-toggle demo-tabs__list" role="tablist" aria-label={PRODUCT_DEMO_TABS.tabListLabel}>
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              id={tabButtonId(tab)}
              type="button"
              role="tab"
              className={`pricing-persona-toggle__btn${index === 0 ? ' is-active' : ''}`}
              aria-selected={index === 0}
              aria-controls={tabPanelId(tab)}
              tabIndex={index === 0 ? 0 : -1}
              data-demo-tab={tab.id}
            >
              {tab.tabLabel}
            </button>
          ))}
        </div>
      </div>

      {tabs.map((tab, index) => (
        <DemoTabPanel key={tab.id} tab={tab} isActive={index === 0} />
      ))}
    </div>
  );
}

/** A4-Muster der Betriebsanweisung als scharfes Bild (statt PDF-iframe) mit Download des Beispiel-PDFs. */
function BetriebsanweisungPreview() {
  const spotlight = OUTPUT_PREVIEW.baSpotlight;
  const { a4Image, downloadCta } = spotlight;

  return (
    <article
      id={spotlight.sectionAnchorId}
      className="output-preview-ba-spotlight mt-10 scroll-mt-28 lg:mt-24"
      aria-labelledby={spotlight.headlineId}
    >
      <div className="output-preview-ba-spotlight__inner">
        <div className="output-preview-ba-spotlight__copy">
          <p className={`${styles.eyebrow} sm:text-base`}>{spotlight.kicker}</p>
          <h3 id={spotlight.headlineId} className={SUBHEADLINE_CLASS}>
            {spotlight.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-[#8fa4c0] sm:text-lg">{spotlight.lead}</p>
          <CheckList
            items={spotlight.points}
            className={`mt-5 list-none space-y-3 p-0 ${styles.redundantOnMobile}`}
            itemClassName="flex gap-2.5 text-base leading-relaxed text-[#8fa4c0] sm:text-lg"
          />
          <a
            className="btn-glass-outline btn-glass-outline--block mt-8 max-w-md text-base sm:text-lg"
            href={downloadCta.href}
            download={downloadCta.download}
          >
            {downloadCta.label}
          </a>
        </div>
        <div className="output-preview-ba-spotlight__media">
          <BaPreviewTiltFrame className="output-preview-ba-tilt">
            <figure className="output-preview-a4">
              <img
                src={a4Image.src}
                alt={a4Image.alt}
                width={a4Image.width}
                height={a4Image.height}
                loading="lazy"
                decoding="async"
                className="output-preview-a4__img"
              />
            </figure>
          </BaPreviewTiltFrame>
        </div>
      </div>
    </article>
  );
}

function FeatureCard({ card }: { card: CoreFeatureCard }) {
  return (
    <li className={`${styles.card} flex h-full flex-col`}>
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-teal-400">{card.eyebrow}</p>
      <h4 className={styles.cardTitle}>{card.title}</h4>
      <p className={styles.cardText}>{card.description}</p>
      <CheckList items={card.points} />
    </li>
  );
}

/**
 * Block 3 der Startseite (AEO:PRODUCT_SHOWCASE, #funktionen): echte Oberfläche im oberen Drittel,
 * danach Video-Tabs, A4-Muster der Betriebsanweisung und die Kernfunktionen im 3-Spalten-Raster.
 */
export function ProductShowcaseSection() {
  const { importHint, appShowcase } = CORE_FEATURES;

  return (
    <section id={CORE_FEATURES.sectionId} className={styles.sectionRaised} aria-labelledby={CORE_FEATURES.headlineId}>
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{CORE_FEATURES.eyebrow}</p>
          <h2 id={CORE_FEATURES.headlineId} className={styles.headline}>
            {CORE_FEATURES.headline}
          </h2>
          <p className={styles.lead}>{CORE_FEATURES.lead}</p>
        </header>

        <GqrProductScreenshot {...appShowcase} />

        <DemoVideoTabs />

        <BetriebsanweisungPreview />

        <h3 className={`${SUBHEADLINE_CLASS} ${styles.redundantOnMobile} mb-8 mt-16 text-center lg:mt-24`}>{CORE_FEATURES.cardsHeadline}</h3>
        <ul className={`m-0 grid list-none gap-6 p-0 md:grid-cols-3 ${styles.redundantOnMobile}`}>
          {CORE_FEATURES.cards.map((card) => (
            <FeatureCard key={card.eyebrow} card={card} />
          ))}
        </ul>

        <aside
          className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-2 rounded-2xl border border-white/[0.08] bg-[#0f1e35]/40 px-6 py-5 text-center sm:flex-row sm:text-left"
          aria-label={importHint.title}
        >
          <p className="m-0 flex-1 text-sm leading-relaxed text-[#8fa4c0]">
            <strong className="text-[#f0f6ff]">{importHint.title}:</strong> {importHint.text}
          </p>
          <a className={`${styles.secondaryLink} shrink-0 text-sm font-semibold`} href={importHint.link.href}>
            {importHint.link.label}
          </a>
        </aside>
      </div>
    </section>
  );
}
