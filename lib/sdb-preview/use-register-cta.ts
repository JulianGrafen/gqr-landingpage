'use client';

import { useCallback } from 'react';
import { trackFunnelEvent } from '@/lib/analytics/funnel';
import { handOffPreviewTokenToRegistration } from '@/lib/sdb-preview/preview-handoff';
import { useSdbUnlockHref, type SdbUnlockHrefOptions } from '@/lib/sdb-preview/use-sdb-unlock-href';

export type RegisterCtaProps = {
  href: string;
  onClick: () => void;
};

/**
 * Gemeinsame Logik aller Register-/Freischalt-CTAs im Live-Ergebnis:
 * Register-URL inkl. `previewToken` und `?draft=`, Token-Handoff und `overlay_cta_click`.
 */
export function useRegisterCta(hrefOptions: SdbUnlockHrefOptions): RegisterCtaProps {
  const href = useSdbUnlockHref(hrefOptions);
  const { previewToken } = hrefOptions;

  const onClick = useCallback(() => {
    trackFunnelEvent('overlay_cta_click');
    if (previewToken) handOffPreviewTokenToRegistration(previewToken);
  }, [previewToken]);

  return { href, onClick };
}
