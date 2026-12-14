/**
 * @file 선적서류 내역 — 문서유형·탭·표시 유틸
 * @description GET /api/ocr/uploads · /detail 연동용
 */
import dayjs from 'dayjs';
import { formatDisplayDate } from '../../../../common/utils/format';
import { toShippingDocumentStorageRelativePath } from '../../../../common/utils/documentUploadFile';
import type { GetOcrUploadsDetailFormInvoiceOcr } from '../../../../interfaces/OCR';

export type ShippingDocumentHistoryListTab = 'tab1' | 'tab2' | 'tab3' | 'tab4';

export type ShippingDocumentHistoryDetailTab = 'tab1' | 'tab2' | 'tab3';

/** 목록 탭 → API documentType (전체는 빈 문자열) */
export const LIST_TAB_TO_DOCUMENT_TYPE: Record<
  ShippingDocumentHistoryListTab,
  string
> = {
  tab1: '',
  tab2: 'BL',
  tab3: 'IP',
  tab4: 'PL',
};

/** 상세 탭 → API documentType (tab2 Invoice는 행 유형에 따라 INV/IP 분기) */
export const DETAIL_TAB_TO_DOCUMENT_TYPE: Record<
  ShippingDocumentHistoryDetailTab,
  string
> = {
  tab1: 'BL',
  tab2: 'IP',
  tab3: 'PL',
};

/** 상세 조회 시 tab2 Invoice — DB 유형 INV(단독) / IP(합본) 구분 */
export const resolveDetailApiDocumentType = (
  tab: ShippingDocumentHistoryDetailTab,
  selectedDocumentType?: string,
): string => {
  if (tab === 'tab1') return 'BL';
  if (tab === 'tab3') return 'PL';
  if (selectedDocumentType === 'INV') return 'INV';
  return 'IP';
};

/** API documentType → 상세 탭 */
export const DOCUMENT_TYPE_TO_DETAIL_TAB: Record<
  string,
  ShippingDocumentHistoryDetailTab
> = {
  BL: 'tab1',
  INV: 'tab2',
  IP: 'tab2',
  PL: 'tab3',
};

/** 목록 행 선택 시 문서유형에 맞는 상세 탭 */
export const resolveInitialDetailTab = (
  documentType?: string,
): ShippingDocumentHistoryDetailTab =>
  DOCUMENT_TYPE_TO_DETAIL_TAB[documentType ?? ''] ?? 'tab1';

/** 상세 API invoiceOcr — invoiceNo별 그룹 배열 존재 여부 */
export const hasInvoiceOcrDetail = (
  invoiceOcr?: GetOcrUploadsDetailFormInvoiceOcr[] | null,
): boolean => Boolean(invoiceOcr?.length);

/** 상세 탭 → 스토리지 하위 폴더 (bl / inv / pl) */
const DETAIL_TAB_STORAGE_FOLDER: Record<
  ShippingDocumentHistoryDetailTab,
  string
> = {
  tab1: 'bl',
  tab2: 'inv',
  tab3: 'pl',
};

/**
 * 상세 미리보기 fileUrl — bl|inv|pl 서브폴더 경로 보존·보완
 * @description API가 `/pl/uuid_파일.pdf` 형태로 내려주거나, 레거시처럼 파일명만 올 때 탭 기준 폴더 접두
 */
export const resolveShippingDocumentDetailPreviewFileUrl = (
  fileUrl: string | undefined,
  tab: ShippingDocumentHistoryDetailTab,
): string | undefined => {
  const trimmed = fileUrl?.trim();
  if (!trimmed) return undefined;

  const relativePath = toShippingDocumentStorageRelativePath(trimmed);
  if (!relativePath) return trimmed;

  const segments = relativePath.split('/').filter(Boolean);
  const hasStorageFolder =
    segments.length >= 2 &&
    ['bl', 'inv', 'pl'].includes(segments[0].toLowerCase());

  if (hasStorageFolder) {
    return `/${relativePath}`;
  }

  const folder = DETAIL_TAB_STORAGE_FOLDER[tab];
  return `/${folder}/${relativePath}`;
};

