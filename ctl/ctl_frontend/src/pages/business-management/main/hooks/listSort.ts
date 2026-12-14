/**
 * @file 업체관리 Tab2~4 목록 테이블 ↔ sortBy/sortDirection 매핑
 * @description 헤더 클릭 시 원본 → ASC → DESC 순환
 * @see common/utils/tableSort.ts
 * @see user-management/main/hooks/userListSort.ts — 동일 정렬 UX
 */

export {
  getNextTableSort as getNextListSort,
  getTableSortClass as getListSortClass,
} from '../../../../common/utils/tableSort';

export type {
  TableSortDefault,
  TableSortDirection,
  TableSortState,
} from '../../../../common/utils/tableSort';
