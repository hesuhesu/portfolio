/**
 * @file 선적서류 업로드 — sessionStorage 세션 메타
 * @description 업체·템플릿·파일 메타·OCR 상태·추출 draft. 원본 Blob은 IndexedDB
 * @see shippingDocumentIdb.ts
 */

import type { UploadStatus } from '../features/useShippingDocumentUpload';
import type { OcrExtractDraft } from '../types/ocrExtractDraft';

export const SHIPPING_DOCUMENT_SESSION_STORAGE_KEY =
  'ctl.shippingDocumentUpload.session.v1';

export type ShippingDocumentOcrJobStatus =
  | 'idle'
  | 'running'
  | 'done'
  | 'failed';

/** sessionStorage에 직렬화되는 파일 메타 (Blob 제외) */
export type ShippingDocumentSessionFileMeta = {
  id: string;
  name: string;
  size: number;
  type: string;
  lastModified: number;
  uploadedAt: string;
  pageCount: number | null;
  status: UploadStatus;
  /** 업로드 시 선택한 문서 종류 (없으면 파일명 접미사로 복원) */
  documentCategory?: 'BL' | 'INV' | 'IP' | 'PL';
  extractDraft?: OcrExtractDraft;
  ocrSnapshot?: OcrExtractDraft;
};

export type ShippingDocumentSessionSnapshot = {
  version: 1;
  updatedAt: string;
  companyId: string;
  blTemplateId: string;
  invoiceTemplateId: string;
  plTemplateId: string;
  selectedFileId: string | null;
  ocrSelectedIds: string[];
  ocrStatus: ShippingDocumentOcrJobStatus;
  ocrTargetIds: string[];
  ocrErrorMessage?: string;
  files: ShippingDocumentSessionFileMeta[];
};

export const createEmptyShippingDocumentSession =
  (): ShippingDocumentSessionSnapshot => ({
    version: 1,
    updatedAt: new Date().toISOString(),
    companyId: '',
    blTemplateId: '',
    invoiceTemplateId: '',
    plTemplateId: '',
    selectedFileId: null,
    ocrSelectedIds: [],
    ocrStatus: 'idle',
    ocrTargetIds: [],
    files: [],
  });

/** 이전 localStorage 잔여 키 제거 (sessionStorage 이전 마이그레이션) */
const removeLegacyLocalStorageSession = () => {
  try {
    localStorage.removeItem(SHIPPING_DOCUMENT_SESSION_STORAGE_KEY);
  } catch {
    // ignore
  }
};

/** 세션 스냅샷 읽기 — 없거나 깨지면 null */
export const loadShippingDocumentSession =
  (): ShippingDocumentSessionSnapshot | null => {
    try {
      removeLegacyLocalStorageSession();
      const raw = sessionStorage.getItem(SHIPPING_DOCUMENT_SESSION_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as ShippingDocumentSessionSnapshot;
      if (parsed?.version !== 1 || !Array.isArray(parsed.files)) return null;
      return parsed;
    } catch {
      return null;
    }
  };

/** 세션 스냅샷 저장 */
export const saveShippingDocumentSession = (
  snapshot: ShippingDocumentSessionSnapshot,
): void => {
  const next: ShippingDocumentSessionSnapshot = {
    ...snapshot,
    version: 1,
    updatedAt: new Date().toISOString(),
  };
  sessionStorage.setItem(
    SHIPPING_DOCUMENT_SESSION_STORAGE_KEY,
    JSON.stringify(next),
  );
};

/** 세션 삭제 */
export const clearShippingDocumentSession = (): void => {
  sessionStorage.removeItem(SHIPPING_DOCUMENT_SESSION_STORAGE_KEY);
  removeLegacyLocalStorageSession();
};

/** 기존 세션을 읽어 partial merge 후 저장 */
export const patchShippingDocumentSession = (
  patch: Partial<ShippingDocumentSessionSnapshot>,
): ShippingDocumentSessionSnapshot => {
  const current =
    loadShippingDocumentSession() ?? createEmptyShippingDocumentSession();
  const next: ShippingDocumentSessionSnapshot = {
    ...current,
    ...patch,
    version: 1,
    updatedAt: new Date().toISOString(),
  };
  saveShippingDocumentSession(next);
  return next;
};
