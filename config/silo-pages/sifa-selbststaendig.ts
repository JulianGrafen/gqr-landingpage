import { SIFA_USP_TILES } from '@/config/usp-tiles';
import { APP_REGISTER_URL } from '@/config/aeo-config';
import type { HeroCopy } from '@/config/home-sections/hero';
import type { SeoFaqItem } from '@/lib/seo/seo-faq-types';
import { SIFA_MANDANT_INCLUDED, SIFA_MANDANT_EXTENSION_LABEL } from '@/config/sifa-mandant-pricing';
import { SIFA_SELBSTSTAENDIG_DIR } from '@/config/static-redirects';
import { SIFA_SELBSTSTAENDIG_STRIKING } from '@/config/seo/striking-distance-2026-12-07';

/** ASCII-Slug; die alte Umlaut-URL leitet per Stub weiter (`config/static-redirects.ts`). */
export const SIFA_SELBSTSTAENDIG_PATH = `/${SIFA_SELBSTSTAENDIG_DIR}/` as const;

export const SIFA_SELBSTSTAENDIG = {
  path: SIFA_SELBSTSTAENDIG_PATH,
  metaTitle: SIFA_SELBSTSTAENDIG_STRIKING.metaTitle,
  metaDescription: SIFA_SELBSTSTAENDIG_STRIKING.metaDescription,
  staticHero: {
    uspTiles: SIFA_USP_TILES,
    eyebrow: 'Multi-Mandant für externe Sicherheitsfachkräfte',
    headline: 'Gefahrstoffverzeichnis für alle Mandanten',
    headlineAccent: 'ohne Excel-Zettelwirtschaft.',
    subheadlineParagraphs: [
      'Sicherheitsdatenblatt hochladen, KI-gestützten Entwurf prüfen und fachlich freigeben.',
      `Bis ${SIFA_MANDANT_INCLUDED} Mandantenbetriebe inklusive. ${SIFA_MANDANT_EXTENSION_LABEL}.`,
    ],
    ctaRow: {
      primary: { label: 'Ohne Login live testen', href: '#live-demo' },
      secondary: { label: 'SiFa-Tarif & Preise', href: '#preise?tab=sifa' },
    },
  } satisfies HeroCopy,
  faq: [
    {
      question: 'Wie funktioniert die Mandantentrennung für selbstständige SiFas?',
      answer:
        'Jeder Kundenbetrieb ist ein eigener Mandant mit eigenen Werken, Lagerorten und Stoffen. Sie wechseln in der Oberfläche zwischen Mandanten, ohne Daten zu vermischen. Exporte und QR-Codes beziehen sich immer nur auf den jeweiligen Betrieb.',
    },
    {
      question: 'Kann ich Stoffe bei der Begehung erfassen, wenn kein SDB vorliegt?',
      answer:
        'Ja, über eine Liste. Sie notieren Produktnamen und Hersteller vor Ort in einer Excel- oder CSV-Datei und importieren sie danach in den Lagerort des Kundenbetriebs. Die Software trägt als Menge vorläufig 1 kg ein und kennzeichnet die Stoffe zur Nachprüfung. Menge, Einstufung und Sicherheitsdatenblatt ergänzen Sie, sobald sie vorliegen.',
    },
    {
      question: 'Was kostet Gefahrstoff-QR für externe SiFas?',
      answer:
        `Der SiFa Multi-Mandant-Tarif beginnt bei 189 € pro Monat (159 €/Monat bei Jahreszahlung), bis ${SIFA_MANDANT_INCLUDED} Mandantenbetriebe inklusive. ${SIFA_MANDANT_EXTENSION_LABEL}. Kauf auf Rechnung ist möglich. Vorher testen Sie mit eigenen Sicherheitsdatenblättern im Browser.`,
    },
    {
      question: 'Ersetzt die Software meine fachliche Prüfung als SiFa?',
      answer:
        'Nein. Gefahrstoff-QR liefert KI-gestützte Entwürfe für Verzeichnis und Betriebsanweisungen (gemäß TRGS 555) als Vorprüfung. Sie prüfen als SiFa weiterhin fachlich, der Arbeitgeber gibt frei (§ 14 GefStoffV).',
    },
    {
      question: 'Wie starte ich ohne Verkaufsgespräch?',
      answer: `Registrieren Sie sich unter ${APP_REGISTER_URL.replace('https://', '')}: Drei eigene Sicherheitsdatenblätter können Sie auslesen und Betriebsanweisungs-Entwürfe direkt im Browser prüfen, ohne Kreditkarte.`,
    },
  ] satisfies readonly SeoFaqItem[],
} as const;