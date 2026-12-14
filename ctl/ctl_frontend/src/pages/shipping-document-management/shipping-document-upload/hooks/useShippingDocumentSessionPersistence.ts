/**
 * @file 선적서류 업로드 세션 — IndexedDB·sessionStorage 동기화
 * @description 마운트 시 hydrate, 변경 시 persist, OCR job 구독으로 UI 재적용
 * @see shippingDocumentOcrBackground.ts
 */
import { useEffect, useRef } from 'react';
import { useAtomValue } from 'jotai';
import type {
  ShippingDocumentUploadResult,
  UploadedDocumentFile,
} from '../features/useShippingDocumentUpload';
import {
  isShippingDocumentOcrJobActive,
  reconcileInterruptedOcrSession,
  subscribeShippingDocumentOcrJob,
} from './shippingDocumentOcrBackground';
import { shippingDocumentOcrJobTickAtom } from '../state/shippingDocumentOcrAtoms';
import {
  deleteShippingDocumentFileBlob,
  getShippingDocumentFileBlob,
  putShippingDocumentFileBlobs,
  restoreFileFromIdbRecord,
} from '../storage/shippingDocumentIdb';
import {
  createEmptyShippingDocumentSession,
  loadShippingDocumentSession,
  saveShippingDocumentSession,
  type ShippingDocumentSessionFileMeta,
  type ShippingDocumentSessionSnapshot,
} from '../storage/shippingDocumentSessionStorage';
import { clearAllShippingDocumentPersistence } from '../storage/clearShippingDocumentPersistence';
import {
  resolveOcrDocumentSuffix,
  type OcrDocumentSuffix,
} from '../../../../common/utils/ocrDocumentFileUtils';

const PERSIST_DEBOUNCE_MS = 300;

/** 세션 복원 시 documentCategory — 메타 우선, 없으면 파일명 접미사 */
const resolveRestoredDocumentCategory = (
  meta: ShippingDocumentSessionFileMeta,
): OcrDocumentSuffix | null =>
  meta.documentCategory ?? resolveOcrDocumentSuffix(meta.name) ?? null;


export type ShippingDocumentSessionTemplateState = {
  companyId: string;
  blTemplateId: string;
  invoiceTemplateId: string;
  plTemplateId: string;
  hydrateSelection: (next: {
    companyId: string;
    blTemplateId: string;
    invoiceTemplateId: string;
    plTemplateId: string;
  }) => void;
};

const toFileMeta = (
  item: UploadedDocumentFile,
): ShippingDocumentSessionFileMeta => ({
  id: item.id,
  name: item.file.name,
  size: item.file.size,
  type: item.file.type,
  lastModified: item.file.lastModified,
  uploadedAt: item.uploadedAt.toISOString(),
  pageCount: item.pageCount,
  status: item.status,
  documentCategory: item.documentCategory,
  extractDraft: item.extractDraft,
  ocrSnapshot: item.ocrSnapshot,
});

const buildSnapshot = (
  upload: ShippingDocumentUploadResult,
  templates: ShippingDocumentSessionTemplateState,
  ocrStatus: ShippingDocumentSessionSnapshot['ocrStatus'],
  ocrTargetIds: string[],
): ShippingDocumentSessionSnapshot => ({
  version: 1,
  updatedAt: new Date().toISOString(),
  companyId: templates.companyId,
  blTemplateId: templates.blTemplateId,
  invoiceTemplateId: templates.invoiceTemplateId,
  plTemplateId: templates.plTemplateId,
  selectedFileId: upload.selectedFileId,
  ocrSelectedIds: upload.ocrSelectedIds,
  ocrStatus,
  ocrTargetIds,
  files: upload.uploadedFiles.map(toFileMeta),
});

/**
 * 업로드·템플릿 상태를 브라우저 저장소와 동기화
 * - 최초 마운트: IndexedDB File + sessionStorage 메타 복원
 * - 변경 시 debounce persist
 * - OCR job 이벤트: 마운트 중이면 UI에 즉시 반영
 */
