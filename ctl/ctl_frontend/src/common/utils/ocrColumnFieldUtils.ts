/**
 * @file OCR 템플릿 컬럼 필드 정의
 * @description 문서유형별 columnName(snake_case) ↔ OCR draft fieldKey(camelCase) ↔ 기본 라벨
 * @see OcrColumnNameValidator.java — 백엔드 허용 컬럼 목록
 * @see shipping-document-upload/features/Tab1.tsx, Tab2.tsx — 추출 데이터 기본 라벨
 */
import {
  normalizeTemplateDocumentType,
  type TemplateDocumentTypeCode,
} from './templateDocumentTypeUtils';

export interface OcrColumnFieldDef {
  /** API·DB 컬럼명 (snake_case) */
  columnName: string;
  /** POST /api/ocr · upload draft 객체 키 (camelCase) */
  fieldKey: string;
  /** 추출 UI 기본 표시 라벨 */
  defaultLabel: string;
}

/** snake_case → camelCase (OcrColumnNameSupport.toJsonKey 와 동일 규칙) */
export const snakeToCamelCase = (columnName: string): string => {
  const trimmed = columnName.trim().toLowerCase();
  const parts = trimmed.split('_').filter(Boolean);
  if (parts.length === 0) return columnName;

  return parts
    .map((part, index) =>
      index === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1),
    )
    .join('');
};

const BL_FIELDS: OcrColumnFieldDef[] = [
  {
    columnName: 'invoice_no',
    fieldKey: 'invoiceNo',
    defaultLabel: 'Invoice No.',
  },
  { columnName: 'bl_no', fieldKey: 'blNo', defaultLabel: 'B/L No (AWB No)' },
  { columnName: 'weight', fieldKey: 'weight', defaultLabel: '중량 (Weight)' },
  {
    columnName: 'pieces',
    fieldKey: 'pieces',
    defaultLabel: '포장 수량 (Pieces)',
  },
  {
    columnName: 'shipper',
    fieldKey: 'shipper',
    defaultLabel: 'Shipper (발송자)',
  },
  {
    columnName: 'consignee',
    fieldKey: 'consignee',
    defaultLabel: 'Consignee',
  },
  { columnName: 'type', fieldKey: 'type', defaultLabel: 'Type' },
];

const INV_FIELDS: OcrColumnFieldDef[] = [
  {
    columnName: 'invoice_no',
    fieldKey: 'invoiceNo',
    defaultLabel: 'Invoice No.',
  },
  {
    columnName: 'material_no',
    fieldKey: 'materialNo',
    defaultLabel: 'Material No (Part Number)',
  },
  { columnName: 'quantity', fieldKey: 'quantity', defaultLabel: 'Quantity' },
  { columnName: 'uom', fieldKey: 'uom', defaultLabel: 'UOM' },
  {
    columnName: 'unit_price',
    fieldKey: 'unitPrice',
    defaultLabel: 'Unit Price',
  },
  { columnName: 'coo', fieldKey: 'coo', defaultLabel: 'COO (원산지)' },
  {
    columnName: 'invoice_total',
    fieldKey: 'invoiceTotal',
    defaultLabel: 'Invoice Total',
  },
  { columnName: 'hs_code', fieldKey: 'hsCode', defaultLabel: 'HS코드' },
  { columnName: 'exporter', fieldKey: 'exporter', defaultLabel: 'Exporter' },
  {
    columnName: 'consignee',
    fieldKey: 'consignee',
    defaultLabel: 'Consignee',
  },
];

const PL_FIELDS: OcrColumnFieldDef[] = [
  {
    columnName: 'invoice_no',
    fieldKey: 'invoiceNo',
    defaultLabel: 'Invoice No.',
  },
  {
    columnName: 'pieces',
    fieldKey: 'pieces',
    defaultLabel: 'Pieces (총 포장 수량)',
  },
];

const FIELDS_BY_DOC_TYPE: Record<
  TemplateDocumentTypeCode,
  OcrColumnFieldDef[]
> = {
  BL: BL_FIELDS,
  INV: INV_FIELDS,
  PL: PL_FIELDS,
};

/** 문서유형에 따른 OCR 필드 정의 목록 */
export const getOcrColumnFieldDefs = (
  documentType?: string | null,
): OcrColumnFieldDef[] => {
  const code = normalizeTemplateDocumentType(documentType);
  if (!code) return [];
  return FIELDS_BY_DOC_TYPE[code];
};

