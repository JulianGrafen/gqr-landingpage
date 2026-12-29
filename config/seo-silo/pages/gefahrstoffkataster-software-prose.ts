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
    title: 'Verzeichnis, Kataster oder Datenbank: Was ist gemeint?',
    intro:
      'Meist geht es um dieselbe Aufgabe: alle Gefahrstoffe im Betrieb an einer Stelle führen. Die Namen betonen Unterschiedliches.',
    paragraphs: [
      {
        lead: 'Gefahrstoffverzeichnis:',
        text: 'So heißt es in § 6 Absatz 12 GefStoffV. Pflicht sind Bezeichnung, Einstufung oder gefährliche Eigenschaften, Mengenbereiche, Arbeitsbereiche und der Verweis auf das Sicherheitsdatenblatt. Bis auf die Mengenbereiche müssen die Angaben den betroffenen Beschäftigten zugänglich sein. Ausgenommen sind Betriebe, in denen nur Tätigkeiten mit geringer Gefährdung stattfinden.',
      },
      {
        lead: 'Gefahrstoffdatenbank:',
        text: 'Damit ist oft eine Sammlung zum Nachschlagen gemeint. In Gefahrstoff-QR durchsuchen und filtern Sie die Stoffe Ihres Betriebs, zum Beispiel nach Lagerkonflikten oder ungeprüften Einträgen.',
      },
      {
        lead: 'Gefahrstoffkataster:',
        text: 'Der Begriff steht nicht in der Verordnung, ist im Betrieb aber üblich. Gemeint ist meist das Verzeichnis samt Lagerorten, Lagerklassen und Betriebsanweisungen. So ist auch Gefahrstoff-QR aufgebaut.',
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
        lead: 'Rechenbeispiel mit angenommenen Werten:',
        text: 'Bei 150 Stoffen, 30 Prozent geänderten Datenblättern pro Jahr und 20 bis 40 Minuten je Vorgang sind es 15 bis 30 Stunden im Jahr. Setzen Sie Ihren eigenen Stundensatz und Bestand im Rechner ein.',
      },
      {
        lead: 'Was Software übernimmt:',
        text: 'Das Auslesen und Übertragen der Angaben. Beschaffen, prüfen und freigeben müssen Sie weiterhin selbst.',
      },
    ],
  },
  {
    id: 'nachweisfuehrung',
    eyebrow: 'Nachweisführung',
    title: 'Gefahrstoffverzeichnis nach § 6 GefStoffV: Änderungen nachvollziehbar dokumentieren',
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
        text: 'Ändert sich die Einstufung eines Stoffs, sind Gefährdungsbeurteilung (TRGS 400), Betriebsanweisung und Unterweisung (§ 14 GefStoffV) zu prüfen. Liegen die Daten an einem Ort, erkennen Sie schneller, welche Dokumente betroffen sind.',
      },
    ],
  },
  CLP_TRANSITION_SECTION,
  {
    id: 'ki-prozess-grenzen',
    eyebrow: 'KI im Arbeitsschutz',
    title: 'Was die KI übernimmt und was im Betrieb bleibt',
    intro:
      'Die KI liest Sicherheitsdatenblätter aus und liefert einen Entwurf. Bewertung und Freigabe verantwortet der Arbeitgeber, die SiFa berät ihn dabei.',
    paragraphs: [
      {
        lead: 'Ausgelesen werden:',
        text: 'CAS-Nummern, H- und P-Sätze, Wassergefährdungsklasse und Lagerklasse nach TRGS 510, jeweils mit Angabe des Abschnitts im Sicherheitsdatenblatt.',
      },
      {
        lead: 'Grenzen:',
        text: 'Schlecht formatierte oder gescannte PDFs können zu Lesefehlern führen. Vergleichen Sie die ausgelesenen Angaben deshalb vor der Freigabe mit dem Original.',
      },
      {
        lead: 'Substitutionsprüfung (TRGS 600):',
        text: 'CMR-Stoffe werden gekennzeichnet, damit Sie gezielt prüfen können, ob ein Ersatzstoff infrage kommt.',
      },
    ],
  },
];
