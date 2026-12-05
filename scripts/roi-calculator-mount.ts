/**
 * Interaktion des ROI-Rechners auf statischen Seiten (Markup: <RoiCalculatorSection>).
 * Build: npm run build:roi-calculator → /scripts/roi-calculator.js
 */
import { buildRoiViewModel } from '@/lib/roi-calculator/buildRoiViewModel';
import {
  ROI_CLIENT_SLIDER,
  ROI_SUBSTANCE_SLIDER,
  defaultHourlyRateEur,
  type RoiCalculatorMode,
} from '@/lib/roi-calculator/computeTimeSavings';
import { ROI_COPY, formatCtaHours } from '@/lib/roi-calculator/roi-copy';

/** Je Zielgruppe gemerkte Slider-Werte (Moduswechsel verwirft keine Eingaben). */
interface ModeState {
  substancesPerScope: number;
  hourlyRateEur: number;
}

function parseMode(raw: string | null): RoiCalculatorMode {
  return raw === 'sifa' ? 'sifa' : 'kmu';
}

function setText(el: Element | null, text: string): void {
  if (el) el.textContent = text;
}

function positionModeThumb(modeRoot: HTMLElement): void {
  const thumb = modeRoot.querySelector<HTMLElement>('[data-roi-mode-thumb]');
  const active = modeRoot.querySelector<HTMLElement>('.roi-mode__btn.is-active');
  if (!thumb || !active) return;
  const rootRect = modeRoot.getBoundingClientRect();
  const activeRect = active.getBoundingClientRect();
  thumb.style.width = `${activeRect.width}px`;
  thumb.style.transform = `translate3d(${activeRect.left - rootRect.left}px, 0, 0)`;
}

function readSliderValue(input: HTMLInputElement, fallback: number): number {
  const value = Number.parseInt(input.value, 10);
  return Number.isFinite(value) ? value : fallback;
}

function initCard(card: HTMLElement): void {
  const modeRoot = card.querySelector<HTMLElement>('.roi-mode');
  const modeButtons = card.querySelectorAll<HTMLElement>('[data-roi-mode]');
  const substanceSlider = card.querySelector<HTMLInputElement>('[data-roi-substance-slider]');
  const clientSlider = card.querySelector<HTMLInputElement>('[data-roi-client-slider]');
  const rateSlider = card.querySelector<HTMLInputElement>('[data-roi-rate-slider]');
  const clientsWrap = card.querySelector<HTMLElement>('[data-roi-clients-wrap]');
  if (!modeRoot || !substanceSlider || !clientSlider || !rateSlider || !clientsWrap) return;

  const out = {
    substanceLabel: card.querySelector('[data-roi-substance-label]'),
    substanceValue: card.querySelector('[data-roi-substance-value]'),
    clientValue: card.querySelector('[data-roi-client-value]'),
    rateValue: card.querySelector('[data-roi-rate-value]'),
    total: card.querySelector('[data-roi-total]'),
    traditionalValue: card.querySelector('[data-roi-traditional-value]'),
    traditionalUnit: card.querySelector('[data-roi-traditional-unit]'),
    digitalValue: card.querySelector('[data-roi-digital-value]'),
    digitalUnit: card.querySelector('[data-roi-digital-unit]'),
    savedValue: card.querySelector('[data-roi-saved-value]'),
    savedUnit: card.querySelector('[data-roi-saved-unit]'),
    costLabel: card.querySelector('[data-roi-cost-label]'),
    costValue: card.querySelector('[data-roi-cost-value]'),
    costHint: card.querySelector('[data-roi-cost-hint]'),
    roiLine: card.querySelector<HTMLElement>('[data-roi-roi-line]'),
    ctaHours: card.querySelectorAll('[data-roi-cta-hours]'),
  };

  let mode: RoiCalculatorMode = 'kmu';
  let clientCount: number = ROI_CLIENT_SLIDER.default;
  const stateByMode: Record<RoiCalculatorMode, ModeState> = {
    kmu: { substancesPerScope: ROI_SUBSTANCE_SLIDER.kmuDefault, hourlyRateEur: defaultHourlyRateEur('kmu') },
    sifa: { substancesPerScope: ROI_SUBSTANCE_SLIDER.sifaDefault, hourlyRateEur: defaultHourlyRateEur('sifa') },
  };

  const render = (): void => {
    const { substancesPerScope, hourlyRateEur } = stateByMode[mode];
    const view = buildRoiViewModel({ mode, substancesPerScope, clientCount, hourlyRateEur });

    setText(out.substanceValue, String(substancesPerScope));
    setText(out.clientValue, String(clientCount));
    setText(out.rateValue, String(hourlyRateEur));
    setText(out.total, view.totalSubstancesText);
    setText(out.traditionalValue, view.traditional.value);
    setText(out.traditionalUnit, view.traditional.unit);
    setText(out.digitalValue, view.digital.value);
    setText(out.digitalUnit, view.digital.unit);
    setText(out.savedValue, view.saved.value);
    setText(out.savedUnit, view.saved.unit);
    setText(out.costLabel, view.costLabel);
    setText(out.costValue, view.costEurFormatted);
    setText(out.costHint, ` ${view.costHint}`);
    out.ctaHours.forEach((el) => setText(el, formatCtaHours(view.savedHoursLabel)));
    if (out.roiLine) {
      out.roiLine.hidden = !view.roiLine;
      out.roiLine.textContent = view.roiLine ?? '';
    }
  };

  const setMode = (next: RoiCalculatorMode): void => {
    mode = next;
    modeButtons.forEach((btn) => {
      const isActive = parseMode(btn.getAttribute('data-roi-mode')) === next;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    setText(out.substanceLabel, next === 'sifa' ? ROI_COPY.sifaSubstanceLabel : ROI_COPY.kmuSubstanceLabel);
    clientsWrap.hidden = next !== 'sifa';
    substanceSlider.value = String(stateByMode[next].substancesPerScope);
    rateSlider.value = String(stateByMode[next].hourlyRateEur);
    positionModeThumb(modeRoot);
    render();
  };

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => setMode(parseMode(btn.getAttribute('data-roi-mode'))));
  });
  substanceSlider.addEventListener('input', () => {
    stateByMode[mode].substancesPerScope = readSliderValue(substanceSlider, stateByMode[mode].substancesPerScope);
    render();
  });
  rateSlider.addEventListener('input', () => {
    stateByMode[mode].hourlyRateEur = readSliderValue(rateSlider, stateByMode[mode].hourlyRateEur);
    render();
  });
  clientSlider.addEventListener('input', () => {
    clientCount = readSliderValue(clientSlider, clientCount);
    render();
  });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => positionModeThumb(modeRoot), 100);
  });

  setMode('kmu');
}

function init(): void {
  document.querySelectorAll<HTMLElement>('[data-roi-calculator]').forEach(initCard);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
