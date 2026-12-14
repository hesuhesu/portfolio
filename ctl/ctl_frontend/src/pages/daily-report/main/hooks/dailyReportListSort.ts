/**
 * @file 데일리 리포트 목록 테이블 ↔ sortBy/sortDirection 매핑
 * @description 헤더 클릭 시 원본 → ASC → DESC 순환
 * @see common/utils/tableSort.ts
 */

export {
  getTableSortClass as getDailyReportListSortClass,
  getNextTableSort as getNextDailyReportListSort,
} from '../../../../common/utils/tableSort';

export type DailyReportListSortBy =
  | 'id'
  | 'deliveryNo'
  | 'lineNo'
  | 'orderNo'
  | 'materialNo'
  | 'description'
  | 'qty'
  | 'uom'
  | 'unitPrice'
  | 'extendedPrice'
  | 'coo'
  | 'hts2000'
  | 'trackNumber';

export const DAILY_REPORT_LIST_SORT_COLUMNS: {
  id: DailyReportListSortBy;
  label: string;
  align?: 'left' | 'right';
}[] = [
  { id: 'id', label: 'No.' },
  { id: 'deliveryNo', label: 'Delivery No' },
  { id: 'lineNo', label: 'Line No', align: 'right' },
  { id: 'orderNo', label: 'Order No' },
  { id: 'materialNo', label: 'Material No' },
  { id: 'description', label: 'Description', align: 'left' },
  { id: 'qty', label: 'Qty', align: 'right' },
  { id: 'uom', label: 'UOM' },
  { id: 'unitPrice', label: 'UNIT_PRICE', align: 'right' },
  { id: 'extendedPrice', label: 'EXTENDED_PRICE', align: 'right' },
  { id: 'coo', label: 'COO' },
  { id: 'hts2000', label: 'HTS_2000' },
  { id: 'trackNumber', label: 'TRACK_NUMBER' },
];
