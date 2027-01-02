export const ROI_COPY = {
  title: 'ROI-Rechner',
  subtitle: 'Zeitaufwand für Ersterfassung & Pflege Ihrer SDBs',
  modeGroupLabel: 'Zielgruppe',
  kmuModeLabel: 'Betrieb / KMU',
  sifaModeLabel: 'Externe SiFa',
  kmuSubstanceLabel: 'Anzahl SDBs im Betrieb',
  sifaSubstanceLabel: 'Ø SDBs pro Mandant',
  clientLabel: 'Anzahl der Mandanten',
  hourlyRateLabel: 'Stundensatz (€/h)',
  excelLabel: 'Mit Excel',
  digitalLabel: 'Mit Gefahrstoff-QR',
  savedTimeLabel: 'Rechnerische Differenz',
  sifaCostLabel: 'Wert dieser Arbeitszeit',
  kmuCostLabel: 'Personalkosten dieser Arbeitszeit',
  microcopy: 'Im Testzugang mit eigenem SDB prüfen · Keine Kreditkarte · Kein Verkaufsgespräch',
  assumption: 'Rechenbeispiel mit Annahmen: je Sicherheitsdatenblatt 20 Minuten Abtippen und 3 Minuten mit Gefahrstoff-QR. Keine zugesagte Ersparnis.',
} as const;

export function hourlyRateHint(hourlyRateEur: number): string {
  return `(bei ${hourlyRateEur}\u00a0€/h)`;
}

export function totalSubstancesLabel(formattedCount: string): string {
  return `Gesamt: ${formattedCount} Sicherheitsdatenblätter`;
}

export function softwareRoiLine(yearlyPriceFormatted: string, factorFormatted: string): string {
  return `Software-Kosten: ${yearlyPriceFormatted} €/Jahr · ROI: ${factorFormatted}x`;
}
