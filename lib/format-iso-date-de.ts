/** „2026-12-26“ → „26.12.2026“ (ohne Zeitzonen-Verschiebung). */
export function formatIsoDateDe(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return `${day}.${month}.${year}`;
}
