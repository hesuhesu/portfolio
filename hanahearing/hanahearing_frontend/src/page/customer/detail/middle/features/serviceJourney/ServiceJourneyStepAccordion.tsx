import type { ModalStateType } from '../../../../../../common/component/modal/interface';
import type {
  ServiceJourneyChecklistPatchPayload,
  ServiceJourneyStepMemoPayload,
} from '../../../../../../api/customer/serviceJourney';
import type {
  ServiceJourneyItemRes,
  ServiceJourneyRes,
  ServiceJourneyStepRes,
} from '../../hooks/serviceJourney/useGetServiceJourney';
import useServiceJourneyStepAttachmentsMutation from '../../hooks/serviceJourney/useServiceJourneyStepAttachmentsMutation';
import { openServiceJourneyRollbackRequestModal } from '../modal/serviceJourney/view/serviceJourneyModalOpeners';
import { accordionStepDateText } from './view/serviceJourneyPanelView';
import ServiceJourneyChecklistSection from './components/ServiceJourneyChecklistSection';
import ServiceJourneyStepActions from './components/ServiceJourneyStepActions';
import { editModeStatusLabel } from './policy/serviceJourneyStepEditMode';
import useServiceJourneyStepAccordionLogic from './hooks/useServiceJourneyStepAccordionLogic';

type ServiceJourneyStepAccordionProps = {
  viewModel: {
    activeStep: number;
    activeTitle: string;
    activeApiStep: ServiceJourneyStepRes | undefined;
    checklistItems: ServiceJourneyItemRes[];
    journey: ServiceJourneyRes | null | undefined;
    journeyComplete: boolean;
    currentStepNo: number;
    hideAccordionDetailForAnchor: boolean;
    checklistBlockedByAnchor: boolean;
  };
  uiState: {
    isAccordionOpen: boolean;
    accordionStepProgress: boolean;
    accordionStepDone: boolean;
    checklistPending: boolean;
    stepMemoPending: boolean;
  };
  actions: {
    toggleAccordion: () => void;
    goToStep: (stepNo: number) => void;
    handleModal: (state: ModalStateType) => void;
    patchChecklist: (args: {
      stepNo: number;
      payload: ServiceJourneyChecklistPatchPayload;
    }) => void | Promise<unknown>;
    patchStepMemo: (args: {
      stepNo: number;
      payload: ServiceJourneyStepMemoPayload;
    }) => void | Promise<unknown>;
  };
};

