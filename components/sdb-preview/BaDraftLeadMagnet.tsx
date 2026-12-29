'use client';

import { useState } from 'react';
import { APP_URL } from '@/config/app-endpoints';
import { BA_DRAFT_COMPLIANCE_LINE, BA_DRAFT_LEAD_COPY } from '@/config/sdb-preview/ba-draft-lead-copy';
import { trackFunnelEvent } from '@/lib/analytics/funnel';
import { downloadBytes } from '@/lib/download-bytes';
import type { SdbPreviewTeaser } from '@/lib/sdb-preview/api-contract';
import { createBaDraftPdf, type BaDraftPdfFile } from '@/lib/sdb-preview/create-ba-draft-pdf';
import { useRegisterCta } from '@/lib/sdb-preview/use-register-cta';

type DownloadState = 'idle' | 'submitting' | 'success' | 'error';

type Props = {
  teaser: SdbPreviewTeaser;
  /** `null` bei Demo-Vorschauen ohne Server-Prefill. */
  previewToken: string | null;
  draftToken: string | null;
  className?: string;
};

const copy = BA_DRAFT_LEAD_COPY;
const REGISTER_FALLBACK_URL = `${APP_URL}/register`;

/**
 * Download am SDB-Live-Ergebnis: Der BA-Entwurf (PDF) wird im Browser erzeugt und heruntergeladen.
 * Der Testzugang-CTA bleibt vor und nach dem Download sichtbar.
 */
export function BaDraftLeadMagnet({ teaser, previewToken, draftToken, className = '' }: Props) {
  const [state, setState] = useState<DownloadState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pdfFile, setPdfFile] = useState<BaDraftPdfFile | null>(null);

  const accountCta = useRegisterCta({
    previewToken,
    draftToken,
    fallbackHref: REGISTER_FALLBACK_URL,
    utmMedium: 'ba-entwurf-lead',
    utmContent: 'ba-entwurf-download',
  });
  const pdfAccountCta = useRegisterCta({
    previewToken,
    draftToken,
    fallbackHref: REGISTER_FALLBACK_URL,
    utmMedium: 'ba-entwurf-pdf',
    utmContent: 'ba-entwurf-pdf-link',
  });

  async function handleDownload() {
    setErrorMessage(null);
    setState('submitting');
    trackFunnelEvent('ba_draft_lead_submitted');

    try {
      const file = await createBaDraftPdf(teaser, pdfAccountCta.href);
      setPdfFile(file);
      downloadBytes(file.bytes, file.fileName, 'application/pdf');
      setState('success');
    } catch (error) {
      console.warn('[GQR] BA-Entwurf-PDF konnte nicht erstellt werden:', error);
      setState('error');
      setErrorMessage(copy.pdfError);
    }
  }

  const accountBlock = (
    <div className="mt-4 border-0 border-t border-solid border-white/10 pt-4">
      <p className="m-0 text-xs leading-relaxed text-[#c8d4e6]">{copy.accountHint}</p>
      <a
        href={accountCta.href}
        onClick={accountCta.onClick}
        className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-solid border-[#2dd4bf]/50 bg-[#2dd4bf]/10 px-4 text-center text-sm font-bold text-[#5eead4] no-underline transition-colors hover:border-[#2dd4bf] hover:bg-[#2dd4bf]/20 hover:text-[#99f6e4]"
      >
        {copy.accountCta}
      </a>
    </div>
  );

  return (
    <div
      className={`mt-4 rounded-2xl border border-solid border-[#ff6b35]/45 bg-gradient-to-br from-[#2dd4bf]/10 via-[#0f1e35]/80 to-[#0a1628]/90 p-4 text-left shadow-lg shadow-black/25 sm:p-5 ${className}`}
      data-ba-draft-lead-magnet
    >
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wider text-teal-300">{copy.eyebrow}</p>

      {state === 'success' && pdfFile ? (
        <div role="status" className="mt-2">
          <p className="m-0 text-base font-bold text-[#f0f6ff]">✓ {copy.successTitle}</p>
          <button
            type="button"
            className="mt-2 cursor-pointer border-0 bg-transparent p-0 text-xs font-semibold text-[#5eead4] underline hover:text-[#99f6e4]"
            onClick={() => downloadBytes(pdfFile.bytes, pdfFile.fileName, 'application/pdf')}
          >
            {copy.successRetry}
          </button>
        </div>
      ) : (
        <>
          <p className="m-0 mt-1 text-base font-bold leading-snug text-[#f0f6ff]">{copy.title}</p>
          <button
            type="button"
            onClick={() => void handleDownload()}
            disabled={state === 'submitting'}
            className="btn-cta-orange sdb-unlock-cta !mt-3 w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
          >
            {state === 'submitting' ? copy.submitting : copy.submit}
          </button>
          {state === 'error' && errorMessage ? (
            <p className="m-0 mt-2 text-sm text-red-400" role="alert">
              {errorMessage}
            </p>
          ) : null}
        </>
      )}

      {accountBlock}
      <p className="m-0 mt-3 text-[11px] leading-snug text-[#8fa4c0]">{BA_DRAFT_COMPLIANCE_LINE}</p>
    </div>
  );
}
