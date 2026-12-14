/**
 * @file 선적 서류 OCR — 통합 업로드·배치 추출·일괄 저장
 * @description 체크 선택 파일 — POST /api/ocr 백그라운드 Job(페이지 이탈 가능), 완료 시 toast
 * @see shippingDocumentOcrBackground.ts · useShippingDocumentSessionPersistence.ts
 */
import { useCallback, useEffect, useRef } from 'react';
import { useAtomValue } from 'jotai';
import { useBlocker } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import { formatNumberComma } from '../../../../common/utils/format';
import {
  isInvoiceDocumentSuffix,
  OCR_SUFFIX_ERROR_MESSAGE,
  resolveUploadedDocumentCategory,
} from '../../../../common/utils/ocrDocumentFileUtils';
import { usePostOcrUpload } from '../../../../hooks/OCR/usePostOcrUpload';
import {
  useShippingDocumentUploadDefaults,
  type ShippingDocumentUploadResult,
  type UploadedDocumentFile,
} from '../features/useShippingDocumentUpload';
import {
  buildBatchSavePayload,
  buildOcrTemplateIdsPayloadForTargets,
  canSaveCompletedBatch,
  findCompletedFilesForSave,
  hasRequiredNumericFieldsForSave,
  hasRequiredInvoiceNosForSave,
  getOcrRunValidationMessage,
  getOcrTargetsFromSelection,
  type ShippingDocumentExtractTab,
} from './shippingDocumentOcrBatchUtils';
import { startShippingDocumentOcrJob } from './shippingDocumentOcrBackground';
import type { UnifiedTemplateSelection } from './useShippingDocumentUnifiedTemplates';
import { shippingDocumentOcrRunningAtom } from '../state/shippingDocumentOcrAtoms';
import { putShippingDocumentFileBlobs } from '../storage/shippingDocumentIdb';
import {
  loadShippingDocumentSession,
  saveShippingDocumentSession,
} from '../storage/shippingDocumentSessionStorage';

const MODAL_DEPTH = 1;

/** 저장 중 라우트 이탈 확인 문구 */
const SAVE_LEAVE_CONFIRM_MESSAGE =
  '저장 중입니다. 페이지를 나가면 요청이 중단될 수 있습니다. 나가시겠습니까?';

export type ShippingDocumentOcrSession = {
  upload: ShippingDocumentUploadResult;
  runOcrBatch: (
    companyId?: string,
    templateSelection?: UnifiedTemplateSelection,
  ) => Promise<void>;
  reExtractForTab: (
    tab: ShippingDocumentExtractTab,
    companyId?: string,
    templateSelection?: UnifiedTemplateSelection,
  ) => Promise<void>;
  saveAllCompleted: (companyId?: string) => Promise<void>;
  isOcrRunning: boolean;
  isSaving: boolean;
};

const hasExtractDraftForSuffix = (
  file: UploadedDocumentFile,
  suffix: ReturnType<typeof resolveUploadedDocumentCategory>,
) => {
  if (suffix === 'BL') return Boolean(file.extractDraft?.billOfLanding);
  if (isInvoiceDocumentSuffix(suffix)) {
    return Boolean(file.extractDraft?.invoice?.length);
  }
  if (suffix === 'PL') return Boolean(file.extractDraft?.packingList);
  return false;
};

