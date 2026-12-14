/**
 * @file 원본 데이터 비교 테이블 정렬·표시
 * @description 클라이언트 정렬 + 숫자 fieldKey 천 단위 콤마
 * @see CompareOriginData.tsx
 * @see format.ts — formatComma
 */
import { WorkProgressOriginDataComparisonItem } from './workProgressOriginDataTypes';
import { formatComma } from '../../../../common/utils/format';
import {
  getNextTableSort,
  getTableSortClass,
} from '../../../../common/utils/tableSort';

/** 수량·단가·금액 등 — 세번·품번·코드성 fieldKey는 제외 */
const ORIGIN_DATA_NUMERIC_FIELD_KEYS = new Set([
  'quantity',
  'qty',
  'unit_price',
  'unitPrice',
  'extended_price',
  'extendedPrice',
  'invoice_total',
  'invoiceTotal',
  'pieces',
  'amount',
  'paymentAmount',
  'linePaymentAmountTotal',
  'weight',
  'total_weight',
  'totalWeight',
]);

export type WorkProgressOriginDataSortBy =
  | 'fieldLabel'
  | 'matched'
  | 'leftValue'
  | 'rightValue';

export type WorkProgressOriginDataSortColumn = {
  id: WorkProgressOriginDataSortBy;
  label: string;
  align?: 'left' | 'right';
};

const compareString = (a?: string, b?: string) =>
  (a ?? '').localeCompare(b ?? '', 'ko', { numeric: true });

const compareMatched = (a?: boolean, b?: boolean) =>
  Number(Boolean(a)) - Number(Boolean(b));

const compareItems = (
  a: WorkProgressOriginDataComparisonItem,
  b: WorkProgressOriginDataComparisonItem,
  sortBy: WorkProgressOriginDataSortBy,
): number => {
  switch (sortBy) {
    case 'fieldLabel':
      return compareString(a.fieldLabel, b.fieldLabel);
    case 'matched':
      return compareMatched(a.matched, b.matched);
    case 'leftValue':
      return compareString(
        a.leftValue ?? a.currentValue,
        b.leftValue ?? b.currentValue,
      );
    case 'rightValue':
      return compareString(
        a.rightValue ?? a.masterValue,
        b.rightValue ?? b.masterValue,
      );
    default:
      return 0;
  }
};

export const getWorkProgressOriginDataSortClass = getTableSortClass;

export const getNextWorkProgressOriginDataSort = (
  columnId: WorkProgressOriginDataSortBy,
  sortBy?: string,
  sortDirection?: string,
): {
  sortBy: WorkProgressOriginDataSortBy | '';
  sortDirection: 'ASC' | 'DESC' | '';
} => getNextTableSort(columnId, sortBy, sortDirection);

/** 클라이언트 정렬 — 미지정 시 fieldLabel ASC */
export const sortWorkProgressOriginDataItems = (
  items: WorkProgressOriginDataComparisonItem[],
  sortBy?: WorkProgressOriginDataSortBy | '',
  sortDirection?: 'ASC' | 'DESC' | '',
): WorkProgressOriginDataComparisonItem[] => {
  const resolvedSortBy: WorkProgressOriginDataSortBy = sortBy || 'fieldLabel';
  const resolvedDirection = sortBy ? sortDirection || 'ASC' : 'ASC';
  const directionMultiplier = resolvedDirection === 'ASC' ? 1 : -1;

  return [...items].sort(
    (a, b) =>
      compareItems(a, b, resolvedSortBy) * directionMultiplier ||
      compareItems(a, b, 'fieldLabel'),
  );
};

/**
 * 원본 데이터 비교 셀 표시.
 * 빈값 → `-`, 숫자 fieldKey → 천 단위 콤마 (HS CODE·품번 등은 원문 유지)
 */
export const displayOriginDataValue = (
  value?: string | null,
  fieldKey?: string | null,
) => {
  const trimmed = value?.trim();
  if (!trimmed) return '-';

  if (fieldKey && ORIGIN_DATA_NUMERIC_FIELD_KEYS.has(fieldKey)) {
    return formatComma(trimmed) || trimmed;
  }

  return trimmed;
};

/** INV 내부 검증 detailText — `$1234.56` → `$1,234.56` */
export const formatInvInternalDetailText = (detailText?: string | null) => {
  const trimmed = detailText?.trim();
  if (!trimmed) return '-';

  return trimmed.replace(/\$(\d+(?:\.\d+)?)/g, (_, num: string) => {
    return `$${formatComma(num) || num}`;
  });
};
