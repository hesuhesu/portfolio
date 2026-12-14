/**
 * @file 선적서류 OCR 배치 — 추출 검증·저장 파일 조립
 * @description 업로드·목록 구성 제한 없음, OCR 실행 시 선택 파일·템플릿만 검증
 * @see useShippingDocumentOcrSession.ts
 */
import {
  buildOcrUploadPayload,
  findUploadedFileBySuffix,
  isInvoiceDocumentSuffix,
  OcrDocumentSuffix,
  resolveOcrDocumentSuffix,
  resolveUploadedDocumentCategory,
  validateOcrFileNames,
} from '../../../../common/utils/ocrDocumentFileUtils';
import type { PostOcrUploadApiForm } from '../../../../interfaces/OCR';
import type { UploadedDocumentFile } from '../features/useShippingDocumentUpload';
import type { UnifiedTemplateSelection } from './useShippingDocumentUnifiedTemplates';

const OCR_SUFFIX_ORDER: OcrDocumentSuffix[] = ['BL', 'INV', 'IP', 'PL'];

/** OCR 선택에 동일 카테고리 2건 이상이면 안내 메시지 */
export const getDuplicateSuffixInOcrSelectionMessage = (
  files: File[],
): string | null => {
  const counts = new Map<OcrDocumentSuffix, string[]>();

  files.forEach((file) => {
    const suffix = resolveOcrDocumentSuffix(file.name);
    if (!suffix) return;
    const list = counts.get(suffix) ?? [];
    list.push(file.name);
    counts.set(suffix, list);
  });

  const duplicates = [...counts.entries()].filter(
    ([, names]) => names.length > 1,
  );
  if (!duplicates.length) return null;

  return `동일 종류(BL, INV, IP, PL) 파일은 한 번에 OCR을 실행할 수 없습니다.`;
};

/** @deprecated 목록 중복 검사 제거 — getDuplicateSuffixInOcrSelectionMessage 사용 */
export const getDuplicateSuffixMessage =
  getDuplicateSuffixInOcrSelectionMessage;

/** 선택 ID 기준 OCR 대상 — 카테고리 지정 + 대기·실패·완료(재실행) */
export const getOcrTargetsFromSelection = (
  files: UploadedDocumentFile[],
  selectedIds: string[],
): UploadedDocumentFile[] => {
  const idSet = new Set(selectedIds);
  return files.filter(
    (item) =>
      idSet.has(item.id) &&
      Boolean(resolveUploadedDocumentCategory(item)) &&
      isOcrSelectableStatus(item.status),
  );
};

/** OCR 선택·실행 가능 상태 (진행중 제외) */
export const isOcrSelectableStatus = (status: UploadedDocumentFile['status']) =>
  status === 'pending' || status === 'failed' || status === 'completed';

/** @deprecated 접미사별 자동 사이클 — getOcrTargetsFromSelection 사용 */
export const getOcrCyclePendingTargets = (
  files: UploadedDocumentFile[],
): UploadedDocumentFile[] =>
  OCR_SUFFIX_ORDER.map((suffix) =>
    files.find(
      (item) =>
        item.status === 'pending' &&
        resolveUploadedDocumentCategory(item) === suffix,
    ),
  ).filter((item): item is UploadedDocumentFile => Boolean(item));

/** POST /api/ocr multipart templateId 필드 */
export type OcrTemplateIdsPayload = {
  blTemplateId?: string;
  invTemplateId?: string;
  plTemplateId?: string;
};

/** 파일 1건 기준 POST /api/ocr templateId — IP는 inv+pl, INV/PL/BL은 각 단일 */
export const buildOcrTemplateIdsPayloadForFile = (
  file: File,
  selection?: UnifiedTemplateSelection,
): OcrTemplateIdsPayload => {
  const suffix = resolveOcrDocumentSuffix(file.name);
  const blTemplateId = selection?.blTemplateId?.trim();
  const invTemplateId = selection?.invoiceTemplateId?.trim();
  const plTemplateId = selection?.plTemplateId?.trim();

  if (suffix === 'BL') {
    return blTemplateId ? { blTemplateId } : {};
  }
  if (suffix === 'INV') {
    return invTemplateId ? { invTemplateId } : {};
  }
  if (suffix === 'PL') {
    return plTemplateId ? { plTemplateId } : {};
  }
  if (suffix === 'IP') {
    return {
      ...(invTemplateId ? { invTemplateId } : {}),
      ...(plTemplateId ? { plTemplateId } : {}),
    };
  }
  return {};
};

/** 선택 OCR 대상 전체 — POST /api/ocr 1회용 templateId (유형별 병합) */
export const buildOcrTemplateIdsPayloadForTargets = (
  targetFiles: File[],
  selection?: UnifiedTemplateSelection,
): OcrTemplateIdsPayload => {
  const merged: OcrTemplateIdsPayload = {};

  targetFiles.forEach((file) => {
    const partial = buildOcrTemplateIdsPayloadForFile(file, selection);
    if (partial.blTemplateId) merged.blTemplateId = partial.blTemplateId;
    if (partial.invTemplateId) merged.invTemplateId = partial.invTemplateId;
    if (partial.plTemplateId) merged.plTemplateId = partial.plTemplateId;
  });

  return merged;
};

/** @deprecated buildOcrTemplateIdsPayloadForTargets 사용 */
export const buildOcrTemplateIdsPayload = (
  selection?: UnifiedTemplateSelection,
): OcrTemplateIdsPayload => {
  const blTemplateId = selection?.blTemplateId?.trim();
  const invTemplateId = selection?.invoiceTemplateId?.trim();
  const plTemplateId = selection?.plTemplateId?.trim();

  return {
    ...(blTemplateId ? { blTemplateId } : {}),
    ...(invTemplateId ? { invTemplateId } : {}),
    ...(plTemplateId ? { plTemplateId } : {}),
  };
};

/** OCR 선택 유형 조합 검증 — 다중 선택 시에만 */
export const validateOcrSelectionCombination = (
  targetFiles: File[],
): string | null => {
  if (targetFiles.length <= 1) return null;

  const suffixSet = new Set<OcrDocumentSuffix>();
  targetFiles.forEach((file) => {
    const suffix = resolveOcrDocumentSuffix(file.name);
    if (suffix) suffixSet.add(suffix);
  });

  const hasBL = suffixSet.has('BL');
  const hasINV = suffixSet.has('INV');
  const hasIP = suffixSet.has('IP');
  const hasPL = suffixSet.has('PL');

  if (hasBL && hasINV && hasIP && hasPL) {
    return 'B/L·Invoice·IP·P/L 4유형을 한 번에 OCR 실행할 수 없습니다.';
  }

  if (hasIP && (hasINV || hasPL)) {
    return 'IP 파일은 Invoice(INV)·P/L(PL) 파일과 함께 OCR 실행할 수 없습니다.';
  }

  return null;
};

/** 업체 선택 시 — OCR 대상 파일 1건씩 필요 템플릿 검사 */
export const validateOcrCompanyTemplates = (
  targetFiles: File[],
  companyId?: string,
  selection?: UnifiedTemplateSelection,
): string | null => {
  if (!companyId?.trim() || !targetFiles.length) return null;

  const blTemplateId = selection?.blTemplateId?.trim();
  const invoiceTemplateId = selection?.invoiceTemplateId?.trim();
  const plTemplateId = selection?.plTemplateId?.trim();

  for (const file of targetFiles) {
    const suffix = resolveOcrDocumentSuffix(file.name);
    if (suffix === 'BL' && !blTemplateId) {
      return 'B/L 템플릿을 선택해 주세요.';
    }
    if (suffix === 'INV' && !invoiceTemplateId) {
      return 'Invoice 템플릿을 선택해 주세요.';
    }
    if (suffix === 'PL' && !plTemplateId) {
      return 'P/L 템플릿을 선택해 주세요.';
    }
    if (suffix === 'IP') {
      if (!invoiceTemplateId) {
        return 'IP 파일 OCR 시 Invoice 템플릿을 선택해 주세요.';
      }
      if (!plTemplateId) {
        return 'IP 파일 OCR 시 P/L 템플릿을 선택해 주세요.';
      }
    }
  }

  return null;
};

/** OCR 실행 전 — 선택 대상 검증 (유형 조합·동일 접미사·템플릿·파일명) */
export const getOcrTargetValidationMessage = (
  targetFiles: File[],
  companyId?: string,
  selection?: UnifiedTemplateSelection,
): string | null => {
  if (targetFiles.length > 1) {
    const combinationMessage = validateOcrSelectionCombination(targetFiles);
    if (combinationMessage) return combinationMessage;

    const duplicateMessage =
      getDuplicateSuffixInOcrSelectionMessage(targetFiles);
    if (duplicateMessage) return duplicateMessage;
  }

  return (
    validateOcrCompanyTemplates(targetFiles, companyId, selection) ??
    validateOcrFileNames(targetFiles)
  );
};

/** OCR 실행 전 통합 검증 — 선택 대상만 */
export const getOcrRunValidationMessage = (
  targetFiles: File[],
  companyId?: string,
  selection?: UnifiedTemplateSelection,
): string | null =>
  getOcrTargetValidationMessage(targetFiles, companyId, selection);

/** @deprecated 목록 검증 없음 — getOcrTargetValidationMessage 사용 */
export const getOcrListValidationMessage = (
  _listFiles: File[],
): string | null => null;

/** 배치 OCR 후 IP 복합 draft 보강 대상 id */
export const collectIpTargetIds = (targets: UploadedDocumentFile[]): string[] =>
  targets
    .filter((item) => resolveUploadedDocumentCategory(item) === 'IP')
    .map((item) => item.id);

/** 추출 데이터 탭 — B/L 단독 · INV+P/L 합본 */
export type ShippingDocumentExtractTab = 'bl' | 'invPl';

const findCompletedBySuffix = (
  files: UploadedDocumentFile[],
  suffix: OcrDocumentSuffix,
) =>
  files.find(
    (item) =>
      item.status === 'completed' &&
      resolveUploadedDocumentCategory(item) === suffix,
  ) ?? null;

/** B/L 추출 대상 완료 파일 */
export const findBlExtractFile = (
  files: UploadedDocumentFile[],
): UploadedDocumentFile | null => findCompletedBySuffix(files, 'BL');

/** Invoice 추출 — _IP 우선, 없으면 _INV */
export const findInvoiceExtractFile = (
  files: UploadedDocumentFile[],
): UploadedDocumentFile | null =>
  findCompletedBySuffix(files, 'IP') ?? findCompletedBySuffix(files, 'INV');

/** P/L 추출 — _IP(복합) 우선, 없으면 _PL 단독 */
export const findPlExtractFile = (
  files: UploadedDocumentFile[],
): UploadedDocumentFile | null =>
  findCompletedBySuffix(files, 'IP') ?? findCompletedBySuffix(files, 'PL');

/** INV+P/L 탭 — 재추출 대상(중복 제거) */
export const getInvPlReExtractTargets = (
  files: UploadedDocumentFile[],
): UploadedDocumentFile[] => {
  const completed = files.filter((item) => item.status === 'completed');
  const invFile = findInvoiceExtractFile(completed);
  const plOnly = findCompletedBySuffix(completed, 'PL');
  const seen = new Set<string>();
  const targets: UploadedDocumentFile[] = [];

  [invFile, plOnly].forEach((file) => {
    if (!file || seen.has(file.id)) return;
    seen.add(file.id);
    targets.push(file);
  });

  return targets;
};

/** INV+P/L 탭에 표시할 추출 데이터 존재 여부 */
export const hasInvPlExtractData = (files: UploadedDocumentFile[]): boolean =>
  Boolean(findInvoiceExtractFile(files)) ||
  Boolean(findCompletedBySuffix(files, 'PL')) ||
  Boolean(findCompletedBySuffix(files, 'IP'));

/** 추출 탭별 대표 파일 — invPl은 B/L 전용, INV+P/L은 findInvoice/Pl 사용 */
export const findExtractFileForTab = (
  files: UploadedDocumentFile[],
  tab: ShippingDocumentExtractTab,
): UploadedDocumentFile | null => {
  if (tab === 'bl') return findBlExtractFile(files);
  return findInvoiceExtractFile(files);
};

/** 저장용 완료 파일 — 접미사별 blFile / invFile(_INV) / ipFile(_IP) / plFile(_PL) */
export const findCompletedFilesForSave = (files: UploadedDocumentFile[]) => {
  const completed = files.filter((item) => item.status === 'completed');

  const blFile =
    findUploadedFileBySuffix(completed, 'BL') ??
    completed.find(
      (item) => resolveUploadedDocumentCategory(item) === 'BL',
    ) ??
    null;

  const invFile = findUploadedFileBySuffix(completed, 'INV') ?? null;

  const ipFile = findUploadedFileBySuffix(completed, 'IP') ?? null;

  const plFile = findUploadedFileBySuffix(completed, 'PL') ?? null;

  return { blFile, invFile, ipFile, plFile, completed };
};

