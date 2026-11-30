'use client';

import { useEffect } from 'react';
import { registerArticleCtaClickTracking } from '@/lib/analytics/article-cta-click-tracking';

/** Aktiviert das `article_cta_click`-Tracking auf Next-Seiten (rendert nichts). */
export function ArticleCtaClickTracking() {
  useEffect(() => registerArticleCtaClickTracking(), []);
  return null;
}
