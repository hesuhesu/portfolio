import {
  canCommitPastStepEdit,
  canOpenForceComplete,
} from '../policy/serviceJourneyStepAccordionPolicy';

describe('canOpenForceComplete — 필수 미체크 시 사유 강제완료', () => {
  const base = {
    journeyExists: true,
    journeyComplete: false,
    isCurrentStep: true,
    checklistBlockedByAnchor: false,
    checklistPending: false,
    editMode: 'CURRENT' as const,
    pastStepEditSessionActive: false,
  };

  test('현재 스텝 + 미체크 있으면 강제완료(사유) 가능', () => {
    expect(
      canOpenForceComplete({
        ...base,
        hasUncheckedChecklistItems: true,
      }),
    ).toBe(true);
  });

  test('전부 체크되면 강제완료 버튼 불필요(자동 완료 경로)', () => {
    expect(
      canOpenForceComplete({
        ...base,
        hasUncheckedChecklistItems: false,
      }),
    ).toBe(false);
  });

  test('과거 스텝 재수정 모드에서는 강제완료 불가', () => {
    expect(
      canOpenForceComplete({
        ...base,
        isCurrentStep: false,
        editMode: 'WITHIN_WINDOW',
        pastStepEditSessionActive: true,
        hasUncheckedChecklistItems: true,
      }),
    ).toBe(false);
  });

  test('현재 스텝이 아니면 강제완료 불가', () => {
    expect(
      canOpenForceComplete({
        ...base,
        isCurrentStep: false,
        editMode: 'LOCKED',
        hasUncheckedChecklistItems: true,
      }),
    ).toBe(false);
  });
});

describe('canCommitPastStepEdit', () => {
  test('과거 수정 세션 중에는 초안 커밋 완료 처리 가능', () => {
    expect(
      canCommitPastStepEdit({
        editMode: 'HQ_UNLOCKED',
        pastStepEditSessionActive: true,
        checklistPending: false,
      }),
    ).toBe(true);
  });
});
