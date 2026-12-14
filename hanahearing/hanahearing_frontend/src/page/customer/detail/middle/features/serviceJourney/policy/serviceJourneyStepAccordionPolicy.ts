import type { ServiceJourneyStepEditMode } from '../../../hooks/serviceJourney/useGetServiceJourney';

type JourneyStepEditBase = {
  journeyExists: boolean;
  journeyComplete: boolean;
  isCurrentStep: boolean;
  checklistBlockedByAnchor: boolean;
  /** BE editMode — 없으면 현재 스텝만 허용(레거시) */
  editMode?: ServiceJourneyStepEditMode | string | null;
  /**
   * 7일 창·본부 언락은 「수정」 확인 후 true.
   * CURRENT 는 항상 true로 두면 된다. 미전달 시 기존처럼 editMode만으로 판정.
   */
  pastStepEditSessionActive?: boolean;
};

type ChecklistToggleUiPolicyInput = JourneyStepEditBase & {
  checklistPending: boolean;
  isSurveyItem: boolean;
  isAutoOnlyItem: boolean;
};

type ChecklistToggleActionPolicyInput = JourneyStepEditBase & {
  isSurveyItem: boolean;
  isAutoOnlyItem: boolean;
};

type MemoSavePolicyInput = {
  canEditStepMemo: boolean;
  stepMemoPending: boolean;
  memoInput: string;
  prevMemo: string;
  /** 과거 스텝 수정 세션 중에는 blur 저장 금지 */
  deferSaveUntilCommit?: boolean;
};

/** 현재·7일 창·본부 언락만 체크리스트 수정 가능. 이후 스텝은 각자 editMode 유지. */
export function isStepChecklistEditable(editMode?: string | null): boolean {
  return (
    editMode === 'CURRENT' ||
    editMode === 'WITHIN_WINDOW' ||
    editMode === 'HQ_UNLOCKED'
  );
}

export function isPastStepReeditMode(editMode?: string | null): boolean {
  return editMode === 'WITHIN_WINDOW' || editMode === 'HQ_UNLOCKED';
}

export function needsRollbackRequest(editMode?: string | null): boolean {
  return editMode === 'LOCKED_NEED_ROLLBACK';
}

function canEditStepBase({
  journeyExists,
  journeyComplete,
  isCurrentStep,
  checklistBlockedByAnchor,
  editMode,
  pastStepEditSessionActive,
}: JourneyStepEditBase): boolean {
  if (!journeyExists || checklistBlockedByAnchor) {
    return false;
  }
  if (editMode != null && String(editMode).trim() !== '') {
    if (!isStepChecklistEditable(editMode)) {
      return false;
    }
    // 과거 스텝 재수정은 「수정」 확인 세션이 열린 뒤에만 쓰기 허용
    if (isPastStepReeditMode(editMode) && pastStepEditSessionActive === false) {
      return false;
    }
    return true;
  }
  return !journeyComplete && isCurrentStep;
}

// 아코디언의 체크박스 UI 활성화 조건(비활성화의 반대)
export function canToggleChecklistItemUi({
  journeyExists,
  journeyComplete,
  isCurrentStep,
  checklistPending,
  isSurveyItem,
  isAutoOnlyItem,
  checklistBlockedByAnchor,
  editMode,
  pastStepEditSessionActive,
}: ChecklistToggleUiPolicyInput): boolean {
  if (
    !canEditStepBase({
      journeyExists,
      journeyComplete,
      isCurrentStep,
      checklistBlockedByAnchor,
      editMode,
      pastStepEditSessionActive,
    }) ||
    checklistPending ||
    isSurveyItem
  ) {
    return false;
  }
  // 과거 스텝 수정 세션: AUTO 항목도 로컬에서 풀고 체크 가능
  if (isPastStepReeditMode(editMode) && pastStepEditSessionActive) {
    return true;
  }
  return !isAutoOnlyItem;
}

// 체크박스 onChange 가드
export function canSubmitChecklistToggle({
  journeyExists,
  journeyComplete,
  isCurrentStep,
  isSurveyItem,
  isAutoOnlyItem,
  editMode,
  pastStepEditSessionActive,
}: ChecklistToggleActionPolicyInput): boolean {
  if (
    !canEditStepBase({
      journeyExists,
      journeyComplete,
      isCurrentStep,
      checklistBlockedByAnchor: false,
      editMode,
      pastStepEditSessionActive,
    }) ||
    isSurveyItem
  ) {
    return false;
  }
  if (isPastStepReeditMode(editMode) && pastStepEditSessionActive) {
    return true;
  }
  return !isAutoOnlyItem;
}

