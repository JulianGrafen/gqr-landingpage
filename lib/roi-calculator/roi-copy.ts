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
  savedTimeLabel: 'Gesparte Zeit',
  sifaCostLabel: 'Blockiertes Honorarpotenzial',
  kmuCostLabel: 'Gesparte Personalkosten',
  ctaPrefix: 'Diese',
  ctaSuffix: 'Stunden zurückholen',
  microcopy: 'Im Testzugang mit eigenem SDB prüfen · Keine Kreditkarte · Kein Verkaufsgespräch',
  assumption: 'Annahme: rund 20 Minuten manuelles Abtippen pro Sicherheitsdatenblatt.',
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

/** Stundenzahl im CTA-Button, mit geschützten Leerzeichen (Sync-Markup und Live-Update identisch). */
export function formatCtaHours(savedHoursLabel: string): string {
  return `\u00a0${savedHoursLabel}\u00a0`;
}
