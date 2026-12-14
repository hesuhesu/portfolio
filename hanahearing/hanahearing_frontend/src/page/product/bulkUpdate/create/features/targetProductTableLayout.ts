import { BulkUpdateFieldFormState } from '../../interface/create';

/** 좌측 틀고정: 선택 + No. + 제조사 + 상품명 */
export const STICKY_COLS = [
  { key: 'select', width: 48, label: '' },
  { key: 'no', width: 56, label: 'No.' },
  { key: 'manufacturer', width: 120, label: '제조사' },
  { key: 'productName', width: 280, label: '상품명' },
] as const;

/** 상품명 다음 좌측 고정: 분류 + 보조금지원여부 (헤더·일괄적용 행·상품 행 공통) */
export const SCROLL_META_COLS = [
  { key: 'category', width: 100, label: '분류' },
  { key: 'canSubsidy', width: 120, label: '보조금지원여부' },
] as const;

export type PriceKey = keyof BulkUpdateFieldFormState['prices'];

export const PRICE_COLUMNS: { key: PriceKey; label: string }[] = [
  { key: 'hq_price', label: 'H본부가' },
  { key: 'ph_price', label: 'PH지점가' },
  { key: 'new_franchise_price', label: 'S지점가' },
  { key: 'franchise_price', label: 'G지점가' },
  { key: 'special_price1', label: '메디치지점가' },
  { key: 'special_price2', label: 'SP2지점가' },
];

export const stickyLeft = (index: number) =>
  STICKY_COLS.slice(0, index).reduce((sum, col) => sum + col.width, 0);

/** 분류·보조금지원여부 sticky left. STICKY_COLS(상품명) 다음 */
export const stickyMetaLeft = (index: number) =>
  stickyLeft(STICKY_COLS.length) +
  SCROLL_META_COLS.slice(0, index).reduce((sum, col) => sum + col.width, 0);

/** 일괄적용 행 「일괄적용 내용」 병합 폭: No.~보조금지원여부 (선택 제외) */
export const BULK_APPLY_MERGE_STICKY_WIDTH =
  STICKY_COLS[1].width +
  STICKY_COLS[2].width +
  STICKY_COLS[3].width +
  SCROLL_META_COLS[0].width +
  SCROLL_META_COLS[1].width;

/** 선택 다음 식별 컬럼 수 (No. / 제조사 / 상품명 / 분류 / 보조금지원여부) */
export const BULK_APPLY_MERGE_COLSPAN = 5;

export const EMPTY_COL_SPAN =
  STICKY_COLS.length + SCROLL_META_COLS.length + PRICE_COLUMNS.length + 7;
