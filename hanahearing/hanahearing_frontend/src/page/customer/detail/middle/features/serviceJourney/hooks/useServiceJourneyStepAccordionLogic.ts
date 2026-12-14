import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type MouseEvent,
} from 'react';
import { useParams } from 'react-router-dom';
import {
  K_APHAB_FORM_A_ITEM_LABEL,
  isKaphabFormAChecklistHiddenOnStep2,
} from '../../../../../../../api/customer/kAphabFormA';
import {
  BENEFIT_PROFILE_PDF_LAYOUT_KAPHAB_ONLY,
  BENEFIT_PROFILE_PDF_LAYOUT_STEP8_BUNDLE,
  K_APHAB_BENEFIT_PROFILE_ITEM_LABEL,
} from '../../../../../../../api/customer/kAphabBenefitProfile';
import { K_IOI_HA_ITEM_LABEL } from '../../../../../../../api/customer/kIoiHa';
import { TOTAL_JOURNEY_STEPS } from '../model/serviceJourneyStepMeta';
import { JOURNEY_RULE_FILE_MIN_COUNT } from '../view/serviceJourneyAttachmentView';
import {
  canCommitPastStepEdit as canCommitPastStepEditPolicy,
  canEditAttachments,
  canEditStepMemo,
  canOpenForceComplete,
  canOpenSurveyModal,
  canSaveStepMemo,
  canSubmitChecklistToggle,
  canToggleChecklistItemUi,
  isPastStepReeditMode,
} from '../policy/serviceJourneyStepAccordionPolicy';
import { resolveStepEditMode } from '../policy/serviceJourneyStepEditMode';
import type {
  ServiceJourneyChecklistPatchPayload,
  ServiceJourneyStepMemoPayload,
} from '../../../../../../../api/customer/serviceJourney';
import type {
  ServiceJourneyItemRes,
  ServiceJourneyRes,
  ServiceJourneyStepRes,
} from '../../../hooks/serviceJourney/useGetServiceJourney';
import { useCustomerDetailCommonData } from '../../../../features/CustomerDetailCommonDataProvider';
import useGetCustomerMiddleCard from '../../../hooks/useGetCustomerMiddleCard';
import { resolveStep7DocsPreviewSales } from '../view/resolveStep7DocsPreviewSales';
import {
  openServiceJourneyForceCompleteModal,
  openServiceJourneyKIoiHaModal,
  openServiceJourneyKIoiHaPdfPreviewModal,
  openServiceJourneyKAphabBenefitProfileModal,
  openServiceJourneyKAphabBenefitProfilePdfPreviewModal,
  openServiceJourneyKAphabPdfPreviewModal,
  openServiceJourneyKAphabModal,
  openServiceJourneyStep7DocsPreviewModal,
} from '../../modal/serviceJourney/view/serviceJourneyModalOpeners';
import type { ModalStateType } from '../../../../../../../common/component/modal/interface';
import usePatchServiceJourneyForceComplete from '../../../hooks/serviceJourney/usePatchServiceJourneyForceComplete';

type AccordionLogicArgs = {
  activeStep: number;
  activeTitle: string;
  activeApiStep: ServiceJourneyStepRes | undefined;
  checklistItems: ServiceJourneyItemRes[];
  journey: ServiceJourneyRes | null | undefined;
  journeyComplete: boolean;
  currentStepNo: number;
  checklistBlockedByAnchor: boolean;
  checklistPending: boolean;
  stepMemoPending: boolean;
  patchChecklist: (args: {
    stepNo: number;
    payload: ServiceJourneyChecklistPatchPayload;
  }) => void | Promise<unknown>;
  patchStepMemo: (args: {
    stepNo: number;
    payload: ServiceJourneyStepMemoPayload;
  }) => void | Promise<unknown>;
  postAttachment: (args: {
    stepNo: number;
    templateItemId: number;
    file: File;
  }) => void;
  handleModal: (state: ModalStateType) => void;
  goToStep: (stepNo: number) => void;
};

