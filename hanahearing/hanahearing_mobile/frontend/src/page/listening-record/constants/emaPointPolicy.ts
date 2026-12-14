/** EMA 청취 기록 적립 정책 — DB 연동 (fallback 값은 API 실패 시 사용) */

/** 1회차 실전 제출 적립액(객관식 + 선택적 자유기술) */
export function calculateRoundEarnPoints(
  hasFreeComment: boolean,
  emaCompletePoints: number,
  emaCommentPoints: number,
): number {
  return emaCompletePoints + (hasFreeComment ? emaCommentPoints : 0);
}
