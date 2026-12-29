import { CLP_TRANSITION_SECTION } from '@/config/compliance/clp-transition';
import type { ProseSectionCopy } from '@/config/seo-silo/types-prose';

/** Fließtext der Silo-Seite /gefahrstoffkataster-software/. */
export const KATASTER_SOFTWARE_ROI_COPY = {
  title: 'ROI-Rechner: Aufwand für die Pflege von Sicherheitsdatenblättern',
  subline:
    'Schätzen Sie, wie viel Arbeitszeit das Übertragen von Sicherheitsdatenblättern in Ihrem Betrieb bindet, manuell und mit KI-gestütztem Entwurf.',
} as const;

export const KATASTER_SOFTWARE_PROSE: readonly ProseSectionCopy[] = [
  {
    id: 'verzeichnis-kataster-datenbank',
    eyebrow: 'Begriffe und Pflichtangaben',
    title: 'Gefahrstoffverzeichnis Software, Kataster oder Gefahrstoffdatenbank?',
    intro:
      'Gemeint ist meist dieselbe Aufgabe: alle Gefahrstoffe im Betrieb mit den Angaben nach § 6 GefStoffV an einer Stelle führen. Anbieter setzen aber unterschiedliche Schwerpunkte.',
    paragraphs: [
      {
        lead: 'Gefahrstoffverzeichnis Software:',
        text: 'Führt Bezeichnung, Einstufung, Mengenbereiche, Arbeitsbereiche und den Verweis auf das Sicherheitsdatenblatt. Das sind die Pflichtangaben, die eine Aufsicht sehen will.',
      },
      {
        lead: 'Gefahrstoffdatenbank Software:',
        text: 'Betont die Suche und Auswertung. In Gefahrstoff-QR filtern Sie Ihre Stoffe zum Beispiel nach Lagerort und Status. Die Daten stammen aus Ihren Sicherheitsdatenblättern, nicht aus einer fremden Stoffliste.',
      },
      {
        lead: 'Gefahrstoffkataster Software:',
        text: 'Verbindet das Verzeichnis mit Lagerorten, Lagerklassen nach TRGS 510 und Betriebsanweisungen. Gefahrstoff-QR führt alle drei Teile auf derselben Datenbasis.',
      },
    ],
  },
  {
    id: 'betriebswirtschaftliche-realitaet',
    eyebrow: 'Wirtschaftlichkeit',
    title: 'Was die manuelle Pflege von Sicherheitsdatenblättern kostet',
    intro:
      'Der Aufwand entsteht nicht bei der Ersterfassung allein, sondern mit jeder neuen Version eines Sicherheitsdatenblatts.',
    paragraphs: [
      {
        lead: 'Die Schritte je Stoff:',
        text: 'Aktuelles Sicherheitsdatenblatt beschaffen, 16 Abschnitte auf Änderungen prüfen (H- und P-Sätze, WGK, Lagerklasse), Werte in die Tabelle übertragen, Betriebsanweisung in Word anpassen und neu ablegen.',
      },
      {
        lead: 'Rechenbeispiel:',
        text: 'Bei 150 Stoffen, 30 Prozent geänderten Datenblättern pro Jahr und 20 bis 40 Minuten je Vorgang sind es 15 bis 30 Stunden im Jahr. Setzen Sie Ihren eigenen Stundensatz und Bestand im Rechner ein.',
      },
      {
        lead: 'Was Software übernimmt:',
        text: 'Das Auslesen und Übertragen. Die gewonnene Zeit steht für Begehungen, Substitutionsprüfungen und Unterweisungen zur Verfügung.',
      },
    ],
  },
  {
    id: 'nachweisfuehrung',
    eyebrow: 'Nachweisführung',
    title: 'Gefahrstoffverzeichnis nach § 6 GefStoffV: Änderungen nachvollziehbar dokumentieren',
    intro:
      'Bei einer Begehung oder nach einem Unfall zählt nicht nur der aktuelle Stand, sondern auch, was zu einem früheren Zeitpunkt galt.',
    paragraphs: [
      {
        lead: 'Die Grenze von Excel:',
        text: 'Wird eine Zeile überschrieben, ist der frühere Stand ohne eigene Versionierung verloren. Wer wann was geändert hat, lässt sich dann kaum noch zeigen.',
      },
      {
        lead: 'Revisionsverlauf:',
        text: 'Gefahrstoff-QR hält Änderungen mit Zeitstempel und Nutzer fest. So sehen Sie auch später, welche Version des Sicherheitsdatenblatts und welche Einstufung hinterlegt war.',
      },
      {
        lead: 'Zusammenhang der Dokumente:',
        text: 'Ändert sich die Einstufung eines Stoffs, sind Gefährdungsbeurteilung (TRGS 400), Betriebsanweisung und Unterweisung (§ 14 GefStoffV) zu prüfen. Liegen die Daten an einem Ort, erkennen Sie schneller, welche Dokumente betroffen sind.',
      },
    ],
  },
  CLP_TRANSITION_SECTION,
  {
    id: 'ki-prozess-grenzen',
    eyebrow: 'KI im Arbeitsschutz',
    title: 'Was die KI übernimmt und was bei der SiFa bleibt',
    intro:
      'Die KI liest Sicherheitsdatenblätter aus und liefert einen Entwurf. Die Verantwortung für Bewertung und Freigabe bleibt beim Arbeitgeber.',
    paragraphs: [
      {
        lead: 'Ausgelesen werden:',
        text: 'CAS-Nummern, H- und P-Sätze, Wassergefährdungsklasse und Lagerklasse nach TRGS 510, jeweils mit Verweis auf den Abschnitt im Sicherheitsdatenblatt.',
      },
      {
        lead: 'Grenzen:',
        text: 'Schlecht formatierte oder gescannte PDFs können zu Lesefehlern führen. Deshalb stehen die ausgelesenen Angaben neben dem Original, und die SiFa prüft sie vor der Freigabe.',
      },
      {
        lead: 'Substitutionsprüfung (TRGS 600):',
        text: 'CMR-Stoffe werden gekennzeichnet, damit Sie gezielt prüfen können, ob ein Ersatzstoff infrage kommt.',
      },
    ],
  },
];
