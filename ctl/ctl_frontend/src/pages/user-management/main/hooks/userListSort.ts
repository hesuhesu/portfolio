/**
 * @file 사용자 목록 테이블 ↔ GET /api/member sortBy/sortDirection 매핑
 * @see MemberListSortColumns.java
 * @see common/utils/tableSort.ts
 */

export {
  getTableSortClass as getMemberListSortClass,
  getNextTableSort as getNextMemberListSort,
} from '../../../../common/utils/tableSort';

export type MemberListSortBy =
  | 'id'
  | 'loginId'
  | 'name'
  | 'position'
  | 'status';

export type MemberListSortColumn = {
  id: MemberListSortBy;
  label: string;
};

/** 테이블 헤더 정렬 컬럼 (No. → id) */
export const MEMBER_LIST_SORT_COLUMNS: MemberListSortColumn[] = [
  { id: 'id', label: 'No.' },
  { id: 'loginId', label: '아이디' },
  { id: 'name', label: '이름/부서' },
  { id: 'position', label: '직책' },
  { id: 'status', label: '상태' },
];
