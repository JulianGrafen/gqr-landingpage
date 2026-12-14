/** Kurze Nutzungserklärung unter dem TRGS-510-Check (Lagerklassen, Separat- und Zusammenlagerung). */
export const TRGS510_USAGE_GUIDE = {
  heading: 'So nutzen Sie den Check nach TRGS 510',
  steps: [
    {
      id: 'lagerklasse',
      title: 'Lagerklasse bestimmen',
      text: 'Die Lagerklasse (LGK) steht meist in Abschnitt 7 des Sicherheitsdatenblatts. Fehlt sie, ordnen Sie das Produkt anhand seiner Einstufung nach dem Schema der TRGS 510 zu.',
    },
    {
      id: 'kombination',
      title: 'Zwei Lagerklassen kombinieren',
      text: 'Wählen Sie die Lagerklassen der Produkte, die im selben Lagerabschnitt stehen sollen. Das Ergebnis basiert auf der Zusammenlagerungstabelle der TRGS 510.',
    },
    {
      id: 'ergebnis',
      title: 'Ergebnis einordnen',
      text: 'Zusammenlagerung erlaubt, nur unter Bedingungen erlaubt oder Separatlagerung nötig, also in getrennten Lagerabschnitten. Bedingungen und Mengenschwellen für Kleinmengen prüfen Sie im Regelwerk.',
    },
  ],
  note: 'Das Ergebnis ist eine Orientierung für die Gefährdungsbeurteilung. Die Lagerentscheidung trifft der Arbeitgeber, fachlich unterstützt durch die SiFa.',
} as const;
