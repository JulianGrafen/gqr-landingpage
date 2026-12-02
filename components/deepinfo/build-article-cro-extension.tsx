import { ArticleCtaBanner } from '@/components/blog-cro/ArticleCtaBanner';
import { ArticleCtaClickTracking } from '@/components/blog-cro/ArticleCtaClickTracking';
import { ExcelVsQrComparison } from '@/components/blog-cro/ExcelVsQrComparison';
import { ProductScreenshotGallery } from '@/components/blog-cro/ProductScreenshotGallery';
import { SdbOutputPreviewCard } from '@/components/blog-cro/SdbOutputPreviewCard';
import type { ArticleCroBlocks } from '@/config/blog-cro/types';
import type { DeepinfoPageExtension } from './deepinfo-page-extensions';

/**
 * Bildet die Artikel-CRO-Bausteine (dieselben wie in statischen Blog-Artikeln) auf die Slots
 * der Deepinfo-Vorlage ab. Reihenfolge im Artikel:
 * Callout → MDX-Text → Output-Vorschau → Vergleich → Screenshots → Abschluss-CTA → FAQ.
 */
export function buildArticleCroExtension(blocks: ArticleCroBlocks): Partial<DeepinfoPageExtension> {
  return {
    topCallout: blocks.topCallout ? <ArticleCtaBanner copy={blocks.topCallout} variant="callout" /> : undefined,
    sectionsBeforeComparison: blocks.outputPreview ? <SdbOutputPreviewCard copy={blocks.outputPreview} /> : undefined,
    comparison: blocks.comparison ? <ExcelVsQrComparison copy={blocks.comparison} /> : undefined,
    sectionsAfterComparison: (
      <>
        {blocks.screenshots ? <ProductScreenshotGallery items={blocks.screenshots} /> : null}
        <ArticleCtaClickTracking />
      </>
    ),
    closingCta: blocks.closingCta ? <ArticleCtaBanner copy={blocks.closingCta} variant="closing" /> : undefined,
  };
}