// 서비스 여정 아코디언 — 스텝 상세·체크리스트·K-APHAB 모달 분기
export default function ServiceJourneyStepAccordion({
  viewModel,
  uiState,
  actions,
}: ServiceJourneyStepAccordionProps) {
  const {
    activeStep,
    activeTitle,
    activeApiStep,
    checklistItems,
    journey,
    journeyComplete,
    currentStepNo,
    hideAccordionDetailForAnchor,
    checklistBlockedByAnchor,
  } = viewModel;
  const {
    isAccordionOpen,
    accordionStepProgress,
    accordionStepDone,
    checklistPending,
    stepMemoPending,
  } = uiState;
  const {
    toggleAccordion,
    goToStep,
    handleModal,
    patchChecklist,
    patchStepMemo,
  } = actions;
  const { postAttachment, deleteAttachment, isAttachmentPending } =
    useServiceJourneyStepAttachmentsMutation();
  const {
    memoInput,
    setMemoInput,
    onMemoBlur,
    canOpenForceCompleteModal,
    editableStepMemo,
    editableAttachments,
    checklistItemVms,
    onOpenForceCompleteModal,
    resolvedEditMode,
    pastStepEditSessionActive,
    requestPastStepEditSession,
    canCommitPastStepEdit,
    commitPastStepEditPending,
    onCommitPastStepEdit,
    cancelPastStepEdit,
    showForceCompleteReason,
  } = useServiceJourneyStepAccordionLogic({
    activeStep,
    activeTitle,
    activeApiStep,
    checklistItems,
    journey,
    journeyComplete,
    currentStepNo,
    checklistBlockedByAnchor,
    checklistPending,
    stepMemoPending,
    patchChecklist,
    patchStepMemo,
    postAttachment,
    handleModal,
    goToStep,
  });

  return (
    <div
      className={`myaccordion step_acd mt-20px mb-20px ${isAccordionOpen ? 'active' : ''}`}
    >
      <div className="myaccordion_header d-flex align-items-center justify-content-between flex-wrap gap-2">
        <div className="d-flex align-items-center flex-wrap gap-2">
          <p className="step_detail_heading mb-0">
            STEP {activeStep} - {activeTitle}
          </p>
          {editModeStatusLabel(resolvedEditMode) ? (
            <span className="badge text-bg-light border f-12 f-regular">
              {editModeStatusLabel(resolvedEditMode)}
            </span>
          ) : null}
        </div>
        <div className="myaccordion_toolbar">
          <button
            className="btn btn-default p-0 ms-10px"
            type="button"
            onClick={toggleAccordion}
          >
            <img
              className="m-0"
              src={`${process.env.PUBLIC_URL}/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`}
              alt=""
            />
          </button>
        </div>
      </div>
      <div className="myaccordion_content">
        {/* 대표설정 필수 해제(2026-10) — hideAccordionDetailForAnchor 는 항상 false */}
        {hideAccordionDetailForAnchor ? null : (
          <div className="step_top_sec">
            <div className="step_detail">
              <div className="d-flex flex-row align-items-center gap-11px">
                <span
                  className={
                    accordionStepDone
                      ? 'step_status step-done'
                      : accordionStepProgress
                        ? 'step_status step-progress'
                        : 'step_status'
                  }
                >
                  {accordionStepDone
                    ? '완료'
                    : accordionStepProgress
                      ? '진행중'
                      : '대기'}
                </span>
                <span className="step_date">
                  {accordionStepDateText(
                    activeApiStep?.startedAt,
                    activeApiStep?.completedAt,
                  )}
                </span>
              </div>
            </div>
            {showForceCompleteReason && (
              <>
                <p className="step_sub_heading mb-0">필수 항목 미이행 사유</p>
                <div className="step_detail_text mb-10px">
                  {activeApiStep?.forceCompleteReason}
                </div>
                <div className="divider" />
              </>
            )}
            <p className="step_sub_heading">체크리스트</p>
            {/* 퍼블(customer_inquiry8): 체크 한 줄은 ul>li만, 사진첨부 table은 ul 밖 형제 — li는 height:34px 고정이라 테이블을 넣으면 깨짐(common.css) */}
            <div className="d-flex flex-column gap-2">
              {/* 보기 버튼/체크 토글/첨부 블록 조합은 섹션 컴포넌트에서 일괄 렌더링 */}
              <ServiceJourneyChecklistSection
                items={checklistItemVms}
                stepNo={activeStep}
                canEditAttachments={editableAttachments}
                isAttachmentPending={isAttachmentPending}
                onDeleteAttachment={deleteAttachment}
              />
            </div>
            <div className="divider" />
            <p className="step_sub_heading">메모</p>
            <table className="table table-bordered my_table mw-unset m-0">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr className="h-85px">
                  <th>메모</th>
                  <td className="p-5px">
                    {/* 포커스 아웃 시 현재 스텝 메모를 자동 저장 */}
                    <textarea
                      className="form-control h-74px"
                      value={memoInput}
                      onChange={(e) => setMemoInput(e.target.value)}
                      onBlur={onMemoBlur}
                      disabled={!editableStepMemo || stepMemoPending}
                      placeholder="메모를 입력해 주세요."
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
        <ServiceJourneyStepActions
          editMode={resolvedEditMode}
          pastStepEditSessionActive={pastStepEditSessionActive}
          canOpenForceCompleteModal={canOpenForceCompleteModal}
          onOpenForceCompleteModal={onOpenForceCompleteModal}
          canCommitPastStepEdit={canCommitPastStepEdit}
          onCommitPastStepEdit={onCommitPastStepEdit}
          onCancelPastStepEdit={cancelPastStepEdit}
          commitPastStepEditPending={commitPastStepEditPending}
          rollbackRequestPending={!!activeApiStep?.rollbackRequestPending}
          onEditClick={() => {
            if (!isAccordionOpen) {
              toggleAccordion();
            }
            requestPastStepEditSession();
          }}
          onRollbackRequest={() => {
            openServiceJourneyRollbackRequestModal(handleModal, {
              stepNo: activeStep,
              stepTitle: activeTitle,
              customerId: journey?.customerId ?? 0,
            });
          }}
        />
      </div>
    </div>
  );
}
