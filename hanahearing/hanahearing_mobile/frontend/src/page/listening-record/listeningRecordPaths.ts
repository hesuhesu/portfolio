/** 청취 기록 라우트 */
export const LISTENING_RECORD_PATHS = {
  hub: 'home/listening-record',
  survey: 'home/listening-record/survey',
  freeComment: 'home/listening-record/free-comment',
  complete: 'home/listening-record/complete',
  fittingGuide: 'home/listening-record/fitting-guide',
} as const;

/** 회차 상세 딥링크 경로 — /ema/:roundId/:date (date: yyyyMMdd) */
export function buildRoundDetailPath(
  roundId: number | string,
  date: string,
): string {
  return `ema/${roundId}/${date}`;
}
