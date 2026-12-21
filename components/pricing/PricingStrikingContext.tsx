import Link from 'next/link';
import { resolveMarketingHomeHref } from '@/config/site-seo';

const LINK_CLASS = 'font-semibold text-teal-300 underline underline-offset-2 hover:text-teal-200';

/** Kontext-Links für Striking-Distance auf /pricing/ (Fließtext, keine SERP-Preise). */
export function PricingStrikingContext() {
  return (
    <div className="gqr-container border-b border-white/[0.07] py-8">
      <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-[#8fa4c0]">
        Wer ein{' '}
        <Link href="/wissen/gefahrstoffkataster-erstellen/" className={LINK_CLASS}>
          Gefahrstoffkataster aufbauen
        </Link>{' '}
        oder Etiketten planen möchte, startet mit dem{' '}
        <a href={resolveMarketingHomeHref()} className={LINK_CLASS}>
          Livetest auf der Startseite
        </a>
        . Für Werkstätten bündelt die{' '}
        <Link href="/loesungen/kfz-werkstatt/" className={LINK_CLASS}>
          Kfz-Werkstatt-Lösung
        </Link>{' '}
        Verzeichnis, Betriebsanweisungen und QR-Codes.
      </p>
    </div>
  );
}