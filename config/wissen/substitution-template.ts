/**
 * Felder der druckbaren Substitutionsprüfung-Vorlage (/wissen/substitutionspruefung-vorlage/).
 * Reine Daten — Darstellung in components/deepinfo/PrintableTemplateForm.tsx.
 */
import type { PrintableTemplate } from '@/lib/wissen/types';

export const SUBSTITUTION_TEMPLATE: PrintableTemplate = {
  id: 'substitutionspruefung-vorlage-formular',
  title: 'Substitutionsprüfung nach § 6 GefStoffV / TRGS 600',
  intro:
    'Felder direkt im Browser ausfüllen und über „Als PDF drucken“ speichern. Die Eingaben bleiben auf Ihrem Gerät und werden nicht übertragen.',
  sections: [
    {
      id: 'stammdaten',
      title: '1. Stammdaten',
      fields: [
        { kind: 'text', id: 'betrieb', label: 'Betrieb / Bereich / Tätigkeit' },
        { kind: 'date', id: 'datum', label: 'Datum der Prüfung' },
        { kind: 'text', id: 'pruefer', label: 'Prüfer/in (Name, Funktion)' },
        {
          kind: 'radio',
          id: 'anlass',
          label: 'Anlass',
          options: ['Erstbeurteilung', 'Neuer Stoff / neues Verfahren', 'SDB-Änderung', 'Wiedervorlage'],
        },
      ],
    },
    {
      id: 'stoff',
      title: '2. Eingesetzter Gefahrstoff',
      fields: [
        { kind: 'text', id: 'produkt', label: 'Produkt / Handelsname, Hersteller' },
        { kind: 'text', id: 'cas', label: 'CAS-Nr. (bei Gemischen: Hauptbestandteile aus SDB Abschnitt 3)' },
        { kind: 'text', id: 'h-saetze', label: 'H-Sätze / Einstufung (SDB Abschnitt 2)' },
        { kind: 'textarea', id: 'verwendung', label: 'Verwendung, Menge, Expositionsdauer', rows: 2 },
      ],
    },
    {
      id: 'alternativen',
      title: '3. Geprüfte Alternativen',
      fields: [
        {
          kind: 'textarea',
          id: 'alternativen',
          label: 'Ersatzstoffe oder Ersatzverfahren (auch „keine gefunden“ mit Quelle der Recherche)',
          rows: 3,
        },
      ],
    },
    {
      id: 'bewertung',
      title: '4. Bewertung je Alternative',
      fields: [
        { kind: 'textarea', id: 'gesundheit', label: 'Gesundheitsgefahren (akut / chronisch)', rows: 2 },
        { kind: 'textarea', id: 'brand', label: 'Brand- und Explosionsgefahren', rows: 2 },
        { kind: 'textarea', id: 'technik', label: 'Technische Eignung (Qualität, Prozess, Testlauf)', rows: 2 },
        { kind: 'textarea', id: 'wirtschaft', label: 'Wirtschaftliche Zumutbarkeit', rows: 2 },
      ],
    },
    {
      id: 'stop',
      title: '5. Bezug zum STOP-Prinzip',
      fields: [
        {
          kind: 'checkboxes',
          id: 'stop-massnahmen',
          label: 'Festgelegte Maßnahmen',
          options: [
            'S – Substitution',
            'T – Technische Maßnahmen',
            'O – Organisatorische Maßnahmen',
            'P – Persönliche Schutzausrüstung',
          ],
        },
        { kind: 'textarea', id: 'stop-details', label: 'Konkrete Maßnahmen', rows: 2 },
      ],
    },
    {
      id: 'ergebnis',
      title: '6. Ergebnis',
      fields: [
        {
          kind: 'radio',
          id: 'entscheidung',
          label: 'Entscheidung',
          options: ['Substitution umgesetzt', 'Teilweise umgesetzt', 'Verzicht auf Substitution'],
        },
        {
          kind: 'textarea',
          id: 'begruendung',
          label: 'Nachvollziehbare Begründung',
          hint: 'Bei Verzicht auf Substitution zwingend dokumentieren.',
          rows: 3,
        },
        { kind: 'date', id: 'wiedervorlage', label: 'Wiedervorlage am' },
        { kind: 'text', id: 'freigabe', label: 'Fachliche Freigabe durch Arbeitgeber / SiFa (Name, Datum)' },
      ],
    },
  ],
  footnote:
    'Strukturhilfe zur Dokumentation. Die Bewertung und Freigabe liegt beim Arbeitgeber, fachlich unterstützt durch die Fachkraft für Arbeitssicherheit. Die Vorlage ersetzt keine Gefährdungsbeurteilung nach TRGS 400.',
};
