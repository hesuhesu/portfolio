/**
 * @file 선적서류 OCR — 페이지 이탈 후에도 유지되는 백그라운드 Job
 * @description postOcrApi를 모듈 싱글톤으로 실행 → sessionStorage 반영 → depth9 모달
 * @see shippingDocumentSessionStorage.ts · shippingDocumentIdb.ts
 */
import { getDefaultStore } from 'jotai';
import { postOcrApi } from '../../../../apis/OCR';
import {
  buildExtractDraftFromOcrResult,
  resolveOcrDocumentSuffix,
} from '../../../../common/utils/ocrDocumentFileUtils';
import { createModalState } from '../../../../common/components/modal/modalUtils';
import { modal_state_atom9 } from '../../../../common/components/modal/state';
import type {
  PostOcrApiForm,
  PostOcrFormResults,
} from '../../../../interfaces/OCR';
import { appNavigate, buildAppPath } from '../../../../common/utils/appRouter';
import { createEmptyInvoiceGroup } from './invoiceExtractDraftUtils';
import type { OcrTemplateIdsPayload } from './shippingDocumentOcrBatchUtils';
import {
  shippingDocumentOcrJobTickAtom,
  shippingDocumentOcrRunningAtom,
} from '../state/shippingDocumentOcrAtoms';
import {
  loadShippingDocumentSession,
  patchShippingDocumentSession,
  type ShippingDocumentSessionFileMeta,
} from '../storage/shippingDocumentSessionStorage';
import type { OcrExtractDraft } from '../types/ocrExtractDraft';

const store = getDefaultStore();

/** 다른 모달 위에 항상 노출 — useModal depth 9 */
const OCR_RESULT_MODAL_DEPTH = 9;

/** 메뉴와 동일 — 선적서류 업로드(OCR) */
const SHIPPING_DOCUMENT_UPLOAD_PATH =
  'shipping-document-management/shipping-document-upload';

export type ShippingDocumentOcrJobEvent =
  | {
      type: 'success';
      targetIds: string[];
      results: PostOcrFormResults[];
      failedIds: string[];
    }
  | {
      type: 'error';
      targetIds: string[];
      message: string;
    };

type JobListener = (event: ShippingDocumentOcrJobEvent) => void;

const listeners = new Set<JobListener>();

