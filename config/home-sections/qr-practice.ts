import { NOTFALL_QR_SCAN_DEMO } from '@/config/home-sections/notfall-qr-scan-demo';

/**
 * Praxis-Beweis QR-Code am Gebinde (#notfall-scan), direkt vor der Zielgruppen-Weiche.
 *
 * Bild-Slot: Liegt `public{photo.src}` vor, rendert die Startseite das echte Schrank-Foto.
 * Sonst bleibt das bestehende Smartphone-Mockup (Scan-Video) als Fallback sichtbar.
 * Die Prüfung auf die Datei erfolgt beim Sync (`npm run sync:home`), nicht im Browser.
 *
 * Konsument: <QrPracticeSection>
 */

export interface QrPracticePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const QR_PRACTICE = {
  sectionId: 'notfall-scan',
  headlineId: 'notfallScanHeadline',
  eyebrow: 'Notfall-Management',
  headline: 'Im Ernstfall zählt schneller Zugriff.',
  lead: 'QR-Code am Behälter scannen, und Erste-Hilfe-Hinweise sowie Handlungshilfen erscheinen auf dem Smartphone.',
  points: [
    'QR-Scan in jedem Paket inklusive',
    'GHS- und Erste-Hilfe-Daten direkt auf dem Smartphone',
    'Ohne App-Installation am Gebinde abrufbar',
  ],
  photo: {
    src: '/images/cro/qr-schrank-praxis.webp',
    alt: 'Gefahrstoffschrank mit Gefahrstoff-QR-Etikett im Praxiseinsatz',
    width: 800,
    height: 1000,
  } satisfies QrPracticePhoto,
  fallbackVideo: NOTFALL_QR_SCAN_DEMO,
} as const;
