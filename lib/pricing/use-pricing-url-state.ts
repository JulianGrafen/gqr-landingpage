'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  PRICING_DEFAULT_AUDIENCE,
  type PricingBillingInterval,
  type PricingAudienceId,
  PRICING_DEFAULT_BILLING,
} from '@/lib/pricing-config';
import { readExplicitPersonaFromUrl } from '@/lib/pricing/read-explicit-persona-from-url';

function readExplicitPersonaFromLocation(): PricingAudienceId | null {
  if (typeof window === 'undefined') return null;
  return readExplicitPersonaFromUrl(window.location.search, window.location.hash);
}

/**
 * `#preise?tab=sifa` ist kein gültiger Element-Anker: Der Browser scrollt nicht von selbst.
 * Scrollt daher zur Sektion vor dem `?` (z. B. Hero-Link „Multi-Mandant ansehen“).
 */
function scrollToHashSectionWithQuery(): void {
  const { hash } = window.location;
  const queryInHash = hash.indexOf('?');
  if (queryInHash <= 1) return;

  document.getElementById(hash.slice(1, queryInHash))?.scrollIntoView({ block: 'start' });
}

function writeTabToUrl(persona: PricingAudienceId): void {
  if (typeof window === 'undefined') return;

  const url = new URL(window.location.href);
  const onPricingRoute = url.pathname.replace(/\/$/, '') === '/pricing';

  if (onPricingRoute) {
    if (persona === 'sifa') url.searchParams.set('tab', 'sifa');
    else url.searchParams.delete('tab');
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    return;
  }

  const hashBase = url.hash.split('?')[0] || '#preise';
  if (persona === 'sifa') {
    window.history.replaceState(null, '', `${url.pathname}${url.search}${hashBase}?tab=sifa`);
  } else {
    const cleanedHash = hashBase === '#preise' || hashBase === '' ? '#preise' : hashBase;
    window.history.replaceState(null, '', `${url.pathname}${url.search}${cleanedHash}`);
  }
}

export interface PricingUrlState {
  persona: PricingAudienceId;
  billing: PricingBillingInterval;
  setPersona: (persona: PricingAudienceId) => void;
  setBilling: (billing: PricingBillingInterval) => void;
}

export function usePricingUrlState(initialPersona?: PricingAudienceId): PricingUrlState {
  const [persona, setPersonaState] = useState<PricingAudienceId>(
    () => readExplicitPersonaFromLocation() ?? initialPersona ?? PRICING_DEFAULT_AUDIENCE,
  );
  const [billing, setBillingState] = useState<PricingBillingInterval>(PRICING_DEFAULT_BILLING);

  useEffect(() => {
    scrollToHashSectionWithQuery();

    /** In-Page-Links wie `#preise?tab=sifa` lösen nur `hashchange` aus, keinen erneuten Mount. */
    const syncPersonaFromHashLink = () => {
      const explicitPersona = readExplicitPersonaFromLocation();
      if (!explicitPersona) return;
      setPersonaState(explicitPersona);
      scrollToHashSectionWithQuery();
    };

    window.addEventListener('hashchange', syncPersonaFromHashLink);
    return () => window.removeEventListener('hashchange', syncPersonaFromHashLink);
  }, []);

  const setPersona = useCallback((next: PricingAudienceId) => {
    setPersonaState(next);
    writeTabToUrl(next);
  }, []);

  const setBilling = useCallback((next: PricingBillingInterval) => {
    setBillingState(next);
  }, []);

  return { persona, billing, setPersona, setBilling };
}