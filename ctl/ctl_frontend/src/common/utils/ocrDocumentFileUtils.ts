/**
 * @file 선적 서류 OCR 파일명·업로드 페이로드 유틸
 * @description 문서 카테고리(BL/INV/IP/PL) + 백엔드용 파일명 접미사 보정
 * @see ctl_backend .../ocr/support/ShippingDocumentFileNameSupport.java
 */
import {
  PostOcrFormResults,
  PostOcrFormResultsBillOfLandingOcr,
  PostOcrFormResultsInvoiceOcr,
  PostOcrFormResultsInvoiceOcrLines,
  PostOcrFormResultsPackingListOcr,
  PostOcrUploadApiForm,
  PostOcrUploadApiFormOcrResults,
  PostOcrUploadApiFormOcrResultsInvoice,
  PostOcrUploadApiFormOcrResultsInvoiceLines,
} from '../../interfaces/OCR';

export type OcrDocumentSuffix = 'BL' | 'INV' | 'IP' | 'PL';

export interface OcrUploadFileRef {
  id: string;
  file: File;
  documentCategory?: OcrDocumentSuffix | null;
  extractDraft?: any;
}

export const OCR_SUFFIX_ERROR_MESSAGE =
  '파일 종류(BL, INV, IP, PL)를 선택해 주세요.';

/** 업로드 시 선택하는 문서 카테고리 옵션 */
export const OCR_DOCUMENT_CATEGORY_OPTIONS: {
  value: OcrDocumentSuffix;
  label: string;
  description: string;
}[] = [
  { value: 'BL', label: 'B/L', description: 'Bill of Lading' },
  { value: 'INV', label: 'INV', description: 'Invoice' },
  { value: 'IP', label: 'IP', description: 'Invoice + P/L 합본' },
  { value: 'PL', label: 'P/L', description: 'Packing List' },
];

export const getOcrDocumentCategoryLabel = (
  category: OcrDocumentSuffix | null | undefined,
): string => {
  if (!category) return '-';
  return (
    OCR_DOCUMENT_CATEGORY_OPTIONS.find((item) => item.value === category)
      ?.label ?? category
  );
};

const stripExtension = (fileName: string) => {
  const dotIndex = fileName.lastIndexOf('.');
  if (dotIndex <= 0) return fileName;
  return fileName.substring(0, dotIndex);
};

const getExtension = (fileName: string) => {
  const dotIndex = fileName.lastIndexOf('.');
  if (dotIndex <= 0) return '';
  return fileName.substring(dotIndex);
};

/** 파일명 접미사로 문서 유형 판별 (_BL, _INV, _IP, _PL) — 백엔드와 동일 순서 */
export const resolveOcrDocumentSuffix = (
  fileName?: string | null,
): OcrDocumentSuffix | null => {
  if (!fileName) return null;
  const base = stripExtension(fileName).toUpperCase();
  if (base.endsWith('_BL')) return 'BL';
  if (base.endsWith('_INV')) return 'INV';
  if (base.endsWith('_IP')) return 'IP';
  if (base.endsWith('_PL')) return 'PL';
  return null;
};

/**
 * 업로드 항목의 문서 카테고리
 * - 선택 모달로 지정한 documentCategory 우선
 * - 없으면 파일명 접미사(레거시·복원)로 판별
 */
export const resolveUploadedDocumentCategory = (item: {
  documentCategory?: OcrDocumentSuffix | null;
  file: { name: string };
}): OcrDocumentSuffix | null =>
  item.documentCategory ?? resolveOcrDocumentSuffix(item.file.name);

/**
 * 백엔드 OCR/저장 API는 파일명 접미사가 필요하므로
 * 선택 카테고리에 맞게 `_BL` 등을 보정한 File을 반환
 */
export const withOcrDocumentSuffix = (
  file: File,
  category: OcrDocumentSuffix,
): File => {
  const current = resolveOcrDocumentSuffix(file.name);
  if (current === category) return file;

  const ext = getExtension(file.name);
  let base = stripExtension(file.name);

  // 기존 접미사가 다른 유형이면 제거 후 재부여
  if (current) {
    base = base.replace(new RegExp(`_${current}$`, 'i'), '');
  }

  const nextName = `${base}_${category}${ext}`;
  return new File([file], nextName, {
    type: file.type,
    lastModified: file.lastModified,
  });
};

/** Invoice 단독(_INV) · Invoice+P/L 합본(_IP) */
export const isInvoiceDocumentSuffix = (
  suffix: OcrDocumentSuffix | null,
): suffix is 'INV' | 'IP' => suffix === 'INV' || suffix === 'IP';

/** 단일·배열 응답을 배열로 정규화 */
const asOcrItemArray = <T>(source?: T | T[] | null): T[] => {
  if (source == null) return [];
  return Array.isArray(source) ? source : [source];
};

