/**
 * @file 품목(Part) 동적 컬럼 헬퍼
 * @description 컬럼 정의 API·행 values 매핑·모달 초안 변환
 * @see EditPartMasterColumnsModal — 컬럼 수정 모달
 * @see Tab2 — 품목 목록·등록/수정 폼
 */

import {
  GetCompanyCompanyIdPartMasterColumnsForm,
  GetCompanyCompanyIdPartMasterRowsFormContents,
  GetCompanyCompanyIdPartMasterRowsFormContentsValues,
  PostCompanyCompanyIdPartMasterRowsApiFormValues,
} from '../../../../interfaces/파트마스터';
import {
  formatComma,
  formatNumberInputWithCommas,
  stripCommas,
} from '../../../../common/utils/format';

/** 컬럼 수정 모달에서 편집하는 로컬 초안 */
export type PartMasterColumnDraft = {
  /** React key·로컬 식별자 */
  draftId: string;
  /** 서버 컬럼 정의 PK (신규 행은 없음) */
  columnDefId?: number;
  /** 화면/엑셀 헤더 */
  label: string;
  /** STRING | NUMBER */
  dataType: string;
  /** 저장 시 삭제 대상 */
  markedForDelete?: boolean;
  /** Part number / HS CODE 등 시스템 필수 — 삭제 불가 */
  isProtected?: boolean;
};

export const PART_MASTER_DATA_TYPE_OPTIONS = [
  { value: 'STRING', label: '문자' },
  { value: 'NUMBER', label: '숫자' },
] as const;

/**
 * 시스템 필수 컬럼 — 삭제 불가 (백엔드 DeclPmHsCompare 등과 동일 라벨)
 * Part number / HS CODE (대소문자 무시)
 */
export const PROTECTED_PART_MASTER_COLUMN_LABELS = [
  'Part number',
  'HS CODE',
] as const;

/** 필수 컬럼 라벨 여부 (대소문자·앞뒤 공백 무시) */
export const isProtectedPartMasterColumnLabel = (label?: string | null) => {
  const normalized = label?.trim().toLowerCase();
  if (!normalized) return false;
  return PROTECTED_PART_MASTER_COLUMN_LABELS.some(
    (item) => item.toLowerCase() === normalized,
  );
};

/** 초안이 삭제 불가 필수 컬럼인지 — 최초 API 라벨 기준 */
export const isProtectedPartMasterColumnDraft = (
  draft: PartMasterColumnDraft,
) => draft.isProtected === true;

/** API 컬럼 정의 → 모달 초안 */
export const mapApiColumnsToDrafts = (
  columns: GetCompanyCompanyIdPartMasterColumnsForm[] = [],
): PartMasterColumnDraft[] =>
  columns.map((column) => ({
    draftId: `col-${column.id}`,
    columnDefId: column.id,
    label: column.label ?? '',
    dataType: column.dataType ?? 'STRING',
    // 최초 라벨 기준으로 고정 — 표시명 수정해도 삭제 불가 유지
    isProtected: isProtectedPartMasterColumnLabel(column.label),
  }));

