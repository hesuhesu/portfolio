/**
 * @file 적용된 컬럼 필터로 행 목록을 클라이언트 필터링
 * @description API 연동 전·로컬 목록용. 빈 필터는 무시하고 다중 컬럼은 AND.
 */

import type { TableColumnFilters } from '../hooks/useTableColumnFilters';

type RowValueGetter<T> = (row: T, columnKey: string) => unknown;

const defaultGetRowValue = <T,>(row: T, columnKey: string): unknown => {
  if (row && typeof row === 'object' && columnKey in (row as object)) {
    return (row as Record<string, unknown>)[columnKey];
  }
  return undefined;
};

/**
 * @param rows 원본 목록
 * @param appliedFilters 검색 적용된 컬럼 필터
 * @param getRowValue 컬럼별 표시/검색 값 추출 (미지정 시 row[key])
 */
export const filterRowsByColumnFilters = <T,>(
  rows: T[],
  appliedFilters: TableColumnFilters,
  getRowValue: RowValueGetter<T> = defaultGetRowValue,
): T[] => {
  const activeEntries = Object.entries(appliedFilters).filter(
    ([, value]) => value.trim() !== '',
  );

  if (activeEntries.length === 0) return rows;

  return rows.filter((row) =>
    activeEntries.every(([columnKey, keyword]) => {
      const raw = getRowValue(row, columnKey);
      const text =
        raw === null || raw === undefined ? '' : String(raw).toLowerCase();
      return text.includes(keyword.trim().toLowerCase());
    }),
  );
};
