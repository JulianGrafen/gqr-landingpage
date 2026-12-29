import Link from 'next/link';
import { BA_CONTAINER, BA_SECTION_MUTED } from '@/components/betriebsanweisung/ba-page-layout';
import { BA_TRIAL_SCOPE_LINE, BA_TRIAL_STEPS as copy } from '@/config/betriebsanweisung/conversion-copy';
import { REGISTER_CTA_LABEL } from '@/config/register-cta';

type Props = {
  substanceName: string;
  registerUrl: string;
};

/** Zeigt den Weg vom SDB zur freigegebenen Betriebsanweisung und führt in den Testzugang. */
export function BetriebsanweisungTrialSteps({ substanceName, registerUrl }: Props) {
  return (
    <section className={BA_SECTION_MUTED} aria-labelledby="ba-trial-steps-heading">
      <div className={BA_CONTAINER}>
        <h2 id="ba-trial-steps-heading" className="m-0 text-2xl font-bold text-[#f0f6ff] sm:text-3xl">
          {copy.headline(substanceName)}
        </h2>
        <ol className="m-0 mt-6 grid list-none grid-cols-1 gap-3 p-0 sm:gap-4 md:grid-cols-3" role="list">
          {copy.steps.map(({ title, text }) => (
            <li key={title} className="ba-quickfacts-card m-0">
              <h3 className="m-0 text-base font-bold text-[#f0f6ff]">{title}</h3>
              <p className="m-0 mt-2 text-sm leading-relaxed text-[#c8d4e6]">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col sm:flex-row">
          <Link href={registerUrl} className="gqr-cta-primary gqr-cta-primary--md inline-flex justify-center">
            {REGISTER_CTA_LABEL}
          </Link>
        </div>
        <p className="m-0 mt-3 text-xs text-[#8fa4c0]">{BA_TRIAL_SCOPE_LINE}</p>
      </div>
    </section>
  );
}
