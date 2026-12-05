'use client';

import Link from 'next/link';
import {
  TRGS510_UPGRADE_HINT,
  TRGS510_UPGRADE_HINT_REGISTER_REF,
  buildTrgs510UpgradeHintBody,
} from '@/config/trgs510/conversion-copy';
import { trackFunnelEvent } from '@/lib/analytics/funnel';
import type { Trgs510Status } from '@/lib/trgs510/types';

type Trgs510UpgradeHintProps = {
  checkStatus: Trgs510Status;
};

export function Trgs510UpgradeHint({ checkStatus }: Trgs510UpgradeHintProps) {
  const { headline, cta } = TRGS510_UPGRADE_HINT;
  const body = buildTrgs510UpgradeHintBody();

  return (
    <aside
      className="mt-6 rounded-2xl border border-[#ff6b35]/30 bg-gradient-to-br from-[#ff6b35]/10 to-[#0a1628]/80 p-5"
      aria-labelledby="trgs510-upgrade-hint-title"
    >
      <h3 id="trgs510-upgrade-hint-title" className="text-lg font-black text-[#f0f6ff]">
        {headline}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#8fa4c0]">{body}</p>
      <div className="mt-5">
        <Link
          href={cta.href}
          className="gqr-cta-primary gqr-cta-primary--md no-underline"
          onClick={() =>
            trackFunnelEvent('trgs510_upgrade_hint_click', {
              check_status: checkStatus,
              ref: TRGS510_UPGRADE_HINT_REGISTER_REF,
            })
          }
        >
          {cta.label}
        </Link>
      </div>
    </aside>
  );
}