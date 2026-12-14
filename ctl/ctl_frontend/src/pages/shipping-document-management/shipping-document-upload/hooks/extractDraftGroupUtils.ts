/**
 * @file OCR 추출 draft — 다중 그룹 표시·제목·BL/P/L 배열 편집
 * @description 한 파일에 BL·Invoice·P/L 복수 건 추출 시 UI 공통 처리
 * @see invoiceExtractDraftUtils.ts — Invoice lines 편집
 */
import type {
  PostOcrFormResultsBillOfLandingOcr,
  PostOcrFormResultsPackingListOcr,
} from '../../../../interfaces/OCR';
import type { OcrExtractDraft } from '../types/ocrExtractDraft';

/** 복수 그룹일 때 섹션·블록 제목 (예: 송장 정보(INV) 2) */
export const buildExtractGroupTitle = (
  baseTitle: string,
  groupIndex: number,
  totalCount: number,
): string =>
  totalCount > 1 ? `${baseTitle} ${groupIndex + 1}` : baseTitle;

/** 아코디언 헤더 보조 텍스트 */
export const buildExtractGroupSubtitle = (
  group:
    | PostOcrFormResultsBillOfLandingOcr
    | PostOcrFormResultsPackingListOcr
    | { invoiceNo?: string; blNo?: string },
  kind: 'bl' | 'inv' | 'pl',
): string | undefined => {
  if (kind === 'bl') {
    const bl = group as PostOcrFormResultsBillOfLandingOcr;
    const parts = [bl.blNo, bl.invoiceNo]
      .map((value) => value?.trim())
      .filter(Boolean);
    return parts.length ? parts.join(' · ') : undefined;
  }

  const invoiceNo = group.invoiceNo?.trim();
  return invoiceNo || undefined;
};

/** 빈 B/L 그룹 스캐폴드 */
export const createEmptyBillOfLandingGroup =
  (): PostOcrFormResultsBillOfLandingOcr => ({
    invoiceNo: '',
    blNo: '',
    weight: '',
    pieces: '',
    shipper: '',
    consignee: '',
  });

/** draft billOfLanding — 배열 정규화 */
export const normalizeBillOfLandingGroups = (
  draft?: OcrExtractDraft,
): PostOcrFormResultsBillOfLandingOcr[] => {
  const raw = draft?.billOfLanding;
  if (!raw) return [];
  return (Array.isArray(raw) ? raw : [raw]).map((group) => ({ ...group }));
};

export const getBillOfLandingDisplayGroups = (
  draft?: OcrExtractDraft,
): PostOcrFormResultsBillOfLandingOcr[] =>
  normalizeBillOfLandingGroups(draft);

export const patchBillOfLandingField = (
  draft: OcrExtractDraft | undefined,
  groupIndex: number,
  field: string,
  value: string,
): PostOcrFormResultsBillOfLandingOcr[] => {
  const groups = normalizeBillOfLandingGroups(draft);
  const base =
    groups.length > 0 ? groups : [createEmptyBillOfLandingGroup()];
  const current = { ...(base[groupIndex] ?? createEmptyBillOfLandingGroup()) };
  current[field as keyof PostOcrFormResultsBillOfLandingOcr] = value;
  base[groupIndex] = current;
  return base;
};

export const addBillOfLandingGroup = (
  draft?: OcrExtractDraft,
): PostOcrFormResultsBillOfLandingOcr[] => {
  const groups = normalizeBillOfLandingGroups(draft);
  groups.push(createEmptyBillOfLandingGroup());
  return groups;
};

export const removeBillOfLandingGroup = (
  draft: OcrExtractDraft | undefined,
  groupIndex: number,
): PostOcrFormResultsBillOfLandingOcr[] => {
  const groups = normalizeBillOfLandingGroups(draft);
  if (groups.length <= 1) return groups;
  if (groupIndex < 0 || groupIndex >= groups.length) return groups;
  groups.splice(groupIndex, 1);
  return groups;
};

/** 빈 P/L 그룹 스캐폴드 */
export const createEmptyPackingListGroup =
  (): PostOcrFormResultsPackingListOcr => ({
    invoiceNo: '',
    pieces: '',
  });

/** draft packingList — 배열 정규화 */
export const normalizePackingListGroups = (
  draft?: OcrExtractDraft,
): PostOcrFormResultsPackingListOcr[] => {
  const raw = draft?.packingList;
  if (!raw) return [];
  return (Array.isArray(raw) ? raw : [raw]).map((group) => ({ ...group }));
};

/**
 * P/L 표시 그룹 — draft만 있고 packingList 미반영 시 편집용 빈 1건
 */
export const getPackingListDisplayGroups = (
  draft?: OcrExtractDraft,
): PostOcrFormResultsPackingListOcr[] => {
  const groups = normalizePackingListGroups(draft);
  if (groups.length) return groups;
  if (draft) return [createEmptyPackingListGroup()];
  return [];
};

export const patchPackingListField = (
  draft: OcrExtractDraft | undefined,
  groupIndex: number,
  field: string,
  value: string,
): PostOcrFormResultsPackingListOcr[] => {
  const groups = getPackingListDisplayGroups(draft);
  const current = { ...(groups[groupIndex] ?? createEmptyPackingListGroup()) };
  current[field as keyof PostOcrFormResultsPackingListOcr] = value;
  groups[groupIndex] = current;
  return groups;
};

export const addPackingListGroup = (
  draft?: OcrExtractDraft,
): PostOcrFormResultsPackingListOcr[] => {
  const groups = normalizePackingListGroups(draft);
  groups.push(createEmptyPackingListGroup());
  return groups;
};

export const removePackingListGroup = (
  draft: OcrExtractDraft | undefined,
  groupIndex: number,
): PostOcrFormResultsPackingListOcr[] => {
  const groups = normalizePackingListGroups(draft);
  if (groups.length <= 1) return groups;
  if (groupIndex < 0 || groupIndex >= groups.length) return groups;
  groups.splice(groupIndex, 1);
  return groups;
};

/** 저장 API — 단일 객체 전달용 (배열이면 첫 건) */
export const resolveBillOfLandingForUpload = (
  draft?: OcrExtractDraft,
): PostOcrFormResultsBillOfLandingOcr | undefined =>
  normalizeBillOfLandingGroups(draft)[0];

export const resolvePackingListForUpload = (
  draft?: OcrExtractDraft,
): PostOcrFormResultsPackingListOcr | undefined =>
  normalizePackingListGroups(draft)[0];
