import type { ServiceJourneyItemRes } from '../../../hooks/serviceJourney/useGetServiceJourney';

/** GET latestAiFailReason 이 비어 있지 않으면 최신 판정이 실패인 항목이다. */
export function hasStoredAiFailReason(item: ServiceJourneyItemRes): boolean {
  return Boolean(item.latestAiFailReason && item.latestAiFailReason.trim());
}

/**
 * AI 미체크 사유 툴팁을 열지 여부.
 * 스텝·라벨 allowlist 없이, 사유가 있고 아직 미체크인 모든 항목에 동일 UI를 연다.
 * 체크했다가 해제하면 isChecked=false 가 되므로 사유가 다시 보인다.
 */
export function canShowAiFailReason(item: ServiceJourneyItemRes): boolean {
  return item.isChecked === false && hasStoredAiFailReason(item);
}