/** 템플릿 OCR 컬럼 → fieldKey별 사용자 지정 표시명 맵 */
export const buildOcrFieldLabelMap = (
  ocrColumns:
    | { columnName?: string; name?: string; order?: number }[]
    | undefined,
  documentType?: string | null,
): Record<string, string> => {
  const map: Record<string, string> = {};
  const defs = getOcrColumnFieldDefs(documentType);
  const legacyColumns: { name?: string; order?: number }[] = [];

  for (const column of ocrColumns ?? []) {
    if (!column.name?.trim()) continue;

    if (column.columnName?.trim()) {
      map[snakeToCamelCase(column.columnName)] = column.name.trim();
      continue;
    }

    // columnName 미설정(레거시) — order 기반으로 문서유형 필드 순서에 매칭
    legacyColumns.push(column);
  }

  if (legacyColumns.length > 0 && defs.length > 0) {
    const sortedLegacy = [...legacyColumns].sort(
      (a, b) => (a.order ?? 0) - (b.order ?? 0),
    );
    const availableDefs = defs.filter((def) => !map[def.fieldKey]);

    sortedLegacy.forEach((column, index) => {
      const def = availableDefs[index];
      if (def && column.name?.trim()) {
        map[def.fieldKey] = column.name.trim();
      }
    });
  }

  return map;
};

const UI_ONLY_FIELD_LABELS: Record<string, string> = {
  extendedPrice: 'Extended Price (금액)',
  lineNo: 'Line No.',
};

/**
 * 선적서류 업로드 추출 UI 정적 라벨 — 퍼블(ShipDocUploadPublish) · defaultLabel 기준
 * 템플릿 ocrColumns API 표시명은 사용하지 않음
 */
export const getOcrExtractFieldLabel = (
  fieldKey: string,
  documentType?: string | null,
): string => {
  const def = getOcrColumnFieldDefs(documentType).find(
    (item) => item.fieldKey === fieldKey,
  );
  if (def) return def.defaultLabel;
  return UI_ONLY_FIELD_LABELS[fieldKey] ?? fieldKey;
};

/** @deprecated 추출 UI는 getOcrExtractFieldLabel 사용 — 템플릿 관리 등에서만 labelMap 연동 시 사용 */
export const resolveOcrFieldDisplayLabel = (
  fieldKey: string,
  labelMap: Record<string, string>,
  documentType?: string | null,
): string => {
  if (labelMap[fieldKey]) return labelMap[fieldKey];
  const def = getOcrColumnFieldDefs(documentType).find(
    (item) => item.fieldKey === fieldKey,
  );
  if (def) return def.defaultLabel;
  return UI_ONLY_FIELD_LABELS[fieldKey] ?? fieldKey;
};

export interface OcrColumnSelectOption {
  value: string;
  label: string;
}

/**
 * columnName 셀렉트 옵션 — 이미 다른 행에서 사용 중인 값은 제외(현재 행 값은 유지)
 */
export const buildOcrColumnNameSelectOptions = (
  documentType: string | null | undefined,
  usedColumnNames: string[],
  currentColumnName?: string,
): OcrColumnSelectOption[] => {
  const used = new Set(
    usedColumnNames.filter((name) => name && name !== currentColumnName),
  );
  const defs = getOcrColumnFieldDefs(documentType);

  const available = defs.filter((def) => !used.has(def.columnName));
  const placeholder = { value: '', label: '선택' };

  if (available.length === 0 && !currentColumnName) {
    return [placeholder];
  }

  return [
    placeholder,
    ...available.map((def) => ({
      value: def.columnName,
      label: def.defaultLabel,
    })),
  ];
};

/** 아직 매핑되지 않은 첫 columnName (컬럼 추가 시 기본값) */
export const findFirstAvailableOcrColumnName = (
  documentType: string | null | undefined,
  usedColumnNames: string[],
): string | null => {
  const used = new Set(usedColumnNames.filter(Boolean));
  const next = getOcrColumnFieldDefs(documentType).find(
    (def) => !used.has(def.columnName),
  );
  return next?.columnName ?? null;
};

/** 문서유형별 최대 OCR 컬럼 수 (= 셀렉트 옵션 수) */
export const getMaxOcrColumnCount = (documentType?: string | null): number =>
  getOcrColumnFieldDefs(documentType).length;
