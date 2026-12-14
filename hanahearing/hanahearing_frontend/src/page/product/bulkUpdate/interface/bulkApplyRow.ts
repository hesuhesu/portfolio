import {
  BulkUpdateFieldFormState,
  BulkUpdateTargetProductType,
  defaultBulkUpdateFieldFormState,
} from './create';

/** 일괄적용 행에서 체크박스로 고를 수 있는 가격 컬럼 */
export type BulkApplyPriceKey = keyof BulkUpdateFieldFormState['prices'];

/**
 * 일괄적용 행의 적용 여부 단위.
 * 상품명·분류 등 식별 컬럼은 병합 셀이라 여기 포함하지 않는다.
 */
export type BulkApplyFieldKey =
  | BulkApplyPriceKey
  | 'isPromotion'
  | 'promotionPeriod'
  | 'isManufacturerPromotion'
  | 'manufacturerPromotionPeriod';

export type BulkApplyEnabledFields = Record<BulkApplyFieldKey, boolean>;

/** 등록 화면 상단 일괄적용 템플릿 행 */
export type BulkApplyRowState = {
  fieldForm: BulkUpdateFieldFormState;
  enabledFields: BulkApplyEnabledFields;
};

export const BULK_APPLY_PRICE_KEYS: BulkApplyPriceKey[] = [
  'hq_price',
  'ph_price',
  'new_franchise_price',
  'franchise_price',
  'special_price1',
  'special_price2',
  'promotion_price',
  'manufacturer_promotion_price',
];

export const BULK_APPLY_FIELD_KEYS: BulkApplyFieldKey[] = [
  ...BULK_APPLY_PRICE_KEYS,
  'isManufacturerPromotion',
  'manufacturerPromotionPeriod',
  'isPromotion',
  'promotionPeriod',
];

export const defaultBulkApplyEnabledFields: BulkApplyEnabledFields = {
  hq_price: false,
  ph_price: false,
  new_franchise_price: false,
  franchise_price: false,
  special_price1: false,
  special_price2: false,
  promotion_price: false,
  manufacturer_promotion_price: false,
  isPromotion: false,
  promotionPeriod: false,
  isManufacturerPromotion: false,
  manufacturerPromotionPeriod: false,
};

/** 중첩 객체를 복사해 행 간 참조 공유를 막는다 */
export function cloneBulkUpdateFieldForm(
  form: BulkUpdateFieldFormState,
): BulkUpdateFieldFormState {
  return {
    productName: { value: form.productName.value },
    prices: {
      hq_price: { value: form.prices.hq_price.value },
      ph_price: { value: form.prices.ph_price.value },
      new_franchise_price: { value: form.prices.new_franchise_price.value },
      franchise_price: { value: form.prices.franchise_price.value },
      special_price1: { value: form.prices.special_price1.value },
      special_price2: { value: form.prices.special_price2.value },
      promotion_price: { value: form.prices.promotion_price.value },
      manufacturer_promotion_price: {
        value: form.prices.manufacturer_promotion_price.value,
      },
    },
    isPromotion: { value: form.isPromotion.value },
    promotionPeriod: {
      startDate: form.promotionPeriod.startDate,
      endDate: form.promotionPeriod.endDate,
    },
    isManufacturerPromotion: { value: form.isManufacturerPromotion.value },
    manufacturerPromotionPeriod: {
      startDate: form.manufacturerPromotionPeriod.startDate,
      endDate: form.manufacturerPromotionPeriod.endDate,
    },
  };
}

/** 값은 비어 있고 체크는 모두 해제된 일괄적용 행 */
export function createEmptyBulkApplyRowState(): BulkApplyRowState {
  return {
    fieldForm: cloneBulkUpdateFieldForm(defaultBulkUpdateFieldFormState),
    enabledFields: { ...defaultBulkApplyEnabledFields },
  };
}

function isPriceKey(key: BulkApplyFieldKey): key is BulkApplyPriceKey {
  return BULK_APPLY_PRICE_KEYS.includes(key as BulkApplyPriceKey);
}

/** 일괄적용 행에 값이 있는지 */
export function hasBulkApplyFieldValue(
  form: BulkUpdateFieldFormState,
  key: BulkApplyFieldKey,
): boolean {
  if (isPriceKey(key)) {
    return form.prices[key].value.replace(/,/g, '').trim() !== '';
  }
  if (key === 'isPromotion' || key === 'isManufacturerPromotion') {
    return form[key].value !== null;
  }
  return form[key].startDate.trim() !== '' || form[key].endDate.trim() !== '';
}

/**
 * 즉시적용/예약 payload용.
 * 체크된 필드만 일괄적용 행 값으로 덮고, 미체크는 상품 행 값을 유지한다.
 * 화면 state는 바꾸지 않고 사본만 만든다.
 */
export function patchFieldFormWithBulkApply(
  targetForm: BulkUpdateFieldFormState,
  bulkForm: BulkUpdateFieldFormState,
  enabled: BulkApplyEnabledFields,
): BulkUpdateFieldFormState {
  const next = cloneBulkUpdateFieldForm(targetForm);

  BULK_APPLY_FIELD_KEYS.forEach((key) => {
    if (!enabled[key]) return;

    if (isPriceKey(key)) {
      next.prices[key] = { value: bulkForm.prices[key].value };
      return;
    }
    if (key === 'isPromotion' || key === 'isManufacturerPromotion') {
      next[key] = { value: bulkForm[key].value };
      return;
    }
    next[key] = {
      startDate: bulkForm[key].startDate,
      endDate: bulkForm[key].endDate,
    };
  });

  return next;
}

