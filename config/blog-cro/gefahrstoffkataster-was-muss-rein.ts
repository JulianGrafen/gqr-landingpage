/**
 * CRO-Copy für `/wissen/gefahrstoffkataster-was-muss-rein/` (Suchintention: Welche Pflichtfelder
 * gehören ins Gefahrstoffkataster?). Zielgruppe: Betriebe mit Gefahrstoffen, Umweltbeauftragte, SiFas.
 * Sachlich, ohne Superlative; Pflichtangaben orientieren sich an § 6 Abs. 12 GefStoffV.
 */
import { LIVE_TEST_TRUST_ITEMS, PRICING_TRUST_ITEMS, PRODUCT_SCREENSHOTS, liveDemoHref, pricingHref } from './shared';
import type { ArticleCroBlocks } from './types';

const REF = 'wissen-kataster-pflichtfelder';

export const KATASTER_PFLICHTFELDER_ARTICLE_CRO: ArticleCroBlocks = {
  topCallout: {
    headline: 'Pflichtfelder nicht abtippen: Verzeichnis-Eintrag direkt aus Ihrem SDB',
    body: 'Laden Sie das Sicherheitsdatenblatt eines Produkts als PDF hoch. Sie sehen sofort den Verzeichnis-Eintrag mit Einstufung, H-/P-Sätzen und Lagerklasse, den BA-Entwurf und die QR-Notfallansicht. Ohne Login, ohne Einrichtung.',
    primaryCta: {
      label: 'Eigenes SDB ohne Login testen',
      href: liveDemoHref(REF),
      location: 'top_callout',
      target: 'live_demo',
    },
    trustItems: LIVE_TEST_TRUST_ITEMS,
  },

  outputPreview: {
    eyebrow: 'Beispiel für einen Kataster-Eintrag',
    productName: 'Isopropanol (2-Propanol)',
    pictogramCode: 'GHS02',
    fields: [
      { label: 'Signalwort', value: 'Gefahr' },
      { label: 'Piktogramme', value: 'GHS02, GHS07' },
      { label: 'H-/P-Sätze', value: 'H225, H319, H336 / P210' },
      { label: 'Lagerklasse (TRGS 510)', value: '3' },
      { label: 'Lagermenge', value: '10 l' },
      { label: 'Arbeitsbereich', value: 'Instandhaltung – Gefahrstoffschrank' },
    ],
    draftBadges: ['TRGS-555-BA-Entwurf', 'QR-Etikett für Gebinde & Schrank'],
    reviewNote:
      'Vorprüfung zur fachlichen Freigabe durch den Arbeitgeber (§ 14 GefStoffV).',
  },

  comparison: {
    heading: 'Pflichtfelder in Excel und in Gefahrstoff-QR',
    caption: 'Vergleich: Pflichtangaben im Gefahrstoffkataster als Excel-Liste und mit Gefahrstoff-QR',
    excelColumnTitle: 'Excel-Kataster',
    qrColumnTitle: 'Gefahrstoff-QR',
    rows: [
      {
        criterion: 'Produkt, Hersteller & Lieferant',
        excel: 'Angaben werden aus dem PDF abgetippt.',
        extraction: 'SDB als PDF hochladen, die Angaben werden ausgelesen und zur Prüfung vorgelegt.',
      },
      {
        criterion: 'Einstufung & H-/P-Sätze',
        excel: 'Manuell übertragen, Tippfehler bleiben unbemerkt.',
        extraction: 'Aus dem SDB übernommen und gegen die amtliche Liste der CLP-Codes geprüft.',
      },
      {
        criterion: 'Lagerklasse (TRGS 510)',
        excel: 'Spalte fehlt oft oder bleibt leer.',
        extraction: 'Eigenes Feld je Produkt; die Angabe aus dem SDB wird übernommen, sofern vorhanden.',
      },
      {
        criterion: 'Arbeitsbereich & Menge',
        excel: 'Freitext, pro Standort in eine neue Zeile kopiert.',
        extraction: 'Jedes Produkt ist einem Standort zugeordnet und danach filterbar. Geführt wird die aktuelle Lagermenge, den Mengenbereich nach § 6 Abs. 12 GefStoffV halten Sie gesondert fest.',
      },
      {
        criterion: 'Aktuelle SDB-Fassung',
        excel: 'Neue Fassungen fallen nur auf, wenn jemand nachsieht.',
        extraction: 'Neue SDB-Fassung wird Feld für Feld mit der Vorgängerversion verglichen; der Revisionsverlauf bleibt erhalten.',
      },
      {
        criterion: 'Betriebsanweisung (TRGS 555)',
        excel: 'Separates Word-Dokument, getrennt vom Kataster.',
        extraction: 'KI-gestützter Entwurf (gemäß TRGS 555) direkt aus denselben Daten.',
      },
    ],
    cta: {
      label: 'Pflichtfelder an eigenem SDB prüfen',
      href: liveDemoHref(`${REF}-vergleich`),
      location: 'mid_comparison',
      target: 'live_demo',
    },
  },

  screenshots: [
    {
      screenshot: PRODUCT_SCREENSHOTS.directoryDesktop,
      caption: 'Gefahrstoffkataster: alle Produkte mit Lieferant, SDB-Stand, Signalwort und Piktogrammen – filterbar nach Standort.',
    },
    {
      screenshot: PRODUCT_SCREENSHOTS.qrEmergencyMobile,
      caption: 'So ist die Notfallansicht nach dem Scan am Gebinde aufgebaut. Die Werte kommen aus Ihrem Gefahrstoffverzeichnis.',
    },
  ],

  closingCta: {
    headline: 'Prüfen Sie Ihr Kataster an einem echten Sicherheitsdatenblatt',
    body: 'Laden Sie ein SDB aus Ihrem Bestand hoch und legen Sie den Verzeichnis-Eintrag neben die passende Zeile Ihrer Excel-Liste. So sehen Sie direkt, welche Angaben aus dem Sicherheitsdatenblatt dort fehlen.',
    primaryCta: {
      label: 'SDB ohne Login testen',
      href: liveDemoHref(`${REF}-footer`),
      location: 'footer_primary',
      target: 'live_demo',
    },
    secondaryCta: {
      label: 'Preise für Betriebe & SiFas ansehen',
      href: pricingHref(REF),
      location: 'footer_pricing',
      target: 'pricing',
    },
    trustItems: PRICING_TRUST_ITEMS,
  },
};