import {
  formatNumberInputWithCommas,
  stripCommas,
} from '../../../../common/utils/format';

const isBlankInvoiceNo = (value?: string | null) => !value?.trim();

const NUMERIC_INPUT_FINAL_PATTERN = /^\d+(?:\.\d{1,3})?$/;

/**
 * 숫자 입력값 정규화 + 천 단위 콤마 표시
 * - 숫자·점(.)만 허용, 소수점 3자리 제한
 * - 정수부에 콤마 삽입 (입력 중에도 표시)
 */
export const sanitizeNumericInput = (value: string): string => {
  const filtered = value.replace(/[^\d.]/g, '');
  const firstDotIndex = filtered.indexOf('.');

  if (firstDotIndex < 0) {
    return formatNumberInputWithCommas(filtered, { allowDecimal: false });
  }

  const integerPart = filtered.slice(0, firstDotIndex);
  const decimalPart = filtered
    .slice(firstDotIndex + 1)
    .replace(/\./g, '')
    .slice(0, 3);
  const intFormatted = formatNumberInputWithCommas(integerPart, {
    allowDecimal: false,
  });

  return `${intFormatted}.${decimalPart}`;
};

/** 수량·금액 등 숫자 필드 표시용 (빈 값 → '') */
export const formatNumericDisplayValue = (
  value?: string | number | null,
): string => {
  if (value === null || value === undefined || value === '') return '';
  return sanitizeNumericInput(String(value));
};

/** 숫자 입력이 비어 있는지 (선택 필드는 빈 값 허용) */
const isBlankNumericInput = (value?: string | number | null): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'number') return false;
  return !stripCommas(value).trim();
};

/**
 * 문자열/숫자 입력을 최종 숫자로 변환 가능한지 검사
 * - 빈 값(''/공백/null/undefined): 허용 (필수값 아님)
 * - 값이 있으면: 숫자·점(.)만, 소수 3자리까지 (콤마는 허용 후 제거)
 */
export const isParsableNumericInput = (
  value?: string | number | null,
): boolean => {
  if (typeof value === 'number') {
    return Number.isFinite(value);
  }

  // 선택 필드 — 미입력은 형식 오류로 보지 않음
  const normalized = stripCommas(value ?? '').trim();
  if (!normalized) return true;
  if (!NUMERIC_INPUT_FINAL_PATTERN.test(normalized)) return false;

  const parsed = Number(normalized);
  return Number.isFinite(parsed);
};

/** 저장 시 숫자형 강제: 소수점 3자리 반올림 (빈 값은 변환하지 않음) */
const toFixed3Number = (value?: string | number | null): number | undefined => {
  // 빈 값을 0으로 바꾸지 않기 위해 변환 대상에서 제외
  if (isBlankNumericInput(value)) return undefined;
  if (!isParsableNumericInput(value)) return undefined;
  const numeric =
    typeof value === 'number' ? value : Number(stripCommas(value).trim());
  return Number(numeric.toFixed(3));
};

/**
 * 저장 페이로드 Invoice No 검증
 * B/L은 invoiceNo·blNo 모두 필수, Invoice 그룹·P/L invoiceNo도 필수로 본다.
 */
export const hasRequiredInvoiceNosForSave = (
  files: UploadedDocumentFile[],
): boolean => {
  const payload = buildBatchSavePayload(files);
  if (!payload) return false;

  const { ocrResults } = payload;

  if (
    ocrResults.billOfLanding?.some(
      (group) =>
        isBlankInvoiceNo(group.invoiceNo) || isBlankInvoiceNo(group.blNo),
    )
  ) {
    return false;
  }

  if (ocrResults.invoice?.some((group) => isBlankInvoiceNo(group.invoiceNo))) {
    return false;
  }

  if (
    ocrResults.packingList?.some((group) => isBlankInvoiceNo(group.invoiceNo))
  ) {
    return false;
  }

  return true;
};