/** 제출 시 체크된 컬럼만 전 상품에 merge한 사본 */
export function applyBulkApplyToTargets(
  targets: BulkUpdateTargetProductType[],
  bulkForm: BulkUpdateFieldFormState,
  enabled: BulkApplyEnabledFields,
): BulkUpdateTargetProductType[] {
  return targets.map((row) => ({
    ...row,
    fieldForm: patchFieldFormWithBulkApply(row.fieldForm, bulkForm, enabled),
  }));
}

/**
 * 일괄적용 행이 있을 때만 merge. 없으면 화면 상품 목록 그대로.
 * 입력 중 화면 행은 건드리지 않고, 즉시적용/예약 요청 직전에만 쓴다.
 */
export function mergeTargetsForSubmit(
  targets: BulkUpdateTargetProductType[],
  bulkApplyRow: BulkApplyRowState | null | undefined,
): BulkUpdateTargetProductType[] {
  if (!bulkApplyRow) return targets;
  return applyBulkApplyToTargets(
    targets,
    bulkApplyRow.fieldForm,
    bulkApplyRow.enabledFields,
  );
}

/** 체크된 키만 true인 enabled 맵 (한 컬럼만 반영할 때) */
export function enabledFieldsForKeys(
  keys: BulkApplyFieldKey[],
): BulkApplyEnabledFields {
  const enabled = { ...defaultBulkApplyEnabledFields };
  keys.forEach((key) => {
    enabled[key] = true;
  });
  return enabled;
}

/**
 * 적용 체크 토글 결과.
 * H/S 프로모션을 켜면 해당 적용기간도 함께 켠다. 끌 때는 기간 체크를 건드리지 않는다.
 */
export function toggleBulkApplyEnabledField(
  enabled: BulkApplyEnabledFields,
  key: BulkApplyFieldKey,
  checked: boolean,
): BulkApplyEnabledFields {
  const next = { ...enabled, [key]: checked };
  if (checked && key === 'isManufacturerPromotion') {
    next.manufacturerPromotionPeriod = true;
  }
  if (checked && key === 'isPromotion') {
    next.promotionPeriod = true;
  }
  return next;
}

type DetailFieldsSource = {
  fields?:
    | {
        fieldKey: string;
        fieldValue?: string | null;
      }[]
    | null;
};

/**
 * 상세/수정: 전 대상에 값이 같고 동일하면 일괄적용 행으로 복원.
 * 상품 행은 before, 템플릿은 after(공통) 용.
 */
export function deriveBulkApplyRowFromDetailTargets(
  targets: DetailFieldsSource[],
): BulkApplyRowState | null {
  if (targets.length === 0) return null;

  const afterForms = targets.map((t) =>
    // parse는 detail.ts에 있으므로 여기서는 필드 맵만 사용
    Object.fromEntries(
      (t.fields ?? []).map((f) => [f.fieldKey, f.fieldValue ?? '']),
    ),
  );

  const empty = createEmptyBulkApplyRowState();
  let anyEnabled = false;

  const sameAcross = (apiKey: string): string | null => {
    const first = afterForms[0]?.[apiKey];
    if (first === undefined) return null;
    const allHave = afterForms.every((m) => apiKey in m);
    if (!allHave) return null;
    const allSame = afterForms.every((m) => m[apiKey] === first);
    return allSame ? first : null;
  };

  BULK_APPLY_PRICE_KEYS.forEach((key) => {
    const v = sameAcross(key);
    if (v == null || v === '') return;
    empty.fieldForm.prices[key] = { value: v };
    empty.enabledFields[key] = true;
    anyEnabled = true;
  });

  const isMfr = sameAcross('is_manufacturer_promotion');
  if (isMfr === 'true' || isMfr === 'false') {
    empty.fieldForm.isManufacturerPromotion = { value: isMfr === 'true' };
    empty.enabledFields.isManufacturerPromotion = true;
    anyEnabled = true;
  }

  const mfrStart = sameAcross('manufacturer_promotion_start_date');
  const mfrEnd = sameAcross('manufacturer_promotion_end_date');
  if (mfrStart != null || mfrEnd != null) {
    empty.fieldForm.manufacturerPromotionPeriod = {
      startDate: mfrStart ?? '',
      endDate: mfrEnd ?? '',
    };
    empty.enabledFields.manufacturerPromotionPeriod = true;
    anyEnabled = true;
  }

  const isPromo = sameAcross('is_promotion');
  if (isPromo === 'true' || isPromo === 'false') {
    empty.fieldForm.isPromotion = { value: isPromo === 'true' };
    empty.enabledFields.isPromotion = true;
    anyEnabled = true;
  }

  const promoStart = sameAcross('promotion_start_date');
  const promoEnd = sameAcross('promotion_end_date');
  if (promoStart != null || promoEnd != null) {
    empty.fieldForm.promotionPeriod = {
      startDate: promoStart ?? '',
      endDate: promoEnd ?? '',
    };
    empty.enabledFields.promotionPeriod = true;
    anyEnabled = true;
  }

  return anyEnabled ? empty : null;
}

/**
 * 일괄적용 행에서 체크된 컬럼은 아래 상품 행에서 수정 불가.
 * 행이 없거나 미체크면 잠그지 않는다. 삭제 버튼은 대상이 아님.
 */
export function isBulkApplyColumnLocked(
  bulkApplyRow: BulkApplyRowState | null | undefined,
  key: BulkApplyFieldKey,
): boolean {
  return bulkApplyRow?.enabledFields[key] === true;
}
