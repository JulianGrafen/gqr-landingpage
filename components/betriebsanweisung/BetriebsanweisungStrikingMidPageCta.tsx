import { StrikingDistanceMidPageCta } from '@/components/marketing/StrikingDistanceMidPageCta';
import { BA_DROPZONE_HREF, BA_UPLOAD_CTA_LABEL } from '@/config/betriebsanweisung/conversion-copy';
import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import type { BetriebsanweisungStrikingOverride } from '@/lib/betriebsanweisung/betriebsanweisung-striking-overrides';

type Props = {
  override: BetriebsanweisungStrikingOverride;
  registerUrl: string;
};

/** Überschrift und Text je Stoff, Ziele einheitlich: Dropzone dieser Seite oder Testzugang, nie die Startseite. */
export function BetriebsanweisungStrikingMidPageCta({ override, registerUrl }: Props) {
  const { headline, body } = override.midPageCta;
  return (
    <StrikingDistanceMidPageCta
      copy={{
        headline,
        body,
        primaryLabel: BA_UPLOAD_CTA_LABEL,
        primaryHref: BA_DROPZONE_HREF,
        secondaryLabel: REGISTER_CTA_LABEL,
        secondaryHref: registerUrl,
      }}
      variant="betriebsanweisung"
    />
  );
}
