import type { ServiceJourneyRes } from '../../../hooks/serviceJourney/useGetServiceJourney';

/**
 * 구정책 상수(안내·테스트 호환용).
 * 2026-10: 스텝6+ 체험 대표 필수 해제 — 앵커는 문맥용이며 UI/체크를 막지 않음.
 */
export const ANCHOR_POLICY_FROM_STEP = 7 as const;
export const ANCHOR_EXPERIENCE_REQUIRED_FROM_STEP = 8 as const;
export const SALE_OR_EXPERIENCE_ANCHOR_STEP = 7 as const;

/** 항상 충족 — 대표설정 미선택이어도 체크리스트 진행 가능 */
export function anchorsSatisfiedForStep(
  _stepNo: number,
  _hasExperienceAnchor: boolean,
  _hasSaleAnchor: boolean,
): boolean {
  return true;
}

export type JourneyAnchorUiDerived = {
  hasExperienceAnchor: boolean;
  hasSaleAnchor: boolean;
  /** 헤더 보조 경고(빨간 문구) — 앵커 필수 해제 후 미사용 */
  showHeaderAnchorWarning: boolean;
  /** 아코디언에서 상세·수정 숨기고 경고만 — 미사용 */
  hideAccordionDetailForAnchor: boolean;
  /** 현재 스텝 체크리스트 PATCH 차단 — 미사용 */
  checklistBlockedByAnchor: boolean;
};

/** GET journey + 스텝 상태로 앵커 관련 UI 플래그 일괄 계산 */
export function deriveJourneyAnchorUi(
  journey: ServiceJourneyRes | null | undefined,
  _journeyComplete: boolean,
  _currentStepNo: number,
  _activeStep: number | null,
): JourneyAnchorUiDerived {
  const hasExperienceAnchor = journey != null && journey.experienceId != null;
  const hasSaleAnchor = journey != null && journey.saleId != null;

  return {
    hasExperienceAnchor,
    hasSaleAnchor,
    showHeaderAnchorWarning: false,
    hideAccordionDetailForAnchor: false,
    checklistBlockedByAnchor: false,
  };
}
