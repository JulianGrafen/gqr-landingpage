'use client';

import { APP_URL } from '@/config/app-endpoints';
import { SDB_MOBILE_FLOW_COPY } from '@/config/sdb-preview/mobile-flow-copy';
import { useRegisterCta } from '@/lib/sdb-preview/use-register-cta';

type Props = {
  draftToken: string | null;
  previewToken: string | null;
  className?: string;
};

const copy = SDB_MOBILE_FLOW_COPY.register;

/** Weg zur Registrierung unter der Dropzone, nur auf schmalen Viewports (< md) sichtbar. */
export function MobileRegisterCta({ draftToken, previewToken, className = '' }: Props) {
  const cta = useRegisterCta({
    previewToken,
    draftToken,
    fallbackHref: `${APP_URL}/register`,
    utmContent: 'mobile-dropzone',
  });

  return (
    <div className={`mt-4 rounded-2xl border border-white/10 bg-[#0f1e35]/70 p-4 text-left md:hidden ${className}`}>
      <p className="m-0 text-sm font-semibold text-[#f0f6ff]">{copy.title}</p>
      <a
        href={cta.href}
        onClick={cta.onClick}
        className="gqr-cta-secondary gqr-cta-secondary--md mt-3 w-full justify-center text-center"
      >
        {copy.cta}
      </a>
    </div>
  );
}
