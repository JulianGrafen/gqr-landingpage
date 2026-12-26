import { useLayoutEffect, useRef, type RefObject } from 'react';

interface ThumbPosition {
  left: number;
  width: number;
}

/**
 * Hält die Markierung des Abrechnungs-Umschalters deckungsgleich mit der aktiven Option.
 * Animiert wird nur der Wechsel; Erstplatzierung und Größenänderungen (Viewport, Schrift) sitzen sofort.
 */
export function useBillingThumb(activeOption: string): RefObject<HTMLDivElement> {
  const switchRef = useRef<HTMLDivElement>(null);
  const lastPosition = useRef<ThumbPosition | null>(null);

  useLayoutEffect(() => {
    const switchElement = switchRef.current;
    const thumb = switchElement?.querySelector<HTMLElement>('.pricing-billing__thumb');
    const active = switchElement?.querySelector<HTMLElement>('.pricing-billing__option.is-active');
    if (!switchElement || !thumb || !active) return;

    const placeThumb = (animate: boolean) => {
      const { offsetLeft: left, offsetWidth: width } = active;
      const last = lastPosition.current;
      if (width === 0 || (last?.left === left && last.width === width)) return;
      thumb.style.transition = animate ? '' : 'none';
      thumb.style.left = `${left}px`;
      thumb.style.width = `${width}px`;
      lastPosition.current = { left, width };
    };

    placeThumb(lastPosition.current !== null);

    const observer = new ResizeObserver(() => placeThumb(false));
    observer.observe(switchElement);
    observer.observe(active);
    return () => observer.disconnect();
  }, [activeOption]);

  return switchRef;
}