export const useShippingDocumentSessionPersistence = (
  upload: ShippingDocumentUploadResult,
  templates: ShippingDocumentSessionTemplateState,
  options?: { isOcrRunning?: boolean },
) => {
  const hydratedRef = useRef(false);
  const persistTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const knownFileIdsRef = useRef<Set<string>>(new Set());
  const uploadRef = useRef(upload);
  const templatesRef = useRef(templates);
  uploadRef.current = upload;
  templatesRef.current = templates;

  const ocrJobTick = useAtomValue(shippingDocumentOcrJobTickAtom);

  // 마운트 시 세션 복원
  useEffect(() => {
    let cancelled = false;

    const hydrate = async () => {
      reconcileInterruptedOcrSession();

      const session = loadShippingDocumentSession();
      if (!session || (!session.files.length && !session.companyId)) {
        hydratedRef.current = true;
        return;
      }

      templatesRef.current.hydrateSelection({
        companyId: session.companyId,
        blTemplateId: session.blTemplateId,
        invoiceTemplateId: session.invoiceTemplateId,
        plTemplateId: session.plTemplateId,
      });

      const restored: UploadedDocumentFile[] = [];
      for (const meta of session.files) {
        const record = await getShippingDocumentFileBlob(meta.id);
        if (!record) continue;
        const documentCategory = resolveRestoredDocumentCategory(meta);
        if (!documentCategory) continue;
        restored.push({
          id: meta.id,
          file: restoreFileFromIdbRecord(record),
          uploadedAt: new Date(meta.uploadedAt),
          pageCount: meta.pageCount,
          status: meta.status,
          documentCategory,
          extractDraft: meta.extractDraft,
          ocrSnapshot: meta.ocrSnapshot,
        });
      }

      if (cancelled) return;

      if (restored.length) {
        uploadRef.current.restoreUploadedSession({
          files: restored,
          selectedFileId: session.selectedFileId,
          ocrSelectedIds: session.ocrSelectedIds,
        });
        knownFileIdsRef.current = new Set(restored.map((item) => item.id));
      }

      hydratedRef.current = true;
    };

    void hydrate();

    return () => {
      cancelled = true;
    };
  }, []);

  // OCR job 구독 — 페이지에 있을 때 UI 즉시 반영
  useEffect(() => {
    return subscribeShippingDocumentOcrJob((event) => {
      const currentUpload = uploadRef.current;
      if (event.type === 'success') {
        currentUpload.applyOcrResults(event.results, event.targetIds);
        if (event.failedIds.length) {
          currentUpload.markOcrFailed(event.failedIds);
        }
        const successIds = event.targetIds.filter(
          (id) => !event.failedIds.includes(id),
        );
        if (successIds.length) {
          currentUpload.enrichIpCombinedExtractDrafts(successIds);
        }
        return;
      }

      currentUpload.markOcrFailed(event.targetIds);
    });
  }, []);

  // job tick — 스토리지 메타를 File 목록에 병합 (다른 페이지 다녀온 뒤 포함)
  useEffect(() => {
    if (!hydratedRef.current || !ocrJobTick) return;

    const session = loadShippingDocumentSession();
    if (!session?.files.length) return;

    uploadRef.current.syncStatusFromSessionMeta(
      session.files.map((item) => ({
        id: item.id,
        status: item.status,
        extractDraft: item.extractDraft,
        ocrSnapshot: item.ocrSnapshot,
      })),
    );
  }, [ocrJobTick]);

  // 변경 시 persist (hydrate 완료 후)
  useEffect(() => {
    if (!hydratedRef.current) return;

    if (persistTimerRef.current) {
      clearTimeout(persistTimerRef.current);
    }

    persistTimerRef.current = setTimeout(() => {
      const currentUpload = uploadRef.current;
      const currentTemplates = templatesRef.current;
      const currentIds = new Set(
        currentUpload.uploadedFiles.map((item) => item.id),
      );

      knownFileIdsRef.current.forEach((id) => {
        if (!currentIds.has(id)) {
          void deleteShippingDocumentFileBlob(id);
        }
      });

      const newItems = currentUpload.uploadedFiles.filter(
        (item) => !knownFileIdsRef.current.has(item.id),
      );
      if (newItems.length) {
        void putShippingDocumentFileBlobs(
          newItems.map((item) => ({ id: item.id, file: item.file })),
        );
      }

      knownFileIdsRef.current = currentIds;

      // OCR 실행 중에는 job·시작 flush가 저장소를 소유
      if (options?.isOcrRunning || isShippingDocumentOcrJobActive()) {
        return;
      }

      if (!currentUpload.uploadedFiles.length && !currentTemplates.companyId) {
        void clearAllShippingDocumentPersistence();
        return;
      }

      const prevSession = loadShippingDocumentSession();
      const ocrStatus = prevSession?.ocrStatus ?? 'idle';
      const ocrTargetIds =
        prevSession?.ocrTargetIds ??
        currentUpload.uploadedFiles
          .filter((item) => item.status === 'processing')
          .map((item) => item.id);

      const snapshot = buildSnapshot(
        currentUpload,
        currentTemplates,
        ocrStatus === 'running' ? 'idle' : ocrStatus,
        ocrTargetIds,
      );

      if (!snapshot.files.length && !snapshot.companyId) {
        saveShippingDocumentSession(createEmptyShippingDocumentSession());
        return;
      }

      saveShippingDocumentSession(snapshot);
    }, PERSIST_DEBOUNCE_MS);

    return () => {
      if (persistTimerRef.current) {
        clearTimeout(persistTimerRef.current);
      }
    };
  }, [
    upload.uploadedFiles,
    upload.selectedFileId,
    upload.ocrSelectedIds,
    templates.companyId,
    templates.blTemplateId,
    templates.invoiceTemplateId,
    templates.plTemplateId,
    options?.isOcrRunning,
  ]);
};

/** 목록 초기화 시 저장소도 함께 비움 */
export const clearShippingDocumentPersistedSession =
  clearAllShippingDocumentPersistence;
