'use client';

import { useState } from 'react';
import { APP_URL } from '@/config/app-endpoints';
import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import { VORLAGE_DOWNLOAD_COPY, VORLAGE_DOWNLOAD_FILE, VORLAGE_DOWNLOAD_NAME } from '@/config/vorlage-landing';
import { trackFunnelEvent } from '@/lib/analytics/funnel';

type VorlageDownloadProps = {
  className?: string;
};

const copy = VORLAGE_DOWNLOAD_COPY;

/** Direkter Download der Excel-Vorlage; danach erscheint der Weg in den Testzugang. */
export function VorlageDownload({ className = '' }: VorlageDownloadProps) {
  const [downloaded, setDownloaded] = useState(false);

  function handleDownload() {
    // Der Tageszähler trennt nach Seitentyp: Auf dieser Seite („vorlage“) steht das Ereignis für die Excel-Vorlage.
    trackFunnelEvent('ba_draft_lead_submitted');
    setDownloaded(true);
  }

  return (
    <div
      className={`rounded-2xl border border-[#2dd4bf]/28 bg-gradient-to-br from-[#2dd4bf]/10 via-[#0f1e35]/80 to-[#0a1628]/90 p-6 shadow-lg shadow-black/25 sm:p-8 ${className}`}
      data-vorlage-download
    >
      <a
        href={VORLAGE_DOWNLOAD_FILE}
        download={VORLAGE_DOWNLOAD_NAME}
        onClick={handleDownload}
        className="gqr-cta-primary gqr-cta-primary--lg flex w-full items-center justify-center text-center no-underline"
      >
        {downloaded ? copy.retry : copy.submit}
      </a>
      <p className="m-0 mt-3 text-xs leading-relaxed text-[#8fa4c0]">{copy.fileHint}</p>

      <div role="status">
        {downloaded ? (
          <div className="mt-5 border-0 border-t border-solid border-white/10 pt-5">
            <p className="m-0 text-base font-bold text-[#f0f6ff]">✓ {copy.successTitle}</p>
            <p className="m-0 mt-2 text-sm leading-relaxed text-[#c8d4e6]">{copy.accountHint}</p>
            <a
              href={`${APP_URL}/register`}
              className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-xl border border-solid border-[#2dd4bf]/50 bg-[#2dd4bf]/10 px-4 text-center text-sm font-bold text-[#5eead4] no-underline transition-colors hover:border-[#2dd4bf] hover:bg-[#2dd4bf]/20 hover:text-[#99f6e4]"
            >
              {REGISTER_CTA_LABEL}
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
