import type { ServiceJourneyStepEditMode } from '../../../hooks/serviceJourney/useGetServiceJourney';

type ServiceJourneyStepActionsProps = {
  editMode: ServiceJourneyStepEditMode;
  /** 「수정」 확인 후 true — 「완료 처리」로 초안 커밋 */
  pastStepEditSessionActive?: boolean;
  canOpenForceCompleteModal: boolean;
  onOpenForceCompleteModal: () => void;
  /** 과거 스텝 수정 세션 커밋(로컬→서버) */
  canCommitPastStepEdit?: boolean;
  onCommitPastStepEdit?: () => void;
  /** 수정 세션 취소(초안 폐기) */
  onCancelPastStepEdit?: () => void;
  commitPastStepEditPending?: boolean;
  rollbackRequestPending?: boolean;
  onRollbackRequest?: () => void;
  rollbackPending?: boolean;
  /** 7일 창·HQ 언락 시 「수정」 → 확인 모달 */
  onEditClick?: () => void;
};

/** 아코디언 하단: 완료 처리 / 취소 / 수정 / 본부 롤백 요청 */
export default function ServiceJourneyStepActions({
  editMode,
  pastStepEditSessionActive = false,
  canOpenForceCompleteModal,
  onOpenForceCompleteModal,
  canCommitPastStepEdit = false,
  onCommitPastStepEdit,
  onCancelPastStepEdit,
  commitPastStepEditPending = false,
  rollbackRequestPending = false,
  onRollbackRequest,
  rollbackPending = false,
  onEditClick,
}: ServiceJourneyStepActionsProps) {
  const showEdit =
    (editMode === 'WITHIN_WINDOW' || editMode === 'HQ_UNLOCKED') &&
    !pastStepEditSessionActive;
  const showRollback = editMode === 'LOCKED_NEED_ROLLBACK';
  const showPastCommit = canCommitPastStepEdit;
  const showForceComplete = canOpenForceCompleteModal && !showPastCommit;
  const showCancel = showPastCommit && !!onCancelPastStepEdit;

  if (
    !showEdit &&
    !showRollback &&
    !showForceComplete &&
    !showPastCommit &&
    !showCancel
  ) {
    return null;
  }

  return (
    <div className="step_acd_footer">
      <div className="flex-center-end gap-5px flex-wrap">
        {showRollback && (
          <button
            type="button"
            className="btn btn-outline-danger h-34px btn_xs"
            disabled={rollbackRequestPending || rollbackPending}
            onClick={onRollbackRequest}
          >
            {rollbackRequestPending ? '롤백 요청 대기중' : '본부 롤백 요청'}
          </button>
        )}
        {showEdit && (
          <button
            type="button"
            className="btn btn-outline-primary w-80px h-34px btn_xs"
            onClick={onEditClick}
          >
            수정
          </button>
        )}
        {showCancel && (
          <button
            type="button"
            className="btn btn-light color-4 w-60px h-34px btn_xs"
            disabled={commitPastStepEditPending}
            onClick={onCancelPastStepEdit}
          >
            취소
          </button>
        )}
        {showPastCommit && (
          <button
            type="button"
            className="btn btn-success w-80px h-34px btn_xs"
            disabled={commitPastStepEditPending}
            onClick={onCommitPastStepEdit}
          >
            완료 처리
          </button>
        )}
        {showForceComplete && (
          <button
            type="button"
            className="btn btn-success w-80px h-34px btn_xs"
            disabled={!canOpenForceCompleteModal}
            onClick={onOpenForceCompleteModal}
          >
            완료 처리
          </button>
        )}
      </div>
    </div>
  );
}
