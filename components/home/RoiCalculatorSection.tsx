import { HOME_SECTION_STYLES as styles } from '@/components/home/home-section-styles';
import { HOME_PRIMARY_CTA } from '@/config/home-sections/cta';
import { buildRoiViewModel } from '@/lib/roi-calculator/buildRoiViewModel';
import {
  ROI_CLIENT_SLIDER,
  ROI_HOURLY_RATE_SLIDER,
  ROI_SUBSTANCE_SLIDER,
  defaultHourlyRateEur,
} from '@/lib/roi-calculator/computeTimeSavings';
import { ROI_COPY, formatCtaHours } from '@/lib/roi-calculator/roi-copy';

export const ROI_SECTION_ID = 'roi-rechner';
const HEADLINE_ID = 'roiCalculatorHeadline';

interface RangeSliderProps {
  id: string;
  label: string;
  /** Daten-Attribut-Präfix für `/scripts/roi-calculator.js` (z. B. `substance`). */
  dataKey: string;
  min: number;
  max: number;
  step: number;
  value: number;
  /** Anzeige des aktuellen Werts (z. B. „65 €“). */
  valueText: string;
}

function RangeSlider({ id, label, dataKey, min, max, step, value, valueText }: RangeSliderProps) {
  return (
    <>
      <div className="roi-slider-header">
        <label htmlFor={id} className="roi-slider-label" {...{ [`data-roi-${dataKey}-label`]: '' }}>
          {label}
        </label>
        <span className="roi-slider-value" aria-live="polite" {...{ [`data-roi-${dataKey}-value`]: '' }}>
          {valueText}
        </span>
      </div>
      <input
        type="range"
        id={id}
        className="roi-slider"
        min={min}
        max={max}
        step={step}
        defaultValue={value}
        {...{ [`data-roi-${dataKey}-slider`]: '' }}
      />
      <div className="roi-slider-ticks" aria-hidden="true">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </>
  );
}

/**
 * ROI-Rechner als Wert-Anker direkt über der Preistabelle (AEO:ROI_CALCULATOR).
 * Startwerte werden beim Sync berechnet; `/scripts/roi-calculator.js` aktualisiert sie live.
 */
export function RoiCalculatorSection() {
  const hourlyRateEur = defaultHourlyRateEur('kmu');
  const view = buildRoiViewModel({
    mode: 'kmu',
    substancesPerScope: ROI_SUBSTANCE_SLIDER.kmuDefault,
    clientCount: ROI_CLIENT_SLIDER.default,
    hourlyRateEur,
  });

  return (
    <section id={ROI_SECTION_ID} className={styles.section} aria-labelledby={HEADLINE_ID}>
      <div className={styles.container}>
        <div className="mx-auto max-w-[560px]">
          <div className="roi-card" data-roi-calculator="">
            <h2 id={HEADLINE_ID} className="roi-card__title">
              {ROI_COPY.title}
            </h2>
            <p className="roi-card__subtitle">{ROI_COPY.subtitle}</p>

            <div className="roi-mode" role="tablist" aria-label={ROI_COPY.modeGroupLabel}>
              <span className="roi-mode__thumb" data-roi-mode-thumb="" aria-hidden="true" />
              <button type="button" className="roi-mode__btn is-active" data-roi-mode="kmu" role="tab" aria-selected={true}>
                {ROI_COPY.kmuModeLabel}
              </button>
              <button type="button" className="roi-mode__btn" data-roi-mode="sifa" role="tab" aria-selected={false}>
                {ROI_COPY.sifaModeLabel}
              </button>
            </div>

            <div className="roi-slider-wrap">
              <RangeSlider
                id="roiSubstanceSlider"
                label={ROI_COPY.kmuSubstanceLabel}
                dataKey="substance"
                min={ROI_SUBSTANCE_SLIDER.min}
                max={ROI_SUBSTANCE_SLIDER.max}
                step={ROI_SUBSTANCE_SLIDER.step}
                value={ROI_SUBSTANCE_SLIDER.kmuDefault}
                valueText={String(ROI_SUBSTANCE_SLIDER.kmuDefault)}
              />
            </div>

            <div className="roi-slider-wrap" data-roi-clients-wrap="" hidden>
              <RangeSlider
                id="roiClientSlider"
                label={ROI_COPY.clientLabel}
                dataKey="client"
                min={ROI_CLIENT_SLIDER.min}
                max={ROI_CLIENT_SLIDER.max}
                step={ROI_CLIENT_SLIDER.step}
                value={ROI_CLIENT_SLIDER.default}
                valueText={String(ROI_CLIENT_SLIDER.default)}
              />
            </div>

            <div className="roi-slider-wrap">
              <RangeSlider
                id="roiHourlyRateSlider"
                label={ROI_COPY.hourlyRateLabel}
                dataKey="rate"
                min={ROI_HOURLY_RATE_SLIDER.min}
                max={ROI_HOURLY_RATE_SLIDER.max}
                step={ROI_HOURLY_RATE_SLIDER.step}
                value={hourlyRateEur}
                valueText={String(hourlyRateEur)}
              />
            </div>
            <p className="roi-slider-total" data-roi-total="">
              {view.totalSubstancesText}
            </p>

            <div className="roi-metrics">
              <div className="roi-metric roi-metric--bad">
                <div className="roi-metric__label">{ROI_COPY.excelLabel}</div>
                <p className="roi-metric__value">
                  <span className="roi-metric__number" data-roi-traditional-value="">
                    {view.traditional.value}
                  </span>
                  <span className="roi-metric__unit" data-roi-traditional-unit="">
                    {view.traditional.unit}
                  </span>
                </p>
              </div>
              <div className="roi-metric roi-metric--good">
                <div className="roi-metric__label">{ROI_COPY.digitalLabel}</div>
                <p className="roi-metric__value">
                  <span className="roi-metric__number" data-roi-digital-value="">
                    {view.digital.value}
                  </span>
                  <span className="roi-metric__unit" data-roi-digital-unit="">
                    {view.digital.unit}
                  </span>
                </p>
              </div>
            </div>

            <div className="roi-savings">
              <div className="roi-savings__label">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {ROI_COPY.savedTimeLabel}
              </div>
              <p className="roi-savings__value">
                <span className="roi-savings__number" data-roi-saved-value="">
                  {view.saved.value}
                </span>
                <span className="roi-savings__unit" data-roi-saved-unit="">
                  {view.saved.unit}
                </span>
              </p>
            </div>

            <div className="roi-honor">
              <p className="roi-honor__label" data-roi-cost-label="">
                {view.costLabel}
              </p>
              <p className="roi-honor__value">
                <span data-roi-cost-value="">{view.costEurFormatted}</span>
                <span className="roi-honor__hint" data-roi-cost-hint="">
                  {` ${view.costHint}`}
                </span>
              </p>
              <p className="roi-honor__roi" data-roi-roi-line="" hidden={!view.roiLine}>
                {view.roiLine ?? ''}
              </p>
            </div>

            <a className="roi-card__cta mt-5" href={HOME_PRIMARY_CTA.href}>
              {ROI_COPY.ctaPrefix}
              <span className="roi-card__cta-hours" data-roi-cta-hours="">
                {formatCtaHours(view.savedHoursLabel)}
              </span>
              {ROI_COPY.ctaSuffix}
            </a>
            <p className="roi-card__microcopy">{ROI_COPY.microcopy}</p>
            <p className="mt-3 text-center text-xs text-[#8fa4c0]">{ROI_COPY.assumption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
