import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import { APP_REGISTER_URL } from '@/config/aeo-config';
import type { SeoSiloPageConfig } from '@/config/seo-silo/types';

/**
 * Landingpage "Etikettensoftware Gefahrstoffe" (TRGS-201-Etiketten aus dem SDB).
 * Formatdaten spiegeln die App (gqr-backend: src/config/labelFormats.ts); bei Änderungen dort nachziehen.
 */

export const ETIKETTEN_SILO_PATH = '/etikettensoftware-gefahrstoffe/';

export const ETIKETTEN_SILO_CONFIG: SeoSiloPageConfig = {
  slug: 'etikettensoftware-gefahrstoffe',
  path: ETIKETTEN_SILO_PATH,
  intent: 'labeling',
  seo: {
    title: 'Gefahrstoffkennzeichnung Software: GHS-Etiketten aus SDB',
    description:
      'Software für Gefahrstoffkennzeichnung im Betrieb: GHS-Etiketten nach TRGS 201 aus dem Lieferanten-SDB, vier Formate, QR-Code. Im Browser testen.',
    ogImageAlt: 'Etikettensoftware Gefahrstoffe: GHS-Etikett nach TRGS 201 mit QR-Code aus Gefahrstoff-QR',
    canonicalPath: ETIKETTEN_SILO_PATH,
  },
  breadcrumb: [
    { label: 'Start', href: '/' },
    { label: 'Etikettensoftware Gefahrstoffe', href: ETIKETTEN_SILO_PATH },
  ],
  hero: {
    eyebrow: 'Für Umfüllgebinde im Betrieb · TRGS 201',
    h1: 'Software zur Kennzeichnung von Gefahrstoffen: GHS-Etiketten aus dem SDB',
    lead:
      'Wer Reiniger in Sprühflaschen oder Lösemittel in Laborflaschen umfüllt, muss das neue Gebinde kennzeichnen. Gefahrstoff-QR liest die Angaben aus dem Sicherheitsdatenblatt Ihres Lieferanten aus. Sie prüfen sie und drucken das Etikett, mit QR-Code zur Notfallansicht.',
    proofLine:
      'Testzugang ohne Kreditkarte, bis zu 3 SDB-Uploads. Dauerhaft aktive QR-Codes ab KMU Basis.',
    primaryCta: { label: REGISTER_CTA_LABEL, href: APP_REGISTER_URL, external: true },
    secondaryCta: { label: 'Für externe SiFas', href: '#fuer-sifas', external: false },
  },
  features: {
    sectionTitle: 'In drei Schritten vom Sicherheitsdatenblatt zum Gebinde-Etikett',
    sectionSubline:
      'Das Etikett nutzt dieselben Daten wie Ihr Gefahrstoffverzeichnis. Kommt ein neues Sicherheitsdatenblatt, prüfen Sie die Angaben und drucken neu.',
    items: [
      {
        id: 'sdb-hochladen',
        title: '1. SDB-PDF hochladen',
        description:
          'Laden Sie das Sicherheitsdatenblatt des Lieferanten im Browser hoch. Eine Installation ist nicht nötig.',
      },
      {
        id: 'angaben-pruefen',
        title: '2. Kennzeichnungselemente prüfen',
        description:
          'Die KI liest Produktbezeichnung, Signalwort, GHS-Piktogramme sowie H- und P-Sätze aus dem Sicherheitsdatenblatt aus. Neben den Feldern steht der SDB-Abschnitt. Das Ergebnis ist ein Entwurf. Prüfen Sie ihn vor dem Druck, auf Wunsch mit Ihrer SiFa. Verantwortlich für die Kennzeichnung ist der Arbeitgeber (§ 8 GefStoffV).',
      },
      {
        id: 'format-drucken',
        title: '3. Format wählen und drucken',
        description:
          'Sie wählen eines von vier Formaten und drucken in Originalgröße. H- und P-Sätze lassen sich als Volltext, nur als Codes oder gar nicht ausgeben.',
      },
      {
        id: 'qr-notfall',
        title: 'QR-Code für den Notfallabruf',
        description:
          'Jedes Etikett trägt einen QR-Code. Der Scan mit einem beliebigen Smartphone öffnet die Notfallansicht mit Erste-Hilfe-Maßnahmen, H- und P-Sätzen, ohne App-Installation. Ist eine Betriebsanweisung hinterlegt, lässt sie sich dort öffnen.',
      },
      {
        id: 'platz-pruefung',
        title: 'Hinweis bei zu wenig Platz',
        description:
          'Passen die Sätze nicht auf das gewählte Maß oder werden die Piktogramme zu klein, weist die Software vor dem Druck darauf hin.',
      },
      {
        id: 'verzeichnis',
        title: 'Verbunden mit Verzeichnis und Betriebsanweisung',
        description:
          'Etikett, Gefahrstoffverzeichnis nach § 6 GefStoffV und Entwurf der Betriebsanweisung nach TRGS 555 greifen auf denselben Datensatz zu.',
      },
    ],
  },
  sources: ['trgs-201', 'gefstoffv-14'],
  faq: [
    {
      question: 'Welche Software eignet sich für die Gefahrstoffkennzeichnung im Betrieb?',
      answer:
        'Das hängt davon ab, wer das Gebinde erhält. Bleibt es im Betrieb, genügt eine Etikettensoftware, die Signalwort, Piktogramme sowie H- und P-Sätze aus dem Sicherheitsdatenblatt des Lieferanten übernimmt. So arbeitet Gefahrstoff-QR. Wer eigene Gemische einstuft und verkauft, braucht zusätzlich eine Einstufungssoftware für Hersteller.',
    },
    {
      question: 'Was muss nach TRGS 201 auf ein Umfüllgebinde?',
      answer:
        'Vollständig ist die Kennzeichnung mit Stoffname, Gefahrenpiktogrammen, Signalwort, H- und P-Sätzen und gegebenenfalls ergänzenden Hinweisen wie EUH-Sätzen. Lässt die Gefährdungsbeurteilung eine vereinfachte Kennzeichnung zu, genügen die Bezeichnung und die maßgeblichen Piktogramme. Reichen die Piktogramme nicht aus, um die Gefahr zu beschreiben, kann ein H-Satz oder eine Kurzinformation nötig sein (TRGS 201 Nummer 4.3).',
    },
    {
      question: 'Müssen alte Etiketten ersetzt werden?',
      answer:
        'Ja, wenn das Etikett nicht mehr lesbar ist oder sich die Einstufung aufgrund neuer Erkenntnisse geändert hat. Ungültige Etiketten müssen entfernt, überklebt oder unkenntlich gemacht werden (TRGS 201 Nummer 4.3).',
    },
    {
      question: 'Welchen Drucker brauche ich?',
      answer:
        'Das Format 62 × 29 mm passt zu Etikettendruckern mit Endlosrolle. Die größeren Formate drucken Sie in Originalgröße auf passendes Etikettenmaterial. TRGS 201 empfiehlt Etiketten, die Wasser und Lösemitteln standhalten.',
    },
  ],
  closingCta: {
    headline: 'Drucken Sie das erste Etikett aus Ihrem eigenen Sicherheitsdatenblatt',
    subline: 'Datenblatt hochladen, Angaben prüfen, Format wählen.',
    primaryCta: { label: REGISTER_CTA_LABEL, href: APP_REGISTER_URL, external: true },
    disclaimer: 'Unverbindlich · Keine Kreditkarte · Angebot ausschließlich für Unternehmen (§ 14 BGB)',
  },
};

/** Abgrenzung nach Anwendungsfall: beantwortet die Kaufabsicht "Gefahrstoffkennzeichnung Software". */
export const ETIKETTEN_SCOPE = {
  id: 'kennzeichnung-anwendungsfall',
  eyebrow: 'Passt das zu Ihrem Fall?',
  title: 'Bleibt das Gebinde im Betrieb oder geht es an Kunden?',
  intro:
    'Davon hängt ab, welche Regeln gelten und welche Software Sie brauchen. Gefahrstoff-QR ist für den ersten Fall gemacht.',
  caption: 'Innerbetriebliche Kennzeichnung und Kennzeichnung für das Inverkehrbringen im Vergleich',
  columns: ['Frage', 'Im eigenen Betrieb', 'Für den Verkauf'],
  rows: [
    {
      criterion: 'Typischer Fall',
      internal: 'Reiniger, Lösemittel oder Konzentrate werden in andere Gebinde umgefüllt',
      supply: 'Hersteller, Importeure und Umfüller geben Produkte an Dritte ab',
    },
    {
      criterion: 'Grundlage',
      internal: 'GefStoffV und TRGS 201, vereinfachte Kennzeichnung nur, wenn die Gefährdungsbeurteilung das zulässt',
      supply: 'CLP-Verordnung mit vollständiger Kennzeichnung',
    },
    {
      criterion: 'Datenquelle',
      internal: 'Sicherheitsdatenblatt des Lieferanten',
      supply: 'Eigene Einstufung des Stoffs oder Gemischs',
    },
    {
      criterion: 'Gefahrstoff-QR',
      internal: 'Geeignet: Etikett aus dem SDB, Prüfung durch den Betrieb, Druck in vier Formaten',
      supply: 'Nicht geeignet: keine Einstufung eigener Gemische, keine Erstellung von Sicherheitsdatenblättern',
    },
  ],
} as const;