/** 상세 탭별 미리보기·추출 데이터 존재 여부 */
export const detailTabHasContent = (
  detail:
    | {
        fileName?: string;
        fileUrl?: string;
        billOfLandingOcr?: unknown;
        invoiceOcr?: GetOcrUploadsDetailFormInvoiceOcr[] | null;
        packingListOcr?: unknown;
      }
    | undefined,
  tab: ShippingDocumentHistoryDetailTab,
): boolean => {
  if (!detail) return false;

  const hasFile = Boolean(detail.fileUrl?.trim() || detail.fileName?.trim());
  if (tab === 'tab1') return hasFile || Boolean(detail.billOfLandingOcr);
  if (tab === 'tab2') return hasFile || hasInvoiceOcrDetail(detail.invoiceOcr);
  if (tab === 'tab3') return hasFile || Boolean(detail.packingListOcr);
  return false;
};

/** 문서 종류 표시 라벨 */
export const formatShippingDocumentTypeLabel = (documentType?: string) => {
  if (documentType === 'BL') return 'B/L';
  if (documentType === 'INV' || documentType === 'IP') return 'Invoice';
  if (documentType === 'PL') return 'P/L';
  return documentType ?? '-';
};

/** 업로드일 표시 (YYYY.MM.DD) */
export const formatUploadedAtDisplay = (uploadedAt?: string) =>
  formatDisplayDate(uploadedAt);

/** 업로드일 기준 보관 기간(일) — 7일째까지 보관, 이후 자동 폐기 */
export const SHIPPING_DOCUMENT_RETENTION_DAYS = 7;

/** uploadedAt 기준 잔여 보관일(0 = D-DAY, 음수 = 폐기) */
export const getRemainingRetentionDays = (
  uploadedAt?: string,
): number | null => {
  if (!uploadedAt) return null;

  const uploadDay = dayjs(uploadedAt).startOf('day');
  if (!uploadDay.isValid()) return null;

  // 업로드일 포함 7일 보관 → 마지막 보관일 = 업로드일 + 6일
  const lastRetentionDay = uploadDay.add(
    SHIPPING_DOCUMENT_RETENTION_DAYS - 1,
    'day',
  );

  return lastRetentionDay.diff(dayjs().startOf('day'), 'day');
};

/** 잔여 보관일 라벨 (D-6, D-DAY, 폐기) */
export const formatRemainingRetentionLabel = (uploadedAt?: string) => {
  const remaining = getRemainingRetentionDays(uploadedAt);
  if (remaining === null) return '-';
  if (remaining < 0) return '폐기';
  if (remaining === 0) return 'D-DAY';
  return `D-${remaining}`;
};

/** D-7 이하·D-DAY·폐기 등 강조 표시 여부 */
export const isRetentionUrgent = (uploadedAt?: string) => {
  const remaining = getRemainingRetentionDays(uploadedAt);
  return remaining !== null && remaining <= 7;
};

export interface SelectedShippingDocumentUpload {
  id?: number;
  invoiceNo?: string;
  documentType?: string;
}

/** B/L 선택 건 중 invoiceNo가 없으면 연관 Invoice/P/L 상세 탭 비활성 */
export const shouldDisableLinkedDetailTabs = (
  selected: SelectedShippingDocumentUpload | null | undefined,
) => selected?.documentType === 'BL' && !selected?.invoiceNo?.trim();

/** 업로드 목록 기본 정렬 — API 기본값과 동일 */
export const UPLOAD_LIST_DEFAULT_SORT_BY = 'uploadedAt';
export const UPLOAD_LIST_DEFAULT_SORT_DIRECTION = 'DESC';

export const isDetailRequestReady = (
  selected: SelectedShippingDocumentUpload | null,
): selected is SelectedShippingDocumentUpload & {
  invoiceNo: string;
} => Boolean(selected?.invoiceNo?.trim());