export type ServiceJourneySurveyType =
  | 'KAPHAB_FORM_A'
  | 'KAPHAB_POST_PENDING'
  | 'KAPHAB_BENEFIT_PROFILE'
  | 'KIOI_HA'
  | null;

export type ServiceJourneyChecklistItemVm = {
  item: ServiceJourneyItemRes;
  isFileRule: boolean;
  fileInputId: string;
  itemAttachments: NonNullable<ServiceJourneyStepRes['attachments']>;
  checklistToggleEnabled: boolean;
  kaphabModalEnabled: boolean;
  onOpenKaphabModal: (e: MouseEvent<HTMLLabelElement>) => void;
  surveyType: ServiceJourneySurveyType;
  showPreviewButton: boolean;
  previewButtonLabel?: string;
  previewButtonClassName?: string;
  previewEnabled: boolean;
  previewDisabledReason?: string;
  onOpenPreview: (e: MouseEvent<HTMLButtonElement>) => void;
  onToggleChecklist: (checked: boolean) => void;
  onPickFile: (file: File) => void;
};

const JOURNEY_RULE_STEP7_DOCS_DELIVERED = 'STEP7_DOCS_DELIVERED_BY_CONTEXT';

const K_APHAB_POST_ITEM_LABEL = 'K-APHAB post (보청기 사용 시)';

// 설문형 체크리스트 항목을 식별해 보기 버튼/활성 정책에 사용한다.
function resolveSurveyType(
  item: ServiceJourneyItemRes,
): ServiceJourneySurveyType {
  if (item.itemLabel === K_APHAB_FORM_A_ITEM_LABEL) {
    return 'KAPHAB_FORM_A';
  }
  if (item.itemLabel === K_APHAB_POST_ITEM_LABEL) {
    return 'KAPHAB_POST_PENDING';
  }
  if (item.itemLabel === K_IOI_HA_ITEM_LABEL) {
    return 'KIOI_HA';
  }
  if (item.itemLabel === K_APHAB_BENEFIT_PROFILE_ITEM_LABEL) {
    return 'KAPHAB_BENEFIT_PROFILE';
  }
  return null;
}