/** 빈 컬럼 행 생성 */
export const createEmptyPartMasterColumnDraft = (): PartMasterColumnDraft => ({
  draftId: `col-new-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  label: '',
  dataType: 'STRING',
});

/** 행 values에서 columnDefId에 해당하는 셀 값 조회 */
export const getPartMasterCellValue = (
  values: GetCompanyCompanyIdPartMasterRowsFormContentsValues[] | undefined,
  columnDefId?: number,
) => {
  if (columnDefId == null) return '';
  const matched = values?.find((item) => item.columnDefId === columnDefId);
  return matched?.value ?? '';
};

/** NUMBER 컬럼 목록/상세 표시 — 천 단위 콤마 */
export const formatPartMasterCellDisplay = (
  value: string,
  dataType?: string,
) => {
  if (!value) return '-';
  if (dataType === 'NUMBER') return formatComma(value) || '-';
  return value;
};

/** 컬럼 정의 순서대로 행 셀 값 배열 생성 */
export const getPartMasterRowCells = (
  row: GetCompanyCompanyIdPartMasterRowsFormContents | undefined,
  columns: GetCompanyCompanyIdPartMasterColumnsForm[],
) =>
  columns.map((column) =>
    getPartMasterCellValue(row?.values, column.id),
  );

/** 등록/수정 폼 초기값 — 컬럼 정의 기준 빈 문자열 */
export const buildEmptyPartMasterFormValues = (
  columns: GetCompanyCompanyIdPartMasterColumnsForm[],
) =>
  columns.reduce<Record<string, string>>((acc, column) => {
    if (column.id != null) {
      acc[String(column.id)] = '';
    }
    return acc;
  }, {});

/** 행 데이터 → 폼 state (NUMBER는 표시용 콤마) */
export const mapPartMasterRowToFormValues = (
  row: GetCompanyCompanyIdPartMasterRowsFormContents | undefined,
  columns: GetCompanyCompanyIdPartMasterColumnsForm[],
) => {
  const next = buildEmptyPartMasterFormValues(columns);
  columns.forEach((column) => {
    if (column.id == null) return;
    const raw = getPartMasterCellValue(row?.values, column.id);
    next[String(column.id)] =
      column.dataType === 'NUMBER' && raw
        ? formatPartMasterNumberInput(raw)
        : raw;
  });
  return next;
};

/** 폼 state → 행 등록/수정 API values (NUMBER는 콤마 제거) */
export const buildPartMasterRowValuesPayload = (
  formValues: Record<string, string>,
  columns: GetCompanyCompanyIdPartMasterColumnsForm[],
): PostCompanyCompanyIdPartMasterRowsApiFormValues[] =>
  columns
    .filter((column) => column.id != null)
    .map((column) => {
      const raw = formValues[String(column.id)] ?? '';
      return {
        columnDefId: String(column.id),
        value:
          column.dataType === 'NUMBER' ? stripCommas(raw) : raw,
      };
    });

/** NUMBER 입력 — 타이핑 중 콤마 삽입 */
export const formatPartMasterNumberInput = (raw: string) =>
  formatNumberInputWithCommas(raw, { allowDecimal: true });

/** 동적 컬럼 정렬 키 */
export const getPartMasterSortColumnId = (columnDefId: number) =>
  `column-${columnDefId}`;

/** 정렬 대상 값 추출 */
export const getPartMasterRowSortValue = (
  row: GetCompanyCompanyIdPartMasterRowsFormContents,
  sortBy: string,
  columns: GetCompanyCompanyIdPartMasterColumnsForm[],
) => {
  if (sortBy === 'id') {
    return row.id ?? 0;
  }
  if (sortBy === 'updatedAt') {
    return row.updatedAt ?? '';
  }
  if (sortBy.startsWith('column-')) {
    const columnDefId = Number(sortBy.replace('column-', ''));
    const column = columns.find((item) => item.id === columnDefId);
    return getPartMasterCellValue(row.values, columnDefId) || '';
  }
  return '';
};

const comparePartMasterSortValues = (
  left: string | number,
  right: string | number,
  dataType?: string,
) => {
  if (dataType === 'NUMBER') {
    const leftNumber = Number(String(left).replace(/,/g, ''));
    const rightNumber = Number(String(right).replace(/,/g, ''));
    const normalizedLeft = Number.isFinite(leftNumber) ? leftNumber : 0;
    const normalizedRight = Number.isFinite(rightNumber) ? rightNumber : 0;
    return normalizedLeft - normalizedRight;
  }

  return String(left ?? '').localeCompare(String(right ?? ''), 'ko');
};

/** 목록 행 클라이언트 정렬 — 신규 API 미지원 시 전체 조회 후 적용 */
export const sortPartMasterRows = (
  rows: GetCompanyCompanyIdPartMasterRowsFormContents[],
  sortBy: string,
  sortDirection: 'ASC' | 'DESC',
  columns: GetCompanyCompanyIdPartMasterColumnsForm[],
) => {
  const direction = sortDirection === 'ASC' ? 1 : -1;
  const columnDefId = sortBy.startsWith('column-')
    ? Number(sortBy.replace('column-', ''))
    : null;
  const column = columns.find((item) => item.id === columnDefId);

  return [...rows].sort((leftRow, rightRow) => {
    const leftValue = getPartMasterRowSortValue(leftRow, sortBy, columns);
    const rightValue = getPartMasterRowSortValue(rightRow, sortBy, columns);

    if (sortBy === 'id') {
      return (Number(leftValue) - Number(rightValue)) * direction;
    }

    if (sortBy === 'updatedAt') {
      const leftTime = leftValue ? new Date(String(leftValue)).getTime() : 0;
      const rightTime = rightValue ? new Date(String(rightValue)).getTime() : 0;
      return (leftTime - rightTime) * direction;
    }

    return (
      comparePartMasterSortValues(leftValue, rightValue, column?.dataType) *
      direction
    );
  });
};

/** 모달 초안에서 저장 대상(삭제 제외)만 추출 */
export const getActivePartMasterColumnDrafts = (drafts: PartMasterColumnDraft[]) =>
  drafts.filter((draft) => !draft.markedForDelete);

/** 라벨 중복 검사 */
export const hasDuplicatePartMasterColumnLabels = (
  drafts: PartMasterColumnDraft[],
) => {
  const labels = getActivePartMasterColumnDrafts(drafts)
    .map((draft) => draft.label.trim())
    .filter(Boolean);
  return new Set(labels).size !== labels.length;
};
