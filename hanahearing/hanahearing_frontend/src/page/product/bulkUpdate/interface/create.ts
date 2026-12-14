import dayjs from 'dayjs';
import type { ProductManagementListElementType } from '../../management/interface/list';

/** 백엔드 fieldKey */
export type BulkUpdateFieldKey =
  | 'product_name'
  | 'hq_price'
  | 'ph_price'
  | 'new_franchise_price'
  | 'franchise_price'
  | 'special_price1'
  | 'special_price2'
  | 'promotion_price'
  | 'is_promotion'
  | 'promotion_start_date'
  | 'promotion_end_date'
  | 'manufacturer_promotion_price'
  | 'is_manufacturer_promotion'
  | 'manufacturer_promotion_start_date'
  | 'manufacturer_promotion_end_date';

export type PriceFieldState = {
  value: string;
};

export type StringFieldState = {
  value: string;
};

export type BoolFieldState = {
  /** true=프로모션, false=종료 */
  value: boolean | null;
};

export type PeriodFieldState = {
  startDate: string;
  endDate: string;
};

export type BulkUpdateFieldFormState = {
  productName: StringFieldState;
  prices: Record<
    | 'hq_price'
    | 'ph_price'
    | 'new_franchise_price'
    | 'franchise_price'
    | 'special_price1'
    | 'special_price2'
    | 'promotion_price'
    | 'manufacturer_promotion_price',
    PriceFieldState
  >;
  isPromotion: BoolFieldState;
  promotionPeriod: PeriodFieldState;
  isManufacturerPromotion: BoolFieldState;
  manufacturerPromotionPeriod: PeriodFieldState;
};

/** 지점가 (본부가 제외) */
export const FRANCHISE_PRICE_KEYS: Array<
  keyof BulkUpdateFieldFormState['prices']
> = [
  'ph_price',
  'new_franchise_price',
  'franchise_price',
  'special_price1',
  'special_price2',
];

export const defaultBulkUpdateFieldFormState: BulkUpdateFieldFormState = {
  productName: { value: '' },
  prices: {
    hq_price: { value: '' },
    ph_price: { value: '' },
    new_franchise_price: { value: '' },
    franchise_price: { value: '' },
    special_price1: { value: '' },
    special_price2: { value: '' },
    promotion_price: { value: '' },
    manufacturer_promotion_price: { value: '' },
  },
  isPromotion: { value: null },
  promotionPeriod: { startDate: '', endDate: '' },
  isManufacturerPromotion: { value: null },
  manufacturerPromotionPeriod: { startDate: '', endDate: '' },
};

export type ProductBulkUpdateFieldItemType = {
  fieldKey: string;
  fieldValue: string;
  valueType: 'BOOLEAN' | 'BIGINT' | 'DATE' | 'STRING';
};

export type ProductBulkUpdateTargetItemType = {
  productId: number;
  productCode: string;
  productName: string;
  /** 상세 응답 전용 — product 실시간 조회 */
  manufacturerName?: string | null;
  categoryName?: string | null;
  platformName?: string | null;
  canSubsidy?: boolean | null;
  fields?: ProductBulkUpdateFieldItemType[];
  /** 상세 응답 전용 — 적용 전 스냅샷 */
  beforeFields?: ProductBulkUpdateFieldItemType[] | null;
};

/** 대상 상품 목록 표시용 (등록 요청 스냅샷 + UI 컬럼) */
export type BulkUpdateTargetProductType = ProductBulkUpdateTargetItemType & {
  categoryName: string | null;
  manufacturerName: string | null;
  canSubsidy: boolean | null;
  hqPrice: number | null;
  promotionPrice: number | null;
  promotion: boolean | null;
  available: boolean | null;
  /** 상품별 변경 필드 UI 상태 */
  fieldForm: BulkUpdateFieldFormState;
};

export type CatalogProductRow = NonNullable<
  ProductManagementListElementType['productData']
>;

const toPriceString = (value: number | null | undefined): string =>
  value == null ? '' : String(value);

/** 카탈로그 현재값으로 필드 폼 초기화 */
export function createFieldFormFromCatalog(
  row: CatalogProductRow,
): BulkUpdateFieldFormState {
  return {
    productName: { value: row.productName ?? '' },
    prices: {
      hq_price: { value: toPriceString(row.hqPrice) },
      ph_price: { value: toPriceString(row.phPrice) },
      new_franchise_price: {
        value: toPriceString(row.newFranchisePrice),
      },
      franchise_price: {
        value: toPriceString(row.franchisePrice),
      },
      special_price1: {
        value: toPriceString(row.specialPrice1),
      },
      special_price2: {
        value: toPriceString(row.specialPrice2),
      },
      promotion_price: {
        value: toPriceString(row.promotionPrice),
      },
      manufacturer_promotion_price: {
        value: toPriceString(row.manufacturerPromotionPrice),
      },
    },
    isPromotion: {
      value: row.promotion ?? row.isPromotion ?? null,
    },
    promotionPeriod: {
      startDate: row.promotionStartDate ?? '',
      endDate: row.promotionEndDate ?? '',
    },
    isManufacturerPromotion: {
      value: row.manufacturerPromotion ?? row.isManufacturerPromotion ?? null,
    },
    manufacturerPromotionPeriod: {
      startDate: row.manufacturerPromotionStartDate ?? '',
      endDate: row.manufacturerPromotionEndDate ?? '',
    },
  };
}

/** 카탈로그 행 → 대상 상품 */
export function mapCatalogToTarget(
  row: CatalogProductRow,
): BulkUpdateTargetProductType | null {
  if (row.productId == null) return null;
  return {
    productId: row.productId,
    productCode: row.productCode ?? '',
    productName: row.productName ?? '',
    categoryName: row.categoryName,
    manufacturerName: row.manufacturerName,
    canSubsidy: row.canSubsidy ?? null,
    hqPrice: row.hqPrice,
    promotionPrice: row.promotionPrice,
    promotion: row.promotion ?? row.isPromotion ?? null,
    available: row.available,
    fieldForm: createFieldFormFromCatalog(row),
  };
}

/** 상품 행의 현재 입력값을 API fields 배열로 변환 */
export function buildBulkUpdateFields(
  form: BulkUpdateFieldFormState,
): ProductBulkUpdateFieldItemType[] {
  const fields: ProductBulkUpdateFieldItemType[] = [];

  const productName = form.productName.value.trim();
  if (productName !== '') {
    fields.push({
      fieldKey: 'product_name',
      fieldValue: productName,
      valueType: 'STRING',
    });
  }

  (
    Object.entries(form.prices) as [
      keyof BulkUpdateFieldFormState['prices'],
      PriceFieldState,
    ][]
  ).forEach(([key, state]) => {
    const raw = state.value.replace(/,/g, '').trim();
    if (raw === '') return;
    fields.push({
      fieldKey: key,
      fieldValue: String(Number(raw)),
      valueType: 'BIGINT',
    });
  });

  if (form.isPromotion.value !== null) {
    fields.push({
      fieldKey: 'is_promotion',
      fieldValue: String(form.isPromotion.value),
      valueType: 'BOOLEAN',
    });
  }

  if (form.promotionPeriod.startDate) {
    fields.push({
      fieldKey: 'promotion_start_date',
      fieldValue: form.promotionPeriod.startDate,
      valueType: 'DATE',
    });
  }
  if (form.promotionPeriod.endDate) {
    fields.push({
      fieldKey: 'promotion_end_date',
      fieldValue: form.promotionPeriod.endDate,
      valueType: 'DATE',
    });
  }

  if (form.isManufacturerPromotion.value !== null) {
    fields.push({
      fieldKey: 'is_manufacturer_promotion',
      fieldValue: String(form.isManufacturerPromotion.value),
      valueType: 'BOOLEAN',
    });
  }

  if (form.manufacturerPromotionPeriod.startDate) {
    fields.push({
      fieldKey: 'manufacturer_promotion_start_date',
      fieldValue: form.manufacturerPromotionPeriod.startDate,
      valueType: 'DATE',
    });
  }
  if (form.manufacturerPromotionPeriod.endDate) {
    fields.push({
      fieldKey: 'manufacturer_promotion_end_date',
      fieldValue: form.manufacturerPromotionPeriod.endDate,
      valueType: 'DATE',
    });
  }

  return fields;
}

/** 시작·종료가 모두 있고 시작 > 종료이면 오류 메시지 */
export function getPromotionPeriodValidationError(
  targets: BulkUpdateTargetProductType[],
): string | null {
  for (const row of targets) {
    const name = row.fieldForm.productName.value.trim() || row.productName;
    const mfr = row.fieldForm.manufacturerPromotionPeriod;
    if (isPeriodReversed(mfr.startDate, mfr.endDate)) {
      return `H 프로모션 적용기간에서 시작일은 종료일보다 늦을 수 없습니다. (${name})`;
    }
    const promo = row.fieldForm.promotionPeriod;
    if (isPeriodReversed(promo.startDate, promo.endDate)) {
      return `S 프로모션 적용기간에서 시작일은 종료일보다 늦을 수 없습니다. (${name})`;
    }
  }
  return null;
}

function isPeriodReversed(startDate: string, endDate: string): boolean {
  const start = startDate.trim();
  const end = endDate.trim();
  if (!start || !end) return false;
  return dayjs(start).isAfter(dayjs(end), 'day');
}

/** 목록의 모든 대상 상품을 API targets 배열로 변환 (예약/즉시적용·저장 대상) */
export function buildBulkUpdateTargets(
  targets: BulkUpdateTargetProductType[],
): ProductBulkUpdateTargetItemType[] {
  return targets.map(({ productId, productCode, productName, fieldForm }) => {
    const editedName = fieldForm.productName.value.trim();
    return {
      productId,
      productCode,
      // 스냅샷도 편집값을 반영 (목록·상세 표시용)
      productName: editedName || productName,
      fields: buildBulkUpdateFields(fieldForm),
    };
  });
}

export type ProductBulkUpdateCreateReqType = {
  executionMode: 'IMMEDIATE' | 'SCHEDULED';
  scheduledAt?: string | null;
  description?: string | null;
  targets: ProductBulkUpdateTargetItemType[];
};
