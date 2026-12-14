import {
  BulkApplyRowState,
  cloneBulkUpdateFieldForm,
  isBulkApplyColumnLocked,
} from './bulkApplyRow';
import {
  BulkUpdateFieldFormState,
  BulkUpdateTargetProductType,
  defaultBulkUpdateFieldFormState,
  ProductBulkUpdateFieldItemType,
  ProductBulkUpdateTargetItemType,
} from './create';

/** 상세 응답의 대상 상품 (실행 결과 + 상품별 fields 포함) */
export type ProductBulkUpdateDetailTargetType =
  ProductBulkUpdateTargetItemType & {
    status?: string | null;
    errorCode?: string | null;
    errorMessage?: string | null;
    appliedAt?: string | null;
    /** 적용 전 스냅샷 (product JOIN + change_log). 없으면 fields만 사용 */
    beforeFields?: ProductBulkUpdateFieldItemType[] | null;
  };

/** 일괄적용 작업 상세 응답 */
export type ProductBulkUpdateDetailType = {
  productBulkUpdateId: number;
  executionMode: string;
  scheduledAt?: string | null;
  status: string;
  description?: string | null;
  requestedByUserId?: number | null;
  requestedByLoginId?: string | null;
  requestedByName?: string | null;
  totalCount?: number | null;
  successCount?: number | null;
  failCount?: number | null;
  skipCount?: number | null;
  startedAt?: string | null;
  completedAt?: string | null;
  summaryMessage?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  fields: ProductBulkUpdateFieldItemType[];
  targets: ProductBulkUpdateDetailTargetType[];
};

/** 수정 요청 (PENDING 예약건=전량 교체, COMPLETED=설명만) */
export type ProductBulkUpdateUpdateReqType = {
  scheduledAt: string;
  description?: string | null;
  targets: ProductBulkUpdateTargetItemType[];
};

/** 미실행 예약건 — 대상·예약일시·설명 전체 수정 가능 */
export function isBulkUpdateFullyEditable(
  status?: string | null,
  executionMode?: string | null,
): boolean {
  return status === 'PENDING' && executionMode === 'SCHEDULED';
}

/** 완료 등 — 설명만 수정 */
export function isBulkUpdateDescriptionOnly(
  status?: string | null,
  executionMode?: string | null,
): boolean {
  return !isBulkUpdateFullyEditable(status, executionMode);
}

/** @deprecated isBulkUpdateFullyEditable 사용 */
export function isBulkUpdateEditable(
  status?: string | null,
  executionMode?: string | null,
): boolean {
  return isBulkUpdateFullyEditable(status, executionMode);
}

type PriceKey = keyof BulkUpdateFieldFormState['prices'];

/** API fields → 폼 상태 복원 */
export function parseBulkUpdateFields(
  fields: ProductBulkUpdateFieldItemType[] | null | undefined,
  fallbackProductName = '',
): BulkUpdateFieldFormState {
  const form: BulkUpdateFieldFormState = {
    productName: { value: fallbackProductName },
    prices: {
      hq_price: { ...defaultBulkUpdateFieldFormState.prices.hq_price },
      ph_price: { ...defaultBulkUpdateFieldFormState.prices.ph_price },
      new_franchise_price: {
        ...defaultBulkUpdateFieldFormState.prices.new_franchise_price,
      },
      franchise_price: {
        ...defaultBulkUpdateFieldFormState.prices.franchise_price,
      },
      special_price1: {
        ...defaultBulkUpdateFieldFormState.prices.special_price1,
      },
      special_price2: {
        ...defaultBulkUpdateFieldFormState.prices.special_price2,
      },
      promotion_price: {
        ...defaultBulkUpdateFieldFormState.prices.promotion_price,
      },
      manufacturer_promotion_price: {
        ...defaultBulkUpdateFieldFormState.prices.manufacturer_promotion_price,
      },
    },
    isPromotion: { ...defaultBulkUpdateFieldFormState.isPromotion },
    promotionPeriod: { ...defaultBulkUpdateFieldFormState.promotionPeriod },
    isManufacturerPromotion: {
      ...defaultBulkUpdateFieldFormState.isManufacturerPromotion,
    },
    manufacturerPromotionPeriod: {
      ...defaultBulkUpdateFieldFormState.manufacturerPromotionPeriod,
    },
  };

  (fields ?? []).forEach((item) => {
    const key = item.fieldKey;
    const value = item.fieldValue ?? '';

    if (key === 'product_name') {
      form.productName = { value };
      return;
    }

    if (key in form.prices) {
      form.prices[key as PriceKey] = { value };
      return;
    }

    if (key === 'is_promotion') {
      form.isPromotion = {
        value: value === 'true',
      };
      return;
    }

    if (key === 'promotion_start_date') {
      form.promotionPeriod = {
        ...form.promotionPeriod,
        startDate: value,
      };
      return;
    }

    if (key === 'promotion_end_date') {
      form.promotionPeriod = {
        ...form.promotionPeriod,
        endDate: value,
      };
      return;
    }

    if (key === 'is_manufacturer_promotion') {
      form.isManufacturerPromotion = {
        value: value === 'true',
      };
      return;
    }

    if (key === 'manufacturer_promotion_start_date') {
      form.manufacturerPromotionPeriod = {
        ...form.manufacturerPromotionPeriod,
        startDate: value,
      };
      return;
    }

    if (key === 'manufacturer_promotion_end_date') {
      form.manufacturerPromotionPeriod = {
        ...form.manufacturerPromotionPeriod,
        endDate: value,
      };
    }
  });

  return form;
}