/**
 * 저장 페이로드 숫자형 필드 형식 검증 (필수 아님 — 빈 값 허용)
 * - BL: weight, pieces
 * - INV: invoiceTotal, lines[].quantity, lines[].unitPrice, lines[].extendedPrice
 * - PL: pieces
 * - 값이 있을 때만 숫자·소수점(최대 3자리) 형식 검사
 */
export const hasRequiredNumericFieldsForSave = (
  files: UploadedDocumentFile[],
): boolean => {
  const payload = buildBatchSavePayload(files);
  if (!payload) return false;

  const { ocrResults } = payload;

  if (
    ocrResults.billOfLanding?.some(
      (group) =>
        !isParsableNumericInput(group.weight) ||
        !isParsableNumericInput(group.pieces),
    )
  ) {
    return false;
  }

  if (
    ocrResults.invoice?.some((group) => {
      if (!isParsableNumericInput(group.invoiceTotal)) {
        return true;
      }

      return (group.lines ?? []).some(
        (line) =>
          !isParsableNumericInput(line.quantity) ||
          !isParsableNumericInput(line.unitPrice) ||
          !isParsableNumericInput(line.extendedPrice),
      );
    })
  ) {
    return false;
  }

  if (
    ocrResults.packingList?.some(
      (group) => !isParsableNumericInput(group.pieces),
    )
  ) {
    return false;
  }

  return true;
};

/** 저장 가능 — 완료 1건 이상 + Invoice/P/L Invoice No 필수값 충족 */
export const canSaveCompletedBatch = (
  files: UploadedDocumentFile[],
): boolean => {
  if (!findCompletedFilesForSave(files).completed.length) return false;
  return (
    hasRequiredInvoiceNosForSave(files) && hasRequiredNumericFieldsForSave(files)
  );
};

/** OCR 완료 파일 일괄 저장 페이로드 — 파일 접미사에 맞는 multipart 필드 사용 */
export const buildBatchSavePayload = (
  files: UploadedDocumentFile[],
  companyId?: string,
): PostOcrUploadApiForm | null => {
  const { blFile, invFile, ipFile, plFile, completed } =
    findCompletedFilesForSave(files);
  if (!completed.length) return null;

  const payload = buildOcrUploadPayload({ blFile, invFile, ipFile, plFile });
  const normalizedCompanyId = companyId?.trim();
  if (normalizedCompanyId) {
    payload.companyId = normalizedCompanyId;
  }

  if (payload.ocrResults.billOfLanding) {
    payload.ocrResults.billOfLanding.forEach((group) => {
      const normalizedWeight = toFixed3Number(group.weight);
      if (normalizedWeight !== undefined) {
        group.weight = normalizedWeight;
      }

      const normalizedPieces = toFixed3Number(group.pieces);
      if (normalizedPieces !== undefined) {
        group.pieces = normalizedPieces;
      }
    });
  }

  payload.ocrResults.invoice?.forEach((group) => {
    const normalizedInvoiceTotal = toFixed3Number(group.invoiceTotal);
    if (normalizedInvoiceTotal !== undefined) {
      group.invoiceTotal = normalizedInvoiceTotal;
    }

    group.lines?.forEach((line) => {
      const normalizedQuantity = toFixed3Number(line.quantity);
      if (normalizedQuantity !== undefined) {
        line.quantity = normalizedQuantity;
      }

      const normalizedUnitPrice = toFixed3Number(line.unitPrice);
      if (normalizedUnitPrice !== undefined) {
        line.unitPrice = normalizedUnitPrice;
      }

      const normalizedExtendedPrice = toFixed3Number(line.extendedPrice);
      if (normalizedExtendedPrice !== undefined) {
        line.extendedPrice = normalizedExtendedPrice;
      }
    });
  });

  if (payload.ocrResults.packingList) {
    payload.ocrResults.packingList.forEach((group) => {
      const normalizedPieces = toFixed3Number(group.pieces);
      if (normalizedPieces !== undefined) {
        group.pieces = normalizedPieces;
      }
    });
  }

  return payload;
};

/** 목록에 접미사 중복 여부 */
export const hasDuplicateSuffixInList = (
  files: UploadedDocumentFile[],
): boolean =>
  Boolean(getDuplicateSuffixMessage(files.map((item) => item.file)));
