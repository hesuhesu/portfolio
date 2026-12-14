/**
 * @file 신고서 업로드 — 필터 옵션 · 셀 표시 · 삭제 키
 * @description GET /api/declaration 필터는 searchKeyword · transactionType · importType
 */
import { formatComma } from '../../../../common/utils/format';
import type {
  DeleteDeclarationApiForm,
  GetDeclarationFormContents,
} from '../../../../interfaces/수입신고';
import type { DeclarationListColumn } from './declarationUploadColumns';

/**
 * 거래구분 — API 정확 일치 (Swagger example: 11)
 * 엑셀/DB에 저장된 코드값 그대로 전달
 */
export const TRADE_TYPE_FILTER_OPTIONS = [
  { value: '', label: '전체' },
  { value: '11', label: '11' },
  { value: '21', label: '21' },
];

/**
 * 수입종류 — API 정확 일치 (Swagger example: 21)
 */
export const IMPORT_TYPE_FILTER_OPTIONS = [
  { value: '', label: '전체' },
  { value: '21', label: '21' },
  { value: '29', label: '29' },
];

/** 검색어 placeholder — API searchKeyword 검색 대상 */
export const DECLARATION_SEARCH_PLACEHOLDER =
  '신고번호/관리번호/거래처/B/L번호/파일번호2/세번부호/품명';

/** 행 선택 키 — id 우선, 없으면 삭제 업무키 */
export const getDeclarationRowKey = (
  row: GetDeclarationFormContents,
): string | null => {
  if (row.id != null && row.id !== undefined) return `id:${row.id}`;
  if (!row.managementNo?.trim() || !row.rowNo?.trim()) return null;
  const lineNo = (row.lineNo2 ?? row.lineNo)?.trim();
  if (!lineNo) return null;
  return `key:${row.managementNo.trim()}|${lineNo}|${row.rowNo.trim()}`;
};

/** DELETE /api/declaration 요청 조립 */
export const toDeclarationDeletePayload = (
  row: GetDeclarationFormContents,
): DeleteDeclarationApiForm | null => {
  const managementNo = row.managementNo?.trim();
  const lineNo = (row.lineNo2 ?? row.lineNo)?.trim();
  const rowNo = row.rowNo?.trim();
  if (!managementNo || !lineNo || !rowNo) return null;
  return { managementNo, lineNo, rowNo };
};

/** 선택용 항목 — 선택 UI는 key만 있으면 됨, 삭제는 payload 필요 */
export type DeclarationSelectedItem = {
  payload: DeleteDeclarationApiForm | null;
};

export const formatDeclarationCell = (
  row: GetDeclarationFormContents,
  column: DeclarationListColumn,
): string => {
  const value = row[column.key];
  if (value === null || value === undefined || value === '') return '-';
  if (column.numeric) return formatComma(value) || '-';
  return String(value);
};
