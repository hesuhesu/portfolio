import dayjs from 'dayjs';
import { z } from 'zod';

/** 일괄적용 작업 상태 (백엔드 product_bulk_update.status) */
export const PRODUCT_BULK_UPDATE_STATUS_OPTIONS = [
  { value: '', label: '전체' },
  { value: 'PENDING', label: '대기' },
  { value: 'PROCESSING', label: '처리중' },
  { value: 'COMPLETED', label: '완료' },
  { value: 'PARTIAL', label: '부분완료' },
  { value: 'FAILED', label: '실패' },
  { value: 'CANCELLED', label: '취소' },
] as const;

/** 상태 코드 → 한글 라벨 */
export function getProductBulkUpdateStatusLabel(status: string): string {
  const found = PRODUCT_BULK_UPDATE_STATUS_OPTIONS.find(
    (o) => o.value === status,
  );
  return found?.label ?? status;
}

/** 상태 pill 색상 클래스 */
export function getProductBulkUpdateStatusPillClass(status: string): string {
  switch (status) {
    case 'COMPLETED':
      return 'color-4';
    case 'PARTIAL':
    case 'PROCESSING':
      return 'color-2';
    case 'PENDING':
      return 'color-1';
    case 'FAILED':
    case 'CANCELLED':
    default:
      return 'color-3';
  }
}

const emptyToNull = z
  .union([z.string(), z.null()])
  .transform((v) => (v == null || v === '' ? null : v));

/** 일괄적용 목록 검색 querystring */
export const ProductBulkUpdateListSearchParamSchema = z.object({
  status: emptyToNull,
  description: emptyToNull,
  keyword: emptyToNull,
  startDate: emptyToNull,
  endDate: emptyToNull,
  pageNo: z.number(),
  limit: z.number(),
  sortBy: z.string().nullable().optional(),
  sortDir: z.enum(['asc', 'desc']).nullable().optional(),
});

export type ProductBulkUpdateListSearchParamType = z.infer<
  typeof ProductBulkUpdateListSearchParamSchema
>;

/** 수행예정일 기본: 오늘 ~ 3개월 후 */
export const defaultProductBulkUpdateListSearchParam: ProductBulkUpdateListSearchParamType =
  {
    status: '',
    description: '',
    keyword: '',
    startDate: dayjs().format('YYYY-MM-DD'),
    endDate: dayjs().add(3, 'month').format('YYYY-MM-DD'),
    pageNo: 1,
    limit: 10,
    sortBy: null,
    sortDir: null,
  };

/** 목록 행 */
export const ProductBulkUpdateListItemSchema = z.object({
  productBulkUpdateId: z.number(),
  description: z.string().nullable().optional(),
  totalCount: z.number().nullable().optional(),
  status: z.string(),
  createdAt: z.string().nullable().optional(),
  executionAt: z.string().nullable().optional(),
  requestedByName: z.string().nullable().optional(),
  manufacturerPromotionStartDate: z.string().nullable().optional(),
  manufacturerPromotionEndDate: z.string().nullable().optional(),
  promotionStartDate: z.string().nullable().optional(),
  promotionEndDate: z.string().nullable().optional(),
});

export type ProductBulkUpdateListItemType = z.infer<
  typeof ProductBulkUpdateListItemSchema
>;

/** 시작·종료 모두 없으면 상시, 있으면 YYYY.MM.DD~YYYY.MM.DD */
export function formatBulkUpdatePeriodLabel(
  startDate?: string | null,
  endDate?: string | null,
): string {
  const start = startDate?.trim() ?? '';
  const end = endDate?.trim() ?? '';
  if (!start && !end) return '상시';
  const format = (v: string) => (v ? dayjs(v).format('YYYY.MM.DD') : '');
  return `${format(start)}~${format(end)}`;
}
/** 목록 응답 result */
export const ProductBulkUpdateListMapSchema = z.object({
  list: z.array(ProductBulkUpdateListItemSchema),
  totalCount: z.number(),
});

export type ProductBulkUpdateListMapType = z.infer<
  typeof ProductBulkUpdateListMapSchema
>;

export const defaultProductBulkUpdateListMap: ProductBulkUpdateListMapType = {
  list: [],
  totalCount: 0,
};
