import { getFunnelSessionId, trackFunnelEvent } from '@/lib/analytics/funnel';
import type { StorageClassId, Trgs510ResultCode, Trgs510Status } from '@/lib/trgs510/types';

const CHECK_COMPLETED_DEDUP_PREFIX = 'gqr_trgs510_check_completed:';

const memoryDedupKeys = new Set<string>();

function hasRecordedCheckCompletion(dedupKey: string): boolean {
  try {
    const seen = window.sessionStorage.getItem(dedupKey);
    if (seen) return true;
    return memoryDedupKeys.has(dedupKey);
  } catch {
    return memoryDedupKeys.has(dedupKey);
  }
}

function markCheckCompletionRecorded(dedupKey: string): void {
  try {
    window.sessionStorage.setItem(dedupKey, '1');
  } catch {
    // sessionStorage gesperrt: nur In-Memory-Deduplizierung.
  }
  memoryDedupKeys.add(dedupKey);
}

/**
 * Sendet `trgs510_check_completed` höchstens einmal pro Session und LGK-Paar
 * (Reihenfolge der Dropdowns bleibt Teil der Kombination).
 */
export function trackTrgs510CheckCompletedOnce(
  firstClassId: StorageClassId,
  secondClassId: StorageClassId,
  checkStatus: Trgs510Status,
  matrixCode: Trgs510ResultCode,
): void {
  if (typeof window === 'undefined') return;

  const sessionId = getFunnelSessionId();
  const dedupKey = `${CHECK_COMPLETED_DEDUP_PREFIX}${sessionId}:${firstClassId}:${secondClassId}`;
  if (hasRecordedCheckCompletion(dedupKey)) return;

  markCheckCompletionRecorded(dedupKey);
  trackFunnelEvent('trgs510_check_completed', {
    first_lgk: firstClassId,
    second_lgk: secondClassId,
    check_status: checkStatus,
    matrix_code: matrixCode,
  });
}