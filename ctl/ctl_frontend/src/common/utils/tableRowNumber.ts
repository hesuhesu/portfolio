/**
 * @file 테이블 No. 컬럼 행 번호 계산
 * @description 정렬 미적용·id DESC·타 컬럼 정렬 시 totalCount부터 역순 (백엔드 기본 DESC와 동일)
 * @description id 컬럼을 명시적으로 ASC 정렬한 경우에만 1부터 순번
 * @see ctl_backend — PageSortResolver, *ListSortColumns.DEFAULT_DIRECTION = DESC
 */
export interface TableRowNumberParams {
  index: number;
  page: number;
  pageSize: number;
  totalCount: number;
  sortBy?: string;
  sortDirection?: string;
  /** API offset 기반 목록 (선적서류 내역 등) */
  offset?: number;
}

/** No. 컬럼(id)을 사용자가 명시적으로 오름차순 정렬한 경우 */
export const isIdAscendingSort = (
  sortBy?: string,
  sortDirection?: string,
): boolean => sortBy === 'id' && sortDirection === 'ASC';

/**
 * 목록 No.
 * - id ASC: (page-1)*size + index + 1
 * - 그 외(정렬 해제·id DESC·다른 컬럼): totalCount - offset - index
 */
export const getTableRowNumber = ({
  index,
  page,
  pageSize,
  totalCount,
  sortBy,
  sortDirection,
  offset,
}: TableRowNumberParams): number => {
  const baseOffset = offset ?? (page - 1) * pageSize;

  if (isIdAscendingSort(sortBy, sortDirection)) {
    return baseOffset + index + 1;
  }

  return totalCount - baseOffset - index;
};