export const useShippingDocumentOcrSession = (): ShippingDocumentOcrSession => {
  const upload = useShippingDocumentUploadDefaults();
  const isOcrRunning = useAtomValue(shippingDocumentOcrRunningAtom);
  const { mutateAsync: uploadDocuments, isPending: isSaving } =
    usePostOcrUpload(MODAL_DEPTH);
  const { alertModal, handleModal } = useModal();

  // 저장 중만 앱 내 이동 확인 — OCR은 백그라운드 허용
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isSaving && currentLocation.pathname !== nextLocation.pathname,
  );
  const leaveModalShownRef = useRef(false);

  useEffect(() => {
    if (blocker.state !== 'blocked') {
      leaveModalShownRef.current = false;
      return;
    }
    if (leaveModalShownRef.current) return;
    leaveModalShownRef.current = true;

    handleModal({
      isOpen: true,
      type: 'select',
      title: '알림',
      contents: SAVE_LEAVE_CONFIRM_MESSAGE,
      btnText: '나가기',
      btnText2: '취소',
      callback: () => blocker.proceed?.(),
      cancelAction: () => blocker.reset?.(),
      depth: MODAL_DEPTH,
    });
  }, [blocker, handleModal]);

  // 저장 중 F5/탭 닫기 — 브라우저 확인창
  useEffect(() => {
    if (!isSaving) return;

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };

    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isSaving]);

  /** 선택 파일 — 백그라운드 POST /api/ocr (페이지 이탈 가능) */
  const runOcrOnTargets = useCallback(
    async (
      targets: UploadedDocumentFile[],
      companyId?: string,
      templateSelection?: UnifiedTemplateSelection,
    ) => {
      if (!targets.length) return;

      if (isOcrRunning) {
        alertModal('이미 OCR이 실행 중입니다.', MODAL_DEPTH);
        return;
      }

      const targetFiles = targets.map((item) => item.file);
      const validationMessage = getOcrRunValidationMessage(
        targetFiles,
        companyId,
        templateSelection,
      );
      if (validationMessage) {
        alertModal(validationMessage, MODAL_DEPTH);
        return;
      }

      const targetIds = targets.map((item) => item.id);

      // UI 즉시 processing + 추출 초기화
      upload.beginOcrForTargets(targetIds);

      // Job 시작 전 원본·메타를 저장소에 flush (debounce 대기 없이)
      await putShippingDocumentFileBlobs(
        upload.uploadedFiles.map((item) => ({
          id: item.id,
          file: item.file,
        })),
      );

      const prev = loadShippingDocumentSession();
      const targetSet = new Set(targetIds);
      saveShippingDocumentSession({
        version: 1,
        updatedAt: new Date().toISOString(),
        companyId: companyId ?? prev?.companyId ?? '',
        blTemplateId:
          templateSelection?.blTemplateId ?? prev?.blTemplateId ?? '',
        invoiceTemplateId:
          templateSelection?.invoiceTemplateId ?? prev?.invoiceTemplateId ?? '',
        plTemplateId:
          templateSelection?.plTemplateId ?? prev?.plTemplateId ?? '',
        selectedFileId: upload.selectedFileId,
        ocrSelectedIds: upload.ocrSelectedIds,
        ocrStatus: 'running',
        ocrTargetIds: targetIds,
        files: upload.uploadedFiles.map((item) => ({
          id: item.id,
          name: item.file.name,
          size: item.file.size,
          type: item.file.type,
          lastModified: item.file.lastModified,
          uploadedAt: item.uploadedAt.toISOString(),
          pageCount: item.pageCount,
          status: targetSet.has(item.id) ? 'processing' : item.status,
          documentCategory: item.documentCategory,
          extractDraft: targetSet.has(item.id) ? undefined : item.extractDraft,
          ocrSnapshot: targetSet.has(item.id) ? undefined : item.ocrSnapshot,
        })),
      });

      const templateIds = buildOcrTemplateIdsPayloadForTargets(
        targetFiles,
        templateSelection,
      );

      // fire-and-forget — 완료 시 toast + 저장소/구독자 반영
      void startShippingDocumentOcrJob({
        targetIds,
        files: targetFiles,
        templateIds,
      });
    },
    [alertModal, isOcrRunning, upload],
  );

  /** 체크 선택 파일 — 백그라운드 OCR */
  const runOcrBatch = useCallback(
    async (
      companyId?: string,
      templateSelection?: UnifiedTemplateSelection,
    ) => {
      const { uploadedFiles, ocrSelectedIds } = upload;

      const targets = getOcrTargetsFromSelection(uploadedFiles, ocrSelectedIds);
      if (!targets.length) {
        alertModal('OCR 실행할 파일을 선택해 주세요.', MODAL_DEPTH);
        return;
      }

      await runOcrOnTargets(targets, companyId, templateSelection);
    },
    [alertModal, runOcrOnTargets, upload],
  );

  /** @deprecated 체크 선택 기준 — runOcrBatch와 동일 */
  const reExtractForTab = useCallback(
    async (
      _tab: ShippingDocumentExtractTab,
      companyId?: string,
      templateSelection?: UnifiedTemplateSelection,
    ) => {
      await runOcrBatch(companyId, templateSelection);
    },
    [runOcrBatch],
  );

  /** OCR 완료된 BL·INV·PL(또는 IP)를 한 번에 저장 */
  const saveAllCompleted = useCallback(
    async (companyId?: string) => {
      const { uploadedFiles } = upload;

      if (!canSaveCompletedBatch(uploadedFiles)) {
        const hasCompleted =
          findCompletedFilesForSave(uploadedFiles).completed.length > 0;
        alertModal(
          hasCompleted
            ? !hasRequiredInvoiceNosForSave(uploadedFiles)
              ? '필수값(Invoice No., B/L No.)을 입력해 주세요.'
              : !hasRequiredNumericFieldsForSave(uploadedFiles)
                ? '숫자형 필드(중량/수량/금액) 형식을 확인해 주세요.'
                : '저장할 OCR 완료 파일이 없습니다.'
            : '저장할 OCR 완료 파일이 없습니다.',
          MODAL_DEPTH,
        );
        return;
      }

      const completed = uploadedFiles.filter(
        (item) => item.status === 'completed',
      );

      const missingDraft = completed.find((item) => {
        const suffix = resolveUploadedDocumentCategory(item);
        if (!suffix) return true;
        return !hasExtractDraftForSuffix(item, suffix);
      });

      if (missingDraft) {
        alertModal(
          '추출 데이터가 없는 파일이 있습니다. OCR을 다시 실행해 주세요.',
          MODAL_DEPTH,
        );
        return;
      }

      const payload = buildBatchSavePayload(uploadedFiles, companyId);
      if (!payload) {
        alertModal(OCR_SUFFIX_ERROR_MESSAGE, MODAL_DEPTH);
        return;
      }

      await uploadDocuments(payload);
    },
    [alertModal, upload, uploadDocuments],
  );

  return {
    upload,
    runOcrBatch,
    reExtractForTab,
    saveAllCompleted,
    isOcrRunning,
    isSaving,
  };
};

/** 목록 안내 — OCR 선택 건수·검증 메시지 */
export const formatOcrBatchPendingGuide = (
  selectedTargets: UploadedDocumentFile[],
  targetValidationMessage: string | null,
) => {
  if (targetValidationMessage) {
    return targetValidationMessage;
  }
  if (selectedTargets.length === 1) {
    return '선택 1건 OCR 실행';
  }
  if (selectedTargets.length > 1) {
    return `선택 ${formatNumberComma(selectedTargets.length)}건 OCR 실행`;
  }
  return 'OCR 실행할 파일을 선택해 주세요.';
};

/** @deprecated 단일 탭 안내 — formatOcrBatchPendingGuide 사용 */
export const formatOcrPendingGuide = (pendingCount: number) =>
  pendingCount > 0
    ? `OCR 미실행 ${formatNumberComma(pendingCount)}건`
    : 'OCR 미실행 항목이 없습니다.';