// 설문형 항목은 체크 대신 모달 진입만 허용(과거 스텝은 수정 세션 후)
export function canOpenSurveyModal({
  journeyExists,
  journeyComplete,
  isCurrentStep,
  isSurveyItem,
  editMode,
  pastStepEditSessionActive,
}: ChecklistToggleActionPolicyInput): boolean {
  if (!journeyExists || !isSurveyItem) {
    return false;
  }
  return canEditStepBase({
    journeyExists,
    journeyComplete,
    isCurrentStep,
    checklistBlockedByAnchor: false,
    editMode,
    pastStepEditSessionActive,
  });
}

/**
 * 현재 진행 스텝 강제완료(사유) — 필수·선택 미체크가 있어도 사유 입력 후 다음 스텝으로 전진.
 * 과거 스텝 「완료 처리」(초안 커밋)와 별개. 전부 체크면 자동 완료 경로라 버튼 불필요.
 */
export function canOpenForceComplete({
  journeyExists,
  journeyComplete,
  isCurrentStep,
  checklistBlockedByAnchor,
  checklistPending,
  editMode,
  pastStepEditSessionActive,
  hasUncheckedChecklistItems,
}: JourneyStepEditBase & {
  checklistPending: boolean;
  hasUncheckedChecklistItems: boolean;
}): boolean {
  // 과거 재수정·미래 스텝에서는 강제완료(사유) 불가 — 현재 진행 스텝만
  if (isPastStepReeditMode(editMode) || !isCurrentStep) {
    return false;
  }
  return (
    canEditStepBase({
      journeyExists,
      journeyComplete,
      isCurrentStep,
      checklistBlockedByAnchor,
      editMode,
      pastStepEditSessionActive,
    }) &&
    !checklistPending &&
    hasUncheckedChecklistItems
  );
}

/** 과거 스텝 수정 세션 중 「완료 처리」(로컬 초안 커밋) 노출 */
export function canCommitPastStepEdit({
  editMode,
  pastStepEditSessionActive,
  checklistPending,
}: {
  editMode?: string | null;
  pastStepEditSessionActive?: boolean;
  checklistPending: boolean;
}): boolean {
  return (
    isPastStepReeditMode(editMode) &&
    pastStepEditSessionActive === true &&
    !checklistPending
  );
}

// 첨부 편집 — 과거 수정 세션에서는 즉시 업로드되므로 세션 중 비활성(완료 처리 후 가능)
export function canEditAttachments({
  journeyExists,
  journeyComplete,
  isCurrentStep,
  checklistBlockedByAnchor,
  editMode,
  pastStepEditSessionActive,
}: JourneyStepEditBase): boolean {
  if (isPastStepReeditMode(editMode) && pastStepEditSessionActive) {
    return false;
  }
  return canEditStepBase({
    journeyExists,
    journeyComplete,
    isCurrentStep,
    checklistBlockedByAnchor,
    editMode,
    pastStepEditSessionActive,
  });
}

// 메모 편집 가능 정책(과거는 수정 세션 중에만)
export function canEditStepMemo({
  journeyExists,
  checklistBlockedByAnchor,
  editMode,
  isCurrentStep,
  journeyComplete,
  pastStepEditSessionActive,
}: JourneyStepEditBase): boolean {
  if (!journeyExists || checklistBlockedByAnchor) {
    return false;
  }
  if (editMode != null && String(editMode).trim() !== '') {
    if (!isStepChecklistEditable(editMode)) {
      return false;
    }
    if (isPastStepReeditMode(editMode) && pastStepEditSessionActive === false) {
      return false;
    }
    return true;
  }
  return !journeyComplete && isCurrentStep;
}

// blur 저장 조건 — 과거 수정 세션은 「완료 처리」에서만 저장
export function canSaveStepMemo({
  canEditStepMemo,
  stepMemoPending,
  memoInput,
  prevMemo,
  deferSaveUntilCommit,
}: MemoSavePolicyInput): boolean {
  if (!canEditStepMemo || stepMemoPending || deferSaveUntilCommit) {
    return false;
  }
  return memoInput !== prevMemo;
}
