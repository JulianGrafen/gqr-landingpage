import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import type { SubstanceClusterId } from '@/config/betriebsanweisung/substance-clusters';
import { TURNKEY_AUDIT_SLUG } from '@/config/home-sections/turnkey-audit';
import { SIFA_MANDANT_BLOCK_SIZE, SIFA_MANDANT_INCLUDED } from '@/config/sifa-mandant-pricing';

/**
 * Conversion-Bausteine rund um die SDB-Dropzone der Betriebsanweisungs-Seiten.
 * Herstellernamen nur als beschreibender Text (§ 23 MarkenG), nie als Logo.
 */

const REACH_COMPATIBILITY_HINT =
  'Ausgelegt auf standardisierte EU-Sicherheitsdatenblätter nach Verordnung (EG) Nr. 1907/2006 (REACH).';

export const SUPPLIER_COMPATIBILITY_HINTS: Record<SubstanceClusterId, string> = {
  cleaning:
    'Liest Lieferanten-SDBs gängiger Hersteller, z. B. Kiehl, Buzil, Dr. Schnell, Tana, Ecolab oder Kärcher. Herstellernamen dienen nur der Beschreibung.',
  'automotive-industry':
    'Liest Lieferanten-SDBs gängiger Hersteller, z. B. Würth, Liqui Moly, Castrol, Normfest, Förch oder Fuchs. Herstellernamen dienen nur der Beschreibung.',
  'acids-alkalis': REACH_COMPATIBILITY_HINT,
  laboratory: REACH_COMPATIBILITY_HINT,
  general: REACH_COMPATIBILITY_HINT,
};

/** Anker der SDB-Dropzone auf jeder Stoffseite. */
export const BA_DROPZONE_ID = 'ba-sdb-dropzone';
export const BA_DROPZONE_HREF = `#${BA_DROPZONE_ID}`;

export const BA_UPLOAD_CTA_LABEL = 'Sicherheitsdatenblatt hochladen';

/** Umfang des Testzugangs, wie ihn die App begrenzt (3 Gefahrstoffe, 1 Betriebsanweisung). */
export const BA_TRIAL_SCOPE_LINE =
  'Im Test: 3 eigene SDBs und 1 Betriebsanweisung · ohne Kreditkarte · Hosting in Deutschland';

/** Drei Schritte vom SDB zur freigegebenen Betriebsanweisung, direkt unter der Vorschau. */
export const BA_TRIAL_STEPS = {
  headline: (substanceName: string) => `So entsteht Ihre Betriebsanweisung für ${substanceName}`,
  steps: [
    {
      title: '1. SDB hochladen',
      text: 'Sie laden das Sicherheitsdatenblatt Ihres Lieferanten als PDF hoch. Gefahrstoff-QR liest die Angaben zum Produkt aus.',
    },
    {
      title: '2. Entwurf prüfen',
      text: 'Sie erhalten einen KI-gestützten Entwurf (gemäß TRGS 555) und passen ihn an Arbeitsplatz, Tätigkeit und Ihre Gefährdungsbeurteilung an.',
    },
    {
      title: '3. Freigeben und bereitstellen',
      text: 'Nach Ihrer fachlichen Freigabe laden Sie die Betriebsanweisung als PDF. Verantwortlich bleibt der Arbeitgeber (§ 14 GefStoffV).',
    },
  ],
  utmContent: 'drei-schritte',
} as const;

export const MOBILE_UPLOAD_FALLBACK = {
  hint: 'SDB gerade nicht auf dem Smartphone? Legen Sie den Testzugang an und laden Sie es später am Rechner hoch.',
  label: REGISTER_CTA_LABEL,
  utmContent: 'mobile-fallback',
} as const;

/** Ziel eines CTAs: interne Seite oder Registrierung mit seitenspezifischen UTM-Parametern. */
export type IntentCtaTarget = { kind: 'path'; href: string } | { kind: 'register'; utmContent: string };

export interface IntentCard {
  id: string;
  audience: string;
  title: string;
  body: string;
  cta: { label: string; target: IntentCtaTarget };
}

/** Intent-Weiche oberhalb der FAQ (Schlüsselfertig-Service vs. Self-Serve für SiFas). */
export const INTENT_SWITCH = {
  headline: 'Zwei Wege zum fertigen Gefahrstoffkataster',
  turnkey: {
    id: 'schluesselfertig',
    audience: 'Für KMU mit mehr als 30 Stoffen',
    title: 'Keine Zeit, alle SDBs selbst zu suchen und hochzuladen?',
    body: 'Mit dem Schlüsselfertig-Service (2.900 € Festpreis, netto zzgl. MwSt.) erstellen wir Ihr Gefahrstoffverzeichnis nach § 6 GefStoffV inklusive KI-gestützter BA-Entwürfe (gemäß TRGS 555) und QR-Etiketten. Die fachliche Freigabe bleibt bei der SiFa / dem Arbeitgeber.',
    cta: { label: 'Schlüsselfertig-Service ansehen →', target: { kind: 'path', href: `/wissen/${TURNKEY_AUDIT_SLUG}/` } },
  },
  sifa: {
    id: 'sifa',
    audience: 'Für externe SiFas & Ingenieurbüros',
    title: 'Sie betreuen mehrere Betriebe als externe SiFa?',
    body: `Verwalten Sie Ihre Kundenbetriebe getrennt nach Mandant, Werk und Tätigkeit in einem Zugang. ${SIFA_MANDANT_INCLUDED} Mandanten sind inklusive, erweiterbar in ${SIFA_MANDANT_BLOCK_SIZE}er-Blöcken.`,
    cta: { label: REGISTER_CTA_LABEL, target: { kind: 'register', utmContent: 'sifa-box' } },
  },
} as const satisfies { headline: string; turnkey: IntentCard; sifa: IntentCard };
