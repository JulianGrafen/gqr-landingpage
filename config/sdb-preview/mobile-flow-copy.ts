import { SDB_PREVIEW_EXAMPLES } from '@/config/sdb-preview-examples';

/**
 * Mobile-First-Flow der SDB-Dropzone (< md): Beispiel-SDB als Primär-Aktion und
 * Weg zur Registrierung.
 * Bewusst ohne feste Zeitversprechen (scripts/validate-legal-copy.mjs).
 */

const QUICK_EXAMPLE_LABEL = SDB_PREVIEW_EXAMPLES[0].label;

export const SDB_MOBILE_FLOW_COPY = {
  quickExamplePrimary: `Kein SDB am Handy? Beispiel-SDB (${QUICK_EXAMPLE_LABEL}) testen`,
  register: {
    title: 'Eigene Sicherheitsdatenblätter im Testzugang prüfen',
    cta: 'Testzugang starten',
  },
} as const;
