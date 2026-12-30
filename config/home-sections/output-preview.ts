/**
 * Muster-BA (TRGS 555): A4-Vorschau im Produkt-Showcase der Startseite (#ergebnis-ba)
 * und Titel der pSEO-PDF-Vorschau (`BaSamplePdfEmbed`).
 */

import { SAMPLE_BA_ENTWURF_PDF } from '@/config/sample-downloads';

export interface OutputPreviewDownloadCta {
  label: string;
  href: string;
  download?: string;
}

export interface OutputPreviewPdfEmbed {
  href: string;
  title: string;
}

/** Aufbau der Betriebsanweisung mit Platzhaltern im A4-Format. */
export interface OutputPreviewA4Image {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const OUTPUT_PREVIEW = {
  baSpotlight: {
    sectionAnchorId: 'ergebnis-ba',
    headlineId: 'output-preview-ba-title',
    kicker: 'TRGS 555',
    title: 'Sparen Sie sich das Abtippen.',
    lead:
      'KI-gestützter Entwurf (gemäß TRGS 555) als Vorprüfung zur fachlichen Freigabe durch den Arbeitgeber (§ 14 GefStoffV), als druckfertiges A4-PDF mit Firmenlogo.',
    points: [
      'Gliederung in die sechs Abschnitte nach TRGS 555',
      'Eigenes Firmenlogo und anpassbare Rahmenfarbe',
      'Schriftgröße passt sich dem Inhalt für den Aushang an',
    ],
    a4Image: {
      src: '/images/ba-entwurf-platzhalter-a4.webp',
      alt: 'Aufbau einer Betriebsanweisung als A4-Entwurf nach TRGS 555 mit Platzhaltern: Gefahren, Schutzmaßnahmen, Verhalten im Gefahrfall, Erste Hilfe und Entsorgung',
      width: 1240,
      height: 1744,
    } satisfies OutputPreviewA4Image,
    pdfEmbed: {
      href: SAMPLE_BA_ENTWURF_PDF.href,
      title: 'Vorschau: Beispiel-Betriebsanweisung als PDF-Entwurf (TRGS 555)',
    } satisfies OutputPreviewPdfEmbed,
    downloadCta: {
      label: 'Beispiel-BA herunterladen',
      href: SAMPLE_BA_ENTWURF_PDF.href,
      download: SAMPLE_BA_ENTWURF_PDF.downloadFilename,
    } satisfies OutputPreviewDownloadCta,
  },
} as const;