/** 업로드 페이지 마운트 중 UI 동기화용 */
export const subscribeShippingDocumentOcrJob = (
  listener: JobListener,
): (() => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const emit = (event: ShippingDocumentOcrJobEvent) => {
  listeners.forEach((listener) => {
    try {
      listener(event);
    } catch {
      // 리스너 오류가 job 전체를 막지 않도록
    }
  });
};

let activeJobPromise: Promise<void> | null = null;

/**
 * 로그아웃 시 증가 — 진행 중 OCR이 완료되어도 세션 재저장·모달을 건너뜀
 */
let logoutEpoch = 0;

const bumpJobTick = () => {
  store.set(
    shippingDocumentOcrJobTickAtom,
    store.get(shippingDocumentOcrJobTickAtom) + 1,
  );
};

const setRunning = (running: boolean) => {
  store.set(shippingDocumentOcrRunningAtom, running);
};

/** SPA 내 메모리에 OCR job이 살아 있는지 (새로고침 후 false) */
export const isShippingDocumentOcrJobActive = () => activeJobPromise != null;

/**
 * 로그아웃 시 호출 — 진행 중 Job 결과 폐기 + running 플래그 해제
 * @see useResetData
 */
export const invalidateShippingDocumentOcrOnLogout = () => {
  logoutEpoch += 1;
  setRunning(false);
};

export type StartShippingDocumentOcrJobParams = {
  targetIds: string[];
  files: File[];
  templateIds: OcrTemplateIdsPayload;
};

/** 선적서류 업로드(OCR) 페이지로 이동 — appRouter 브리지(순환 import 방지) */
const goToShippingDocumentUpload = () => {
  appNavigate(buildAppPath(SHIPPING_DOCUMENT_UPLOAD_PATH));
};

/**
 * OCR 결과 안내 모달 (depth 9)
 * - 취소: 닫기만
 * - 이동하기: 업로드(OCR) 페이지로 이동
 */
const openOcrResultModal = (options: {
  title: string;
  contents: string;
  type?: 'select' | 'error-select';
}) => {
  store.set(
    modal_state_atom9,
    createModalState({
      isOpen: true,
      type: options.type ?? 'select',
      title: options.title,
      contents: options.contents,
      btnText: '이동하기',
      btnText2: '취소',
      depth: OCR_RESULT_MODAL_DEPTH,
      callback: goToShippingDocumentUpload,
    }),
  );
};

/** 서버 오류 등 이동 불필요한 경우 — 확인 버튼만 있는 알림 모달 */
const openOcrErrorAlertModal = (options: {
  title: string;
  contents: string;
}) => {
  store.set(
    modal_state_atom9,
    createModalState({
      isOpen: true,
      type: 'error',
      title: options.title,
      contents: options.contents,
      depth: OCR_RESULT_MODAL_DEPTH,
    }),
  );
};

/** IP 복합 draft — Invoice·P/L 폼 동시 편집용 보강 */
const enrichIpDraft = (draft: OcrExtractDraft): OcrExtractDraft => ({
  ...draft,
  invoice: draft.invoice?.length ? draft.invoice : [createEmptyInvoiceGroup()],
  packingList: draft.packingList?.length
    ? draft.packingList
    : [{ invoiceNo: '', pieces: '' }],
});

const applyResultsToSessionFiles = (
  files: ShippingDocumentSessionFileMeta[],
  targetIds: string[],
  results: PostOcrFormResults[],
): ShippingDocumentSessionFileMeta[] => {
  const targetSet = new Set(targetIds);

  return files.map((item) => {
    if (!targetSet.has(item.id)) return item;

    const index = targetIds.indexOf(item.id);
    const matched = results[index];
    if (!matched) {
      return {
        ...item,
        status: 'failed',
        extractDraft: undefined,
        ocrSnapshot: undefined,
      };
    }

    let draft = buildExtractDraftFromOcrResult(matched) as OcrExtractDraft;
    const category =
      item.documentCategory ?? resolveOcrDocumentSuffix(item.name);
    if (category === 'IP') {
      draft = enrichIpDraft(draft);
    }

    return {
      ...item,
      status: 'completed',
      extractDraft: draft,
      ocrSnapshot: draft,
    };
  });
};

const markTargetsFailedInSession = (targetIds: string[]) => {
  const session = loadShippingDocumentSession();
  if (!session) return;

  const targetSet = new Set(targetIds);
  patchShippingDocumentSession({
    ocrStatus: 'failed',
    ocrTargetIds: targetIds,
    files: session.files.map((item) =>
      targetSet.has(item.id)
        ? {
            ...item,
            status: 'failed',
            extractDraft: undefined,
            ocrSnapshot: undefined,
          }
        : item,
    ),
  });
};

const markTargetsProcessingInSession = (targetIds: string[]) => {
  const session = loadShippingDocumentSession();
  if (!session) return;

  const targetSet = new Set(targetIds);
  // UI beginOcrForTargets와 동일 — 전체 draft 초기화, 대상만 processing
  patchShippingDocumentSession({
    ocrStatus: 'running',
    ocrTargetIds: targetIds,
    ocrErrorMessage: undefined,
    files: session.files.map((item) => ({
      ...item,
      status: targetSet.has(item.id) ? 'processing' : 'pending',
      extractDraft: undefined,
      ocrSnapshot: undefined,
    })),
  });
};

/**
 * 백그라운드 OCR 시작 — 이미 실행 중이면 무시
 * 페이지 언마운트와 무관하게 Promise가 유지됨
 */
export const startShippingDocumentOcrJob = (
  params: StartShippingDocumentOcrJobParams,
): Promise<void> => {
  if (activeJobPromise) {
    return activeJobPromise;
  }

  const { targetIds, files, templateIds } = params;
  if (!targetIds.length || files.length !== targetIds.length) {
    return Promise.resolve();
  }

  markTargetsProcessingInSession(targetIds);
  setRunning(true);

  const jobEpoch = logoutEpoch;

  activeJobPromise = (async () => {
    try {
      const res = await postOcrApi({
        ...templateIds,
        files: files as unknown as PostOcrApiForm['files'],
      });

      // 로그아웃으로 세션이 폐기된 경우 — 결과 반영·모달 생략
      if (jobEpoch !== logoutEpoch) {
        return;
      }

      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message ?? 'OCR 추출에 실패했습니다.');
      }

      const result = (res.data.result ?? {}) as {
        results?: PostOcrFormResults[];
      };
      const results = result.results ?? [];
      const failedIds = targetIds.filter((_, index) => !results[index]);

      const session = loadShippingDocumentSession();
      if (session) {
        patchShippingDocumentSession({
          ocrStatus: failedIds.length === targetIds.length ? 'failed' : 'done',
          ocrTargetIds: targetIds,
          ocrErrorMessage: undefined,
          files: applyResultsToSessionFiles(session.files, targetIds, results),
        });
      }

      emit({ type: 'success', targetIds, results, failedIds });

      const successCount = targetIds.length - failedIds.length;
      if (successCount > 0) {
        openOcrResultModal({
          title: 'OCR 완료',
          contents:
            failedIds.length > 0
              ? `OCR ${successCount}건 완료, ${failedIds.length}건 실패했습니다. 선적서류 업로드(OCR) 페이지로 이동하시겠습니까?`
              : `OCR ${successCount}건이 완료되었습니다. 선적서류 업로드(OCR) 페이지로 이동하시겠습니까?`,
          type: 'select',
        });
      } else {
        openOcrResultModal({
          title: 'OCR 실패',
          contents:
            'OCR 추출에 실패했습니다. 선적서류 업로드(OCR) 페이지로 이동하시겠습니까?',
          type: 'error-select',
        });
      }
    } catch (err) {
      if (jobEpoch !== logoutEpoch) {
        return;
      }

      const message =
        err instanceof Error
          ? err.message
          : ((err as { data?: { message?: string } })?.data?.message ??
            'OCR 추출에 실패했습니다.');

      markTargetsFailedInSession(targetIds);
      patchShippingDocumentSession({
        ocrStatus: 'failed',
        ocrErrorMessage: message,
      });

      emit({ type: 'error', targetIds, message });

      openOcrErrorAlertModal({
        title: 'OCR 오류',
        contents: message,
      });
    } finally {
      if (jobEpoch === logoutEpoch) {
        setRunning(false);
      }
      activeJobPromise = null;
      bumpJobTick();
    }
  })();

  return activeJobPromise;
};

/**
 * 새로고침 등으로 job이 끊긴 채 ocrStatus=running 인 세션 정리
 * @returns 중단 처리 여부
 */
export const reconcileInterruptedOcrSession = (): boolean => {
  if (isShippingDocumentOcrJobActive()) return false;

  const session = loadShippingDocumentSession();
  if (!session || session.ocrStatus !== 'running') return false;

  const targetIds = session.ocrTargetIds;
  markTargetsFailedInSession(targetIds.length ? targetIds : []);
  patchShippingDocumentSession({
    ocrStatus: 'failed',
    ocrErrorMessage: '페이지 새로고침으로 OCR이 중단되었습니다.',
  });
  setRunning(false);

  openOcrResultModal({
    title: 'OCR 중단',
    contents:
      '페이지 새로고침으로 OCR이 중단되었습니다. 다시 실행해 주세요. 선적서류 업로드(OCR) 페이지로 이동하시겠습니까?',
    type: 'error-select',
  });

  return true;
};
