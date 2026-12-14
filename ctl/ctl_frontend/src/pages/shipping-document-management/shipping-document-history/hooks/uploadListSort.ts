/**
 * @file 선적서류 업로드 목록 — 정렬 UX
 * @description 원본(uploadedAt DESC) → ASC → DESC
 * @see common/utils/tableSort.ts
 */
export {
  getNextTableSort as getNextUploadListSort,
  getTableSortClass as getUploadListSortClass,
} from '../../../../common/utils/tableSort';
