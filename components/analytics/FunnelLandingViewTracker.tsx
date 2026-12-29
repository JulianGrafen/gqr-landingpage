'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { trackLandingViewOnce } from '@/lib/analytics/funnel';
import { bindRegisterLinks } from '@/lib/analytics/register-link-source';

/** Zählt jede Next-Route einmal pro Pfad und bindet die Registrierungslinks. Rendert nichts. */
export function FunnelLandingViewTracker() {
  const pathname = usePathname();

  useEffect(() => bindRegisterLinks(), []);

  useEffect(() => {
    trackLandingViewOnce();
  }, [pathname]);

  return null;
}