/** Problem-Sektion: warum selbst gebaute Etiketten bei Begehungen beanstandet werden. */
export const ETIKETTEN_PROBLEMS = {
  id: 'etiketten-probleme',
  eyebrow: 'Kennzeichnung in der Praxis',
  title: 'Wo selbst gebaute Etiketten aus Word und Excel Schwächen haben',
  intro:
    'Eine Word-Vorlage reicht aus, solange jemand jede Änderung im Sicherheitsdatenblatt von Hand nachzieht. Diese drei Punkte gehen dabei leicht unter.',
  items: [
    {
      title: 'GHS-Piktogramme fehlen oder sind falsch dargestellt',
      body: 'Piktogramme werden als Bilddatei eingefügt, verkleinert oder weggelassen, weil der Platz nicht reicht. Auch die vereinfachte Kennzeichnung nach TRGS 201 braucht aber mindestens die Stoffbezeichnung und die passenden Piktogramme.',
    },
    {
      title: 'H- und P-Sätze sind veraltet',
      body: 'Der Lieferant überarbeitet das Sicherheitsdatenblatt, das Etikett im Regal bleibt unverändert. Ob die Angaben noch zur aktuellen SDB-Version passen, lässt sich an einer Word-Datei nicht nachvollziehen.',
    },
    {
      title: 'Handschrift und Abkürzungen',
      body: 'Filzstift verblasst, und Abkürzungen versteht nur, wer sie geschrieben hat. TRGS 201 verlangt, dass Etiketten deutlich sichtbar und dauerhaft angebracht sind.',
    },
  ],
} as const;

export interface LabelFormatRow {
  name: string;
  size: string;
  usage: string;
}

/** Etikettenformate der App (Quelle: gqr-backend src/config/labelFormats.ts). */
export const ETIKETTEN_FORMATS = {
  id: 'etiketten-formate',
  eyebrow: 'Formate',
  title: 'Vier Etikettenformate für Sprühflasche, Laborflasche und Kanister',
  caption: 'Etikettenformate in Gefahrstoff-QR mit Maß und Einsatzzweck',
  rows: [
    {
      name: 'Kompakt',
      size: '62 × 29 mm',
      usage:
        'Vereinfachte innerbetriebliche Kennzeichnung nach TRGS 201, z. B. Sprühflaschen; passend für Endlos-Etikettendrucker',
    },
    {
      name: 'Quer',
      size: '100 × 50 mm',
      usage: 'Flaschen und Kleingebinde, mit Platz für H- und P-Sätze',
    },
    {
      name: 'DIN A7',
      size: '105 × 74 mm',
      usage: 'Umfüllgebinde und Laborflaschen',
    },
    {
      name: 'DIN A6',
      size: '148 × 105 mm',
      usage: 'Kanister und Fässer mit vollständiger Kennzeichnung',
    },
  ] satisfies LabelFormatRow[],
} as const;

export interface IntentPitchCard {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
}

/** Intent-Weiche: Einzelbetrieb vs. externe SiFa. */
export const ETIKETTEN_INTENT_CARDS = {
  id: 'fuer-sifas',
  title: 'Ein Betrieb oder mehrere Kunden?',
  cards: [
    {
      id: 'kmu',
      eyebrow: 'KMU, Werkstatt, Produktion, Gebäudereinigung',
      title: 'Ihr Betrieb, Ihre Gebinde',
      body: 'Sie kennzeichnen Umfüllgebinde an einem Standort. KMU Basis umfasst bis zu 30 Gefahrstoffe mit Verzeichnis, Entwürfen der Betriebsanweisung, Etiketten und aktiver QR-Notfallansicht. 49 € im Monat bei Jahreszahlung, sonst 59 €, jeweils zzgl. MwSt.',
      cta: { label: REGISTER_CTA_LABEL, href: APP_REGISTER_URL },
    },
    {
      id: 'sifa',
      eyebrow: 'Externe Fachkräfte für Arbeitssicherheit & Ingenieurbüros',
      title: 'Etiketten für jeden Kundenbetrieb getrennt',
      body: 'Im Tarif SiFa Multi-Mandant führen Sie jeden Kunden als eigenen Mandanten. Etiketten, Verzeichnis und Betriebsanweisungen bleiben getrennt. 15 Mandanten sind inklusive. 159 € im Monat bei Jahreszahlung, sonst 189 €, jeweils zzgl. MwSt., auf Wunsch per Rechnung.',
      cta: { label: REGISTER_CTA_LABEL, href: APP_REGISTER_URL },
    },
  ] satisfies IntentPitchCard[],
} as const;
