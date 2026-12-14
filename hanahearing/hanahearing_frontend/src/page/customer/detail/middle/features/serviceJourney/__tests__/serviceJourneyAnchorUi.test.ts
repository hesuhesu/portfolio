import {
  anchorsSatisfiedForStep,
  ANCHOR_EXPERIENCE_REQUIRED_FROM_STEP,
  ANCHOR_POLICY_FROM_STEP,
  deriveJourneyAnchorUi,
  SALE_OR_EXPERIENCE_ANCHOR_STEP,
} from '../policy/serviceJourneyAnchorUi';
import type { ServiceJourneyRes } from '../../../hooks/serviceJourney/useGetServiceJourney';

const baseJourney = (): ServiceJourneyRes => ({
  serviceJourneyId: 1,
  customerId: 1,
  saleId: null,
  experienceId: null,
  currentStepNo: 6,
  completedAt: null,
  steps: [],
});

describe('anchorsSatisfiedForStep', () => {
  test('앵커 필수 해제 — 모든 스텝에서 항상 충족', () => {
    expect(anchorsSatisfiedForStep(5, false, false)).toBe(true);
    expect(anchorsSatisfiedForStep(6, false, false)).toBe(true);
    expect(
      anchorsSatisfiedForStep(SALE_OR_EXPERIENCE_ANCHOR_STEP, false, false),
    ).toBe(true);
    expect(anchorsSatisfiedForStep(8, false, true)).toBe(true);
    expect(anchorsSatisfiedForStep(12, false, false)).toBe(true);
  });
});

describe('deriveJourneyAnchorUi', () => {
  test('대표 미선택·진행 중이어도 경고·차단 없음', () => {
    const j = {
      ...baseJourney(),
      currentStepNo: ANCHOR_EXPERIENCE_REQUIRED_FROM_STEP,
    };
    const d = deriveJourneyAnchorUi(
      j,
      false,
      ANCHOR_POLICY_FROM_STEP,
      ANCHOR_EXPERIENCE_REQUIRED_FROM_STEP,
    );
    expect(d.showHeaderAnchorWarning).toBe(false);
    expect(d.hideAccordionDetailForAnchor).toBe(false);
    expect(d.checklistBlockedByAnchor).toBe(false);
  });

  test('스텝 7·체험·판매 둘 다 없어도 체크리스트 차단 없음', () => {
    const j = {
      ...baseJourney(),
      currentStepNo: SALE_OR_EXPERIENCE_ANCHOR_STEP,
    };
    const d = deriveJourneyAnchorUi(
      j,
      false,
      SALE_OR_EXPERIENCE_ANCHOR_STEP,
      SALE_OR_EXPERIENCE_ANCHOR_STEP,
    );
    expect(d.checklistBlockedByAnchor).toBe(false);
  });
});