const cloneInvoiceLine = (
  line: PostOcrFormResultsInvoiceOcrLines,
): PostOcrFormResultsInvoiceOcrLines => ({
  ...line,
  quantity: normalizeNumericForUpload(line.quantity),
  unitPrice: normalizeNumericForUpload(line.unitPrice),
  extendedPrice: normalizeNumericForUpload(line.extendedPrice),
});

const cloneInvoiceGroup = (
  group: PostOcrFormResultsInvoiceOcr,
): PostOcrFormResultsInvoiceOcr => ({
  ...group,
  invoiceTotal: normalizeNumericForUpload(group.invoiceTotal),
  lines: group.lines?.map(cloneInvoiceLine),
});

const cloneBillOfLanding = (
  item: PostOcrFormResultsBillOfLandingOcr,
): PostOcrFormResultsBillOfLandingOcr => ({
  ...item,
  weight: normalizeNumericForUpload(item.weight),
  pieces: normalizeNumericForUpload(item.pieces),
});

const clonePackingList = (
  item: PostOcrFormResultsPackingListOcr,
): PostOcrFormResultsPackingListOcr => ({
  ...item,
  pieces: normalizeNumericForUpload(item.pieces),
});

/**
 * 숫자 문자열 저장 정규화
 * - 천단위 콤마 제거
 * - `.31` 형태는 `0.31`로 보정
 * - 빈 값은 '' 유지
 */
const normalizeNumericForUpload = (value?: string | null) => {
  const trimmed = value?.trim() ?? '';
  if (!trimmed) return '';

  const withoutComma = trimmed.replace(/,/g, '');

  if (withoutComma.startsWith('-.')) {
    return `-0${withoutComma.slice(1)}`;
  }

  if (withoutComma.startsWith('.')) {
    return `0${withoutComma}`;
  }

  return withoutComma;
};

/** OCR API 응답 1건 → 편집용 draft (BL·P/L은 항상 배열) */
export const buildExtractDraftFromOcrResult = (
  result: PostOcrFormResults,
): any => {
  const billOfLanding = asOcrItemArray(result.billOfLandingOcr).map(
    cloneBillOfLanding,
  );
  const packingList = asOcrItemArray(result.packingListOcr).map(
    clonePackingList,
  );

  return {
    billOfLanding: billOfLanding.length ? billOfLanding : undefined,
    invoice: result.invoiceOcr?.length
      ? result.invoiceOcr.map(cloneInvoiceGroup)
      : undefined,
    packingList: packingList.length ? packingList : undefined,
  };
};

const toUploadBillOfLandingItem = (
  item?: PostOcrFormResultsBillOfLandingOcr,
): NonNullable<PostOcrUploadApiFormOcrResults['billOfLanding']>[number] => ({
  invoiceNo: item?.invoiceNo ?? '',
  blNo: item?.blNo ?? '',
  weight: normalizeNumericForUpload(item?.weight),
  pieces: normalizeNumericForUpload(item?.pieces),
  shipper: item?.shipper ?? '',
  consignee: item?.consignee ?? '',
  type: item?.type ?? '',
});

const toUploadBillOfLanding = (
  source?:
    | PostOcrFormResultsBillOfLandingOcr
    | PostOcrFormResultsBillOfLandingOcr[],
): PostOcrUploadApiFormOcrResults['billOfLanding'] =>
  asOcrItemArray(source).map(toUploadBillOfLandingItem);

const toUploadInvoiceLine = (
  source?: PostOcrFormResultsInvoiceOcrLines,
): PostOcrUploadApiFormOcrResultsInvoiceLines => ({
  materialNo: source?.materialNo ?? '',
  quantity: normalizeNumericForUpload(source?.quantity),
  uom: source?.uom ?? '',
  coo: source?.coo ?? '',
  unitPrice: normalizeNumericForUpload(source?.unitPrice),
  extendedPrice: normalizeNumericForUpload(source?.extendedPrice),
  hsCode: source?.hsCode ?? '',
  lineNo: source?.lineNo ?? '',
});

const toUploadInvoiceGroup = (
  source: PostOcrFormResultsInvoiceOcr,
): PostOcrUploadApiFormOcrResultsInvoice => ({
  invoiceNo: source.invoiceNo ?? '',
  invoiceTotal: normalizeNumericForUpload(source.invoiceTotal),
  exporter: source.exporter ?? '',
  consignee: source.consignee ?? '',
  lines: (source.lines ?? []).map(toUploadInvoiceLine),
});

const toUploadInvoiceGroups = (
  source?: PostOcrFormResultsInvoiceOcr[],
): PostOcrUploadApiFormOcrResults['invoice'] =>
  (source ?? []).map(toUploadInvoiceGroup);

