import type { ServiceJourneyRes } from '../../../hooks/serviceJourney/useGetServiceJourney';

const STEP_NO_WEARING = 8;

/** 시각 필드가 실제로 채워졌는지 — null·공백은 미기록으로 본다 */
function hasTimestamp(value: string | null | undefined): boolean {
  return value != null && String(value).trim() !== '';
}

/**
 * 헤더 「8단계부터 초기화」에서 에러 모달만 띄울 조건.
 * 착용 스텝이 시작되지 않았고, 현재 스텝도 그 이전이며, 여정 헤더도 미완료일 때만 true.
 */
export function isJourneyStep8NotStarted(
  journey: ServiceJourneyRes | null | undefined,
): boolean {
  if (!journey) {
    return true;
  }
  // 헤더 완료면 재시작 허용
  if (hasTimestamp(journey.completedAt)) {
    return false;
  }
  // 이미 착용 스텝에 진입했으면 재시작 허용
  if ((journey.currentStepNo ?? 0) >= STEP_NO_WEARING) {
    return false;
  }
  const step8 = (journey.steps ?? []).find(
    (step) => step.stepNo === STEP_NO_WEARING,
  );
  if (hasTimestamp(step8?.startedAt) || hasTimestamp(step8?.completedAt)) {
    return false;
  }
  return true;
}
