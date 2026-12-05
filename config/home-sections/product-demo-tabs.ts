/**
 * Video-Demo als 3-Tab-Block im Produkt-Showcase der Startseite (#produkt-demo).
 * Videos laufen inline (youtube-nocookie Facade), es gibt keine Links zu youtube.com.
 * Das Beispiel-PDF der Betriebsanweisung steht einmalig in der A4-Vorschau darunter (#ergebnis-ba).
 *
 * Konsument: <ProductShowcaseSection> · Interaktion: /scripts/home-demo-tabs.js · Sync: npm run sync:home
 */

export interface DemoTabVideo {
  youtubeId: string;
  /** Titel des iframes und Accessible Name des Play-Buttons. */
  title: string;
}

export interface ProductDemoTab {
  id: string;
  tabLabel: string;
  kicker: string;
  title: string;
  lead: string;
  points: readonly string[];
  video: DemoTabVideo;
}

export const PRODUCT_DEMO_TABS = {
  /** Sprunganker des Video-Blocks (interne Links auf `/#produkt-demo`). */
  anchorId: 'produkt-demo',
  headlineId: 'productDemoHeadline',
  headline: 'Gefahrstoffverzeichnis digital in der Praxis',
  lead: 'Drei kurze Videos, direkt hier auf der Seite: vom Sicherheitsdatenblatt bis zum QR-Code am Gebinde.',
  tabListLabel: 'Demo-Themen',
  playLabelPrefix: 'Video abspielen:',
  tabs: [
    {
      id: 'verzeichnis',
      tabLabel: 'Verzeichnis & SDB-Import',
      kicker: 'Verzeichnis',
      title: 'Gefahrstoffverzeichnis aus dem SDB statt abtippen',
      lead: 'SDB-PDF hochladen, die Angaben werden mit Verweis auf den jeweiligen SDB-Abschnitt ausgelesen und dem Arbeitsbereich zugeordnet.',
      points: [
        'Pflichtangaben nach § 6 GefStoffV strukturiert erfasst',
        'GHS-Piktogramme direkt im PDF- und Excel-Export',
        'Zuordnung zu Arbeitsbereich und Lagerort',
      ],
      video: {
        youtubeId: 'W2rlUqV2GaQ',
        title: 'Gefahrstoffverzeichnis aus dem SDB anlegen | Gefahrstoff-QR',
      },
    },
    {
      id: 'betriebsanweisung',
      tabLabel: 'TRGS-555-Betriebsanweisung',
      kicker: 'TRGS 555',
      title: 'Betriebsanweisung als druckfertiger Entwurf',
      lead: 'Aus den SDB-Daten des Stoffs entsteht ein Entwurf, den Sie prüfen, bei Bedarf korrigieren und freigeben.',
      points: [
        'KI-gestützter Entwurf (gemäß TRGS 555)',
        'Vorprüfung zur fachlichen Freigabe durch die SiFa / den Arbeitgeber (§ 14 GefStoffV)',
        'Druckfertiges A4-PDF mit Firmenlogo',
      ],
      video: {
        youtubeId: 'psEuup9DlXQ',
        title: 'Betriebsanweisung für Gefahrstoffe nach TRGS 555 | Gefahrstoff-QR',
      },
    },
    {
      id: 'lager-notfall',
      tabLabel: 'TRGS-510 & QR-Notfallscan',
      kicker: 'Lager & Notfall',
      title: 'Zusammenlagerung prüfen, Notfallinfos per QR-Code',
      lead: 'Lagerklassen pro Lagerort abgleichen und Erste-Hilfe- sowie Schutzmaßnahmen per Smartphone direkt am Gebinde abrufen.',
      points: [
        'Hinweise auf Konflikte nach TRGS 510 pro Lagerort',
        'Lagerklasse je Stoff aus dem SDB',
        'QR-Code am Gebinde führt zur Notfallansicht',
      ],
      video: {
        youtubeId: 'AVU3FRRn5mQ',
        title: 'TRGS-510-Lagerprüfung und QR-Scan in der Praxis | Gefahrstoff-QR',
      },
    },
  ] satisfies readonly ProductDemoTab[],
} as const;
