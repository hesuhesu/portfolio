/**
 * @file 테이블 헤더 정렬 UX
 * @description 원본(기본) → 오름차순 → 내림차순 3단계 순환
 */

export type TableSortDirection = 'ASC' | 'DESC' | '';

export interface TableSortState<T extends string = string> {
  sortBy: T | '';
  sortDirection: TableSortDirection;
}

/** API 기본 정렬 — UI state가 비었을 때만 query 조립에 사용 */
export interface TableSortDefault {
  sortBy: string;
  sortDirection: 'ASC' | 'DESC';
}

/** 헤더 sort 아이콘 class */
export const getTableSortClass = (
  columnId: string,
  sortBy?: string,
  sortDirection?: string,
): string => {
  if (sortBy !== columnId || !sortDirection) {
    return 'sort';
  }
  return sortDirection === 'ASC' ? 'sort up' : 'sort down';
};

/**
 * 동일 컬럼: ASC → DESC → 원본(해제)
 * 다른 컬럼: ASC부터 시작
 */
export const getNextTableSort = <T extends string>(
  columnId: T,
  sortBy?: string,
  sortDirection?: string,
): TableSortState<T> => {
  if (sortBy !== columnId) {
    return { sortBy: columnId, sortDirection: 'ASC' };
  }
  if (sortDirection === 'ASC') {
    return { sortBy: columnId, sortDirection: 'DESC' };
  }
  return { sortBy: '', sortDirection: '' };
};

/** UI state → API query (원본일 때 defaultSort 적용) */
export const resolveApiTableSort = (
  sortBy?: string,
  sortDirection?: string,
  defaultSort?: TableSortDefault,
): { sortBy: string; sortDirection: 'ASC' | 'DESC' } => {
  const resolvedSortBy = sortBy || defaultSort?.sortBy || '';
  const resolvedDirection = (sortDirection ||
    defaultSort?.sortDirection ||
    'DESC') as 'ASC' | 'DESC';

  return {
    sortBy: resolvedSortBy,
    sortDirection: resolvedDirection,
  };
};