/**
 * 상세 target → 등록/수정용 대상 상품.
 * 상품 행: beforeFields(적용 전) 우선. 일괄적용에 안 묶인 after만 행에 유지.
 * 일괄적용 행: deriveBulkApplyRowFromDetailTargets.
 */
export function mapDetailTargetToProduct(
  row: ProductBulkUpdateDetailTargetType,
  bulkApplyRow?: BulkApplyRowState | null,
): BulkUpdateTargetProductType {
  const beforeForm = parseBulkUpdateFields(
    row.beforeFields,
    row.productName ?? '',
  );
  const afterForm = parseBulkUpdateFields(row.fields, row.productName ?? '');
  const hasBefore = (row.beforeFields?.length ?? 0) > 0;

  const fieldForm = hasBefore
    ? mergeBeforeWithPerTargetAfter(beforeForm, afterForm, bulkApplyRow)
    : afterForm;

  return {
    productId: row.productId,
    productCode: row.productCode ?? '',
    productName: row.productName ?? '',
    categoryName: row.categoryName ?? null,
    manufacturerName: row.manufacturerName ?? null,
    canSubsidy: row.canSubsidy ?? null,
    hqPrice: null,
    promotionPrice: null,
    promotion: null,
    available: null,
    fieldForm,
  };
}

/**
 * 적용 전 값 위에, 일괄적용 행에 잠기지 않은 after만 덮어 개별 수정분을 유지.
 */
function mergeBeforeWithPerTargetAfter(
  before: BulkUpdateFieldFormState,
  after: BulkUpdateFieldFormState,
  bulkApplyRow?: BulkApplyRowState | null,
): BulkUpdateFieldFormState {
  const next = cloneBulkUpdateFieldForm(before);

  (
    Object.keys(after.prices) as (keyof BulkUpdateFieldFormState['prices'])[]
  ).forEach((key) => {
    if (isBulkApplyColumnLocked(bulkApplyRow, key)) return;
    if (after.prices[key].value.trim() === '') return;
    next.prices[key] = { value: after.prices[key].value };
  });

  if (
    !isBulkApplyColumnLocked(bulkApplyRow, 'isManufacturerPromotion') &&
    after.isManufacturerPromotion.value !== null
  ) {
    next.isManufacturerPromotion = {
      value: after.isManufacturerPromotion.value,
    };
  }
  if (!isBulkApplyColumnLocked(bulkApplyRow, 'manufacturerPromotionPeriod')) {
    if (
      after.manufacturerPromotionPeriod.startDate ||
      after.manufacturerPromotionPeriod.endDate
    ) {
      next.manufacturerPromotionPeriod = {
        ...after.manufacturerPromotionPeriod,
      };
    }
  }
  if (
    !isBulkApplyColumnLocked(bulkApplyRow, 'isPromotion') &&
    after.isPromotion.value !== null
  ) {
    next.isPromotion = { value: after.isPromotion.value };
  }
  if (!isBulkApplyColumnLocked(bulkApplyRow, 'promotionPeriod')) {
    if (after.promotionPeriod.startDate || after.promotionPeriod.endDate) {
      next.promotionPeriod = { ...after.promotionPeriod };
    }
  }
  if (after.productName.value.trim() !== '') {
    next.productName = { value: after.productName.value };
  }

  return next;
}

/** 대상 실행 상태 라벨 */
export function getTargetStatusLabel(status?: string | null): string {
  switch (status) {
    case 'PENDING':
      return '대기';
    case 'SUCCESS':
      return '성공';
    case 'FAILED':
      return '실패';
    case 'SKIPPED':
      return '스킵';
    default:
      return status || '-';
  }
}