const toUploadPackingListItem = (
  item?: PostOcrFormResultsPackingListOcr,
): NonNullable<PostOcrUploadApiFormOcrResults['packingList']>[number] => ({
  invoiceNo: item?.invoiceNo ?? '',
  pieces: normalizeNumericForUpload(item?.pieces),
});

const toUploadPackingList = (
  source?:
    | PostOcrFormResultsPackingListOcr
    | PostOcrFormResultsPackingListOcr[],
): NonNullable<PostOcrUploadApiFormOcrResults['packingList']> =>
  asOcrItemArray(source).map(toUploadPackingListItem);

/** 업로드 목록에서 카테고리(접미사)별 첫 파일 (선택 파일 우선) */
export const findUploadedFileBySuffix = (
  files: OcrUploadFileRef[],
  suffix: OcrDocumentSuffix,
  preferredId?: string | null,
): OcrUploadFileRef | null => {
  if (preferredId) {
    const preferred = files.find((item) => item.id === preferredId);
    if (
      preferred &&
      resolveUploadedDocumentCategory(preferred) === suffix
    ) {
      return preferred;
    }
  }
  return (
    files.find(
      (item) => resolveUploadedDocumentCategory(item) === suffix,
    ) ?? null
  );
};

export interface BuildOcrUploadPayloadInput {
  blFile?: OcrUploadFileRef | null;
  invFile?: OcrUploadFileRef | null;
  ipFile?: OcrUploadFileRef | null;
  plFile?: OcrUploadFileRef | null;
}

/** 선택 파일 1건 기준 POST /api/ocr/upload multipart body */
export const buildOcrUploadPayloadForFile = (
  file: OcrUploadFileRef,
  companyId?: string,
): PostOcrUploadApiForm => {
  const suffix = resolveUploadedDocumentCategory(file);
  const normalizedCompanyId = companyId?.trim();

  if (suffix === 'BL') {
    return {
      ...(normalizedCompanyId ? { companyId: normalizedCompanyId } : {}),
      blFile: file.file,
      ocrResults: {
        billOfLanding: toUploadBillOfLanding(file.extractDraft?.billOfLanding),
      },
    };
  }

  if (suffix === 'INV') {
    return {
      ...(normalizedCompanyId ? { companyId: normalizedCompanyId } : {}),
      invFile: file.file,
      ocrResults: {
        invoice: toUploadInvoiceGroups(file.extractDraft?.invoice),
      },
    };
  }

  if (suffix === 'IP') {
    const ocrResults: PostOcrUploadApiFormOcrResults = {
      invoice: toUploadInvoiceGroups(file.extractDraft?.invoice),
    };
    if (file.extractDraft?.packingList) {
      ocrResults.packingList = toUploadPackingList(
        file.extractDraft.packingList,
      );
    }
    return {
      ...(normalizedCompanyId ? { companyId: normalizedCompanyId } : {}),
      ipFile: file.file,
      ocrResults,
    };
  }

  if (suffix === 'PL') {
    return {
      ...(normalizedCompanyId ? { companyId: normalizedCompanyId } : {}),
      plFile: file.file,
      ocrResults: {
        packingList: toUploadPackingList(file.extractDraft?.packingList),
      },
    };
  }

  throw new Error('지원하지 않는 파일 유형입니다.');
};

/** POST /api/ocr/upload multipart body 조립 (복수 유형 일괄) */
export const buildOcrUploadPayload = ({
  blFile,
  invFile,
  ipFile,
  plFile,
}: BuildOcrUploadPayloadInput): PostOcrUploadApiForm => {
  const ocrResults: PostOcrUploadApiFormOcrResults = {};

  const payload: PostOcrUploadApiForm = { ocrResults };

  if (blFile) {
    payload.blFile = blFile.file;
    ocrResults.billOfLanding = toUploadBillOfLanding(
      blFile.extractDraft?.billOfLanding,
    );
  }

  if (invFile) {
    payload.invFile = invFile.file;
    ocrResults.invoice = toUploadInvoiceGroups(invFile.extractDraft?.invoice);
  }

  if (ipFile) {
    payload.ipFile = ipFile.file;
    ocrResults.invoice = toUploadInvoiceGroups(ipFile.extractDraft?.invoice);
    if (ipFile.extractDraft?.packingList) {
      ocrResults.packingList = toUploadPackingList(
        ipFile.extractDraft.packingList,
      );
    }
  }

  if (plFile) {
    payload.plFile = plFile.file;
    ocrResults.packingList = toUploadPackingList(
      plFile.extractDraft?.packingList,
    );
  }

  return payload;
};

/** OCR 실행 대상 파일명 유효성 — 카테고리(접미사) 미부여 건 */
export const validateOcrFileNames = (files: File[]): string | null => {
  const invalid = files.filter((file) => !resolveOcrDocumentSuffix(file.name));
  if (!invalid.length) return null;
  return `${OCR_SUFFIX_ERROR_MESSAGE}`;
};