// 아코디언의 정책 계산/핸들러 생성을 훅으로 모아 UI 컴포넌트를 단순화한다.
export default function useServiceJourneyStepAccordionLogic({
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
}: AccordionLogicArgs) {
  const { id: customerIdParam } = useParams();
  const resolvedCustomerId = Number(
    journey?.customerId ?? customerIdParam ?? 0,
  );
  // 대표설정 제거 후에도 판매카드가 있으면 문서 미리보기/출력이 가능해야 함
  const { commonData } = useCustomerDetailCommonData();
  const { data: middleCards } = useGetCustomerMiddleCard(commonData);
  const step7DocsTargets = useMemo(
    () =>
      resolveStep7DocsPreviewSales({
        journey,
        middleCards,
      }),
    [journey, middleCards],
  );
  const { mutateAsync: patchForceCompleteAsync } =
    usePatchServiceJourneyForceComplete(resolvedCustomerId);
  const [memoInput, setMemoInput] = useState('');
  /** 7일 창·본부 언락: 「수정」 후 로컬 초안 → 「완료 처리」 시 일괄 저장 */
  const [pastStepEditSessionActive, setPastStepEditSessionActive] =
    useState(false);
  const [draftCheckedByItemId, setDraftCheckedByItemId] = useState<
    Record<number, boolean>
  >({});
  const [commitPastStepEditPending, setCommitPastStepEditPending] =
    useState(false);

  useEffect(() => {
    if (pastStepEditSessionActive) {
      return;
    }
    setMemoInput(activeApiStep?.stepMemo ?? '');
  }, [
    activeApiStep?.journeyStepId,
    activeApiStep?.stepMemo,
    pastStepEditSessionActive,
  ]);

  const resolvedEditMode = useMemo(
    () =>
      resolveStepEditMode({
        step: activeApiStep,
        stepNo: activeStep,
        currentStepNo,
        journeyComplete,
      }),
    [activeApiStep, activeStep, currentStepNo, journeyComplete],
  );

  // 스텝 이동 시에만 수정 세션·초안 초기화
  // (resolvedEditMode를 deps에 넣으면 refetch 때 세션이 풀리며 체크가 서버값으로 되돌아감)
  useEffect(() => {
    setPastStepEditSessionActive(false);
    setDraftCheckedByItemId({});
  }, [activeStep]);

  const policyBase = useMemo(
    () => ({
      journeyExists: journey != null,
      journeyComplete,
      isCurrentStep: activeStep === currentStepNo,
      checklistBlockedByAnchor,
      editMode: resolvedEditMode,
      pastStepEditSessionActive,
    }),
    [
      resolvedEditMode,
      activeStep,
      checklistBlockedByAnchor,
      currentStepNo,
      journey,
      journeyComplete,
      pastStepEditSessionActive,
    ],
  );

  const resolveItemChecked = useCallback(
    (item: ServiceJourneyItemRes) =>
      pastStepEditSessionActive
        ? (draftCheckedByItemId[item.journeyStepItemId] ?? item.isChecked)
        : item.isChecked,
    [pastStepEditSessionActive, draftCheckedByItemId],
  );

  /**
   * 강제완료(사유) 노출용 — BE `countUncheckedJourneyStepItems`와 동일하게
   * UI에서 숨긴 항목(예: 스텝2 Form A)도 미체크로 본다. 숨기면 버튼이 안 떠 강제 진행이 막힘.
   */
  const hasUncheckedChecklistItems = useMemo(
    () => checklistItems.some((item) => !resolveItemChecked(item)),
    [checklistItems, resolveItemChecked],
  );

  /** 필수(*) 미체크 — 사유 모달 강제 경로 */
  const hasUncheckedRequiredItems = useMemo(
    () =>
      checklistItems.some(
        (item) => !!item.requiredYn && !resolveItemChecked(item),
      ),
    [checklistItems, resolveItemChecked],
  );

  const canOpenForceCompleteModal = canOpenForceComplete({
    ...policyBase,
    checklistPending,
    hasUncheckedChecklistItems,
  });
  const canCommitPastStepEdit = canCommitPastStepEditPolicy({
    editMode: resolvedEditMode,
    pastStepEditSessionActive,
    checklistPending: checklistPending || commitPastStepEditPending,
  });
  const editableStepMemo = canEditStepMemo(policyBase);
  const editableAttachments = canEditAttachments(policyBase);
  /** 전부 체크된 뒤에도 남은 강제완료 사유는 표시하지 않음 */
  const showForceCompleteReason =
    !!activeApiStep?.forceCompleteReason?.trim() && hasUncheckedRequiredItems;

  const checklistItemVms = useMemo<ServiceJourneyChecklistItemVm[]>(() => {
    const visibleItems = checklistItems.filter(
      (item) =>
        !isKaphabFormAChecklistHiddenOnStep2(activeStep, item.itemLabel),
    );
    return visibleItems.map((item) => {
      const surveyType = resolveSurveyType(item);
      const isSurveyItem = surveyType != null;
      const isStep7DocsItem =
        item.ruleType === JOURNEY_RULE_STEP7_DOCS_DELIVERED;
      // 여정 docsPreview* + 미들카드 sale 폴백(대표설정 무관)
      const docsPreviewSaleId = step7DocsTargets.docsPreviewSaleId;
      const docsPreviewSales = step7DocsTargets.docsPreviewSales;
      const hasDocsPreviewTarget = docsPreviewSales.length > 0;
      // 설문형·스텝7 전달 항목에 미리보기/출력 버튼 노출
      const showPreviewButton = surveyType != null || isStep7DocsItem;
      const previewButtonLabel = isStep7DocsItem ? '문서 출력' : '보기';
      // 테두리·톤으로 체크리스트 텍스트와 구분 (스텝7 출력은 조금 더 강조)
      const previewButtonClassName = isStep7DocsItem
        ? 'btn btn-outline-primary btn_xs px-12px f-semibold'
        : 'btn btn-outline-primary btn_xs px-10px';
      const surveyPreviewEnabled =
        surveyType === 'KAPHAB_FORM_A' ||
        surveyType === 'KIOI_HA' ||
        surveyType === 'KAPHAB_BENEFIT_PROFILE' ||
        surveyType === 'KAPHAB_POST_PENDING';
      const previewEnabled = isStep7DocsItem
        ? hasDocsPreviewTarget
        : surveyPreviewEnabled;
      const previewDisabledReason = isStep7DocsItem
        ? hasDocsPreviewTarget
          ? undefined
          : '판매 카드가 없습니다'
        : previewEnabled
          ? undefined
          : 'PDF/API 준비중';
      // 템플릿 수동 허용 플래그를 기준으로 자동 항목 체크 토글을 막는다.
      const isAutoOnlyItem = item.allowManualYn === false;
      const isFileRule = item.ruleType === JOURNEY_RULE_FILE_MIN_COUNT;
      const itemAttachments =
        activeApiStep?.attachments?.filter(
          (attachment) => attachment.templateItemId === item.templateItemId,
        ) ?? [];
      const fileInputId = `sj-att-${activeStep}-${item.templateItemId}`;
      // 수정 세션 중에는 로컬 초안이 단일 소스(서버 refetch/reconcile에 덮어쓰지 않음)
      const displayItem: ServiceJourneyItemRes = pastStepEditSessionActive
        ? {
            ...item,
            isChecked:
              draftCheckedByItemId[item.journeyStepItemId] ?? item.isChecked,
          }
        : item;

      const checklistToggleEnabled = canToggleChecklistItemUi({
        ...policyBase,
        checklistPending: checklistPending || commitPastStepEditPending,
        isSurveyItem,
        isAutoOnlyItem,
      });
      const kaphabModalEnabled = canOpenSurveyModal({
        ...policyBase,
        isSurveyItem,
        isAutoOnlyItem,
      });

      return {
        item: displayItem,
        isFileRule,
        fileInputId,
        itemAttachments,
        checklistToggleEnabled,
        kaphabModalEnabled,
        onOpenKaphabModal: (e) => {
          e.preventDefault();
          // 설문 타입별 모달 오프너로 분기해 호출부 중복을 제거한다.
          if (surveyType === 'KAPHAB_FORM_A') {
            openServiceJourneyKAphabModal(
              handleModal,
              journey?.customerId ?? 0,
            );
            return;
          }
          if (surveyType === 'KIOI_HA') {
            openServiceJourneyKIoiHaModal(
              handleModal,
              journey?.customerId ?? 0,
            );
            return;
          }
          if (surveyType === 'KAPHAB_BENEFIT_PROFILE') {
            openServiceJourneyKAphabBenefitProfileModal(
              handleModal,
              journey?.customerId ?? 0,
              { mode: 'step8' },
            );
            return;
          }
          if (surveyType === 'KAPHAB_POST_PENDING') {
            openServiceJourneyKAphabBenefitProfileModal(
              handleModal,
              journey?.customerId ?? 0,
              { mode: 'step11' },
            );
          }
        },
        surveyType,
        showPreviewButton,
        previewButtonLabel,
        previewButtonClassName,
        previewEnabled,
        previewDisabledReason,
        onOpenPreview: (e) => {
          e.preventDefault();
          if (!previewEnabled) {
            return;
          }
          if (isStep7DocsItem) {
            openServiceJourneyStep7DocsPreviewModal(handleModal, {
              docsPreviewSaleId,
              docsPreviewSales,
            });
            return;
          }
          if (surveyType === 'KAPHAB_FORM_A') {
            openServiceJourneyKAphabPdfPreviewModal(
              handleModal,
              journey?.customerId ?? 0,
            );
            return;
          }
          if (surveyType === 'KIOI_HA') {
            openServiceJourneyKIoiHaPdfPreviewModal(
              handleModal,
              journey?.customerId ?? 0,
            );
            return;
          }
          if (surveyType === 'KAPHAB_BENEFIT_PROFILE') {
            openServiceJourneyKAphabBenefitProfilePdfPreviewModal(
              handleModal,
              journey?.customerId ?? 0,
              { pdfLayout: BENEFIT_PROFILE_PDF_LAYOUT_STEP8_BUNDLE },
            );
            return;
          }
          if (surveyType === 'KAPHAB_POST_PENDING') {
            openServiceJourneyKAphabBenefitProfilePdfPreviewModal(
              handleModal,
              journey?.customerId ?? 0,
              { pdfLayout: BENEFIT_PROFILE_PDF_LAYOUT_KAPHAB_ONLY },
            );
          }
        },
        onToggleChecklist: (checked) => {
          const canSubmit = canSubmitChecklistToggle({
            ...policyBase,
            isSurveyItem,
            isAutoOnlyItem,
          });
          if (!canSubmit) {
            return;
          }

          // 과거 스텝 수정 세션: 로컬 초안만 변경(즉시 PATCH 금지)
          if (
            isPastStepReeditMode(resolvedEditMode) &&
            pastStepEditSessionActive
          ) {
            setDraftCheckedByItemId((prev) => ({
              ...prev,
              [item.journeyStepItemId]: checked,
            }));
            return;
          }

          // 현재 스텝: 즉시 저장(응답 캐시 반영, reconcile refetch로 되돌리지 않음)
          void patchChecklist({
            stepNo: activeStep,
            payload: {
              items: [
                {
                  journeyStepItemId: item.journeyStepItemId,
                  checked,
                },
              ],
            },
          });
        },
        onPickFile: (file) => {
          postAttachment({
            stepNo: activeStep,
            templateItemId: item.templateItemId,
            file,
          });
        },
      };
    });
  }, [
    checklistItems,
    activeApiStep?.attachments,
    activeStep,
    policyBase,
    checklistPending,
    commitPastStepEditPending,
    handleModal,
    journey?.customerId,
    step7DocsTargets,
    patchChecklist,
    postAttachment,
    pastStepEditSessionActive,
    draftCheckedByItemId,
    resolvedEditMode,
  ]);

  const requestPastStepEditSession = useCallback(() => {
    if (!isPastStepReeditMode(resolvedEditMode)) {
      return;
    }
    if (pastStepEditSessionActive) {
      return;
    }
    const nextDraft: Record<number, boolean> = {};
    checklistItems.forEach((item) => {
      nextDraft[item.journeyStepItemId] = item.isChecked;
    });
    setDraftCheckedByItemId(nextDraft);
    setMemoInput(activeApiStep?.stepMemo ?? '');
    setPastStepEditSessionActive(true);
  }, [
    activeApiStep?.stepMemo,
    checklistItems,
    pastStepEditSessionActive,
    resolvedEditMode,
  ]);

  /** 수정 세션 취소 — 로컬 초안 폐기, 서버 표시값으로 복귀 */
  const cancelPastStepEdit = useCallback(() => {
    if (!pastStepEditSessionActive) {
      return;
    }
    setDraftCheckedByItemId({});
    setMemoInput(activeApiStep?.stepMemo ?? '');
    setPastStepEditSessionActive(false);
  }, [activeApiStep?.stepMemo, pastStepEditSessionActive]);

  const commitPastStepEdit = useCallback(async () => {
    setCommitPastStepEditPending(true);
    try {
      const items = checklistItems.map((item) => ({
        journeyStepItemId: item.journeyStepItemId,
        checked: draftCheckedByItemId[item.journeyStepItemId] ?? item.isChecked,
      }));
      await patchChecklist({
        stepNo: activeStep,
        payload: { items },
      });
      const prevMemo = activeApiStep?.stepMemo ?? '';
      if (memoInput !== prevMemo) {
        await patchStepMemo({
          stepNo: activeStep,
          payload: { memo: memoInput },
        });
      }
      setPastStepEditSessionActive(false);
      setDraftCheckedByItemId({});
      if (activeStep < TOTAL_JOURNEY_STEPS) {
        goToStep(activeStep + 1);
      }
    } catch {
      // checklist/memo mutation onError에서 안내
    } finally {
      setCommitPastStepEditPending(false);
    }
  }, [
    checklistItems,
    draftCheckedByItemId,
    patchChecklist,
    activeStep,
    activeApiStep?.stepMemo,
    memoInput,
    patchStepMemo,
    goToStep,
  ]);

  const onCommitPastStepEdit = useCallback(() => {
    if (!canCommitPastStepEdit) {
      return;
    }
    // 필수 미체크가 있으면 단순 확인이 아니라 사유 강제완료 모달
    if (hasUncheckedRequiredItems) {
      if (resolvedCustomerId <= 0) {
        return;
      }
      openServiceJourneyForceCompleteModal(handleModal, {
        activeStep,
        activeTitle,
        stepNo: activeStep,
        customerId: resolvedCustomerId,
        submitReason: async (reason: string) => {
          const items = checklistItems.map((item) => ({
            journeyStepItemId: item.journeyStepItemId,
            checked:
              draftCheckedByItemId[item.journeyStepItemId] ?? item.isChecked,
          }));
          await patchChecklist({
            stepNo: activeStep,
            payload: { items },
          });
          const prevMemo = activeApiStep?.stepMemo ?? '';
          if (memoInput !== prevMemo) {
            await patchStepMemo({
              stepNo: activeStep,
              payload: { memo: memoInput },
            });
          }
          await patchForceCompleteAsync({
            stepNo: activeStep,
            payload: { reason },
          });
        },
        onAfterComplete: (completedStepNo) => {
          setPastStepEditSessionActive(false);
          setDraftCheckedByItemId({});
          if (completedStepNo < TOTAL_JOURNEY_STEPS) {
            goToStep(completedStepNo + 1);
          }
        },
      });
      return;
    }
    const nextHint =
      activeStep < TOTAL_JOURNEY_STEPS
        ? `저장 후 ${activeStep + 1}단계로 이동합니다.`
        : '저장합니다.';
    handleModal({
      isOpen: true,
      type: 'warning',
      title: '완료 처리',
      contents: `${activeStep}단계 수정 내용을 저장할까요? ${nextHint}`,
      callback: () => commitPastStepEdit(),
    });
  }, [
    canCommitPastStepEdit,
    hasUncheckedRequiredItems,
    resolvedCustomerId,
    handleModal,
    activeStep,
    activeTitle,
    checklistItems,
    draftCheckedByItemId,
    patchChecklist,
    activeApiStep?.stepMemo,
    memoInput,
    patchStepMemo,
    patchForceCompleteAsync,
    goToStep,
    commitPastStepEdit,
  ]);

  const onMemoBlur = useCallback(() => {
    const prevMemo = activeApiStep?.stepMemo ?? '';
    if (
      !canSaveStepMemo({
        canEditStepMemo: editableStepMemo,
        stepMemoPending,
        memoInput,
        prevMemo,
        deferSaveUntilCommit:
          isPastStepReeditMode(resolvedEditMode) && pastStepEditSessionActive,
      })
    ) {
      return;
    }
    void patchStepMemo({
      stepNo: activeStep,
      payload: {
        memo: memoInput,
      },
    });
  }, [
    activeApiStep?.stepMemo,
    editableStepMemo,
    stepMemoPending,
    memoInput,
    patchStepMemo,
    activeStep,
    resolvedEditMode,
    pastStepEditSessionActive,
  ]);

  const onOpenForceCompleteModal = useCallback(() => {
    // 현재 진행 스텝에서만 사유 강제완료 — activeStep과 currentStepNo가 같아야 함
    if (activeStep !== currentStepNo || resolvedCustomerId <= 0) {
      return;
    }
    openServiceJourneyForceCompleteModal(handleModal, {
      activeStep,
      activeTitle,
      stepNo: currentStepNo,
      customerId: resolvedCustomerId,
      onAfterComplete: (completedStepNo) => {
        if (completedStepNo < TOTAL_JOURNEY_STEPS) {
          goToStep(completedStepNo + 1);
        }
      },
    });
  }, [
    handleModal,
    activeStep,
    activeTitle,
    currentStepNo,
    resolvedCustomerId,
    goToStep,
  ]);

  return {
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
  };
}
