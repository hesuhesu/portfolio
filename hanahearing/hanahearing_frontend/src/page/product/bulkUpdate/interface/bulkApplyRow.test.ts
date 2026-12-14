import {
  applyBulkApplyToTargets,
  createEmptyBulkApplyRowState,
  defaultBulkApplyEnabledFields,
  deriveBulkApplyRowFromDetailTargets,
  enabledFieldsForKeys,
  hasBulkApplyFieldValue,
  isBulkApplyColumnLocked,
  mergeTargetsForSubmit,
  patchFieldFormWithBulkApply,
  toggleBulkApplyEnabledField,
} from './bulkApplyRow';
import {
  BulkUpdateFieldFormState,
  BulkUpdateTargetProductType,
  defaultBulkUpdateFieldFormState,
} from './create';

function cloneForm(
  override?: Partial<BulkUpdateFieldFormState>,
): BulkUpdateFieldFormState {
  return {
    productName: { value: '원본상품' },
    prices: {
      hq_price: { value: '1000' },
      ph_price: { value: '2000' },
      new_franchise_price: { value: '3000' },
      franchise_price: { value: '4000' },
      special_price1: { value: '5000' },
      special_price2: { value: '6000' },
      promotion_price: { value: '7000' },
      manufacturer_promotion_price: { value: '8000' },
    },
    isPromotion: { value: false },
    promotionPeriod: { startDate: '2026-01-01', endDate: '2026-01-31' },
    isManufacturerPromotion: { value: false },
    manufacturerPromotionPeriod: {
      startDate: '2026-02-01',
      endDate: '2026-02-28',
    },
    ...override,
  };
}

function target(
  productId: number,
  fieldForm: BulkUpdateFieldFormState,
): BulkUpdateTargetProductType {
  return {
    productId,
    productCode: `P-${productId}`,
    productName: `상품${productId}`,
    categoryName: '보청기',
    manufacturerName: '제조사',
    canSubsidy: true,
    hqPrice: 1000,
    promotionPrice: 7000,
    promotion: false,
    available: true,
    fieldForm,
  };
}

describe('일괄적용 행 — 저장 시 체크 필드만 merge', () => {
  it('체크한 가격만 덮고 미체크 가격은 상품 값을 유지한다', () => {
    const bulk = createEmptyBulkApplyRowState();
    bulk.fieldForm.prices.hq_price = { value: '9999' };
    bulk.fieldForm.prices.ph_price = { value: '8888' };

    const next = patchFieldFormWithBulkApply(
      cloneForm(),
      bulk.fieldForm,
      enabledFieldsForKeys(['hq_price']),
    );

    expect(next.prices.hq_price.value).toBe('9999');
    expect(next.prices.ph_price.value).toBe('2000');
  });

  it('프로모션 기간만 체크하면 기간만 반영한다', () => {
    const bulk = createEmptyBulkApplyRowState();
    bulk.fieldForm.promotionPeriod = {
      startDate: '2026-10-01',
      endDate: '2026-10-31',
    };

    const next = patchFieldFormWithBulkApply(
      cloneForm(),
      bulk.fieldForm,
      enabledFieldsForKeys(['promotionPeriod']),
    );

    expect(next.promotionPeriod).toEqual({
      startDate: '2026-10-01',
      endDate: '2026-10-31',
    });
    expect(next.prices.hq_price.value).toBe('1000');
    expect(next.isPromotion.value).toBe(false);
  });

  it('미체크 컬럼은 일괄적용 행에 값이 있어도 덮지 않는다', () => {
    const bulk = createEmptyBulkApplyRowState();
    bulk.fieldForm.prices.hq_price = { value: '111' };
    bulk.fieldForm.prices.ph_price = { value: '222' };
    bulk.enabledFields.hq_price = true;

    const original = cloneForm();
    const next = patchFieldFormWithBulkApply(
      original,
      bulk.fieldForm,
      bulk.enabledFields,
    );

    expect(next.prices.hq_price.value).toBe('111');
    expect(next.prices.ph_price.value).toBe('2000');
  });

  it('제출 merge는 전 상품 사본만 바꾸고 원본 행은 그대로 둔다', () => {
    const bulk = createEmptyBulkApplyRowState();
    bulk.fieldForm.prices.hq_price = { value: '111' };
    bulk.enabledFields.hq_price = true;

    const originals = [target(1, cloneForm()), target(2, cloneForm())];
    const merged = mergeTargetsForSubmit(originals, bulk);

    expect(merged[0].fieldForm.prices.hq_price.value).toBe('111');
    expect(merged[1].fieldForm.prices.hq_price.value).toBe('111');
    expect(merged[0].fieldForm.prices.ph_price.value).toBe('2000');
    expect(originals[0].fieldForm.prices.hq_price.value).toBe('1000');
    expect(originals[1].fieldForm.prices.hq_price.value).toBe('1000');
  });

  it('일괄적용 행이 없으면 상품 목록을 그대로 반환한다', () => {
    const originals = [target(1, cloneForm())];
    expect(mergeTargetsForSubmit(originals, null)).toBe(originals);
  });

  it('applyBulkApplyToTargets도 체크된 컬럼만 전 상품에 반영한다', () => {
    const bulk = createEmptyBulkApplyRowState();
    bulk.fieldForm.prices.hq_price = { value: '111' };

    const rows = applyBulkApplyToTargets(
      [target(1, cloneForm()), target(2, cloneForm())],
      bulk.fieldForm,
      enabledFieldsForKeys(['hq_price']),
    );

    expect(rows[0].fieldForm.prices.hq_price.value).toBe('111');
    expect(rows[1].fieldForm.prices.hq_price.value).toBe('111');
    expect(rows[0].fieldForm.prices.ph_price.value).toBe('2000');
  });

  it('체크된 컬럼만 상품 행에서 잠그고 미체크·행 없음은 잠그지 않는다', () => {
    const bulk = createEmptyBulkApplyRowState();
    bulk.enabledFields.hq_price = true;
    expect(isBulkApplyColumnLocked(bulk, 'hq_price')).toBe(true);
    expect(isBulkApplyColumnLocked(bulk, 'ph_price')).toBe(false);
    expect(isBulkApplyColumnLocked(bulk, 'promotionPeriod')).toBe(false);
    expect(isBulkApplyColumnLocked(null, 'hq_price')).toBe(false);
  });

  it('기본 enabled는 모두 해제이다', () => {
    expect(
      Object.values(defaultBulkApplyEnabledFields).every((v) => v === false),
    ).toBe(true);
    expect(
      hasBulkApplyFieldValue(defaultBulkUpdateFieldFormState, 'hq_price'),
    ).toBe(false);
  });
});

describe('일괄적용 행 — 프로모션 체크 시 적용기간 연동', () => {
  it('H/S 프로모션 체크 시 기간 키도 함께 true가 된다', () => {
    const hOn = toggleBulkApplyEnabledField(
      defaultBulkApplyEnabledFields,
      'isManufacturerPromotion',
      true,
    );
    expect(hOn.isManufacturerPromotion).toBe(true);
    expect(hOn.manufacturerPromotionPeriod).toBe(true);
    expect(hOn.promotionPeriod).toBe(false);

    const sOn = toggleBulkApplyEnabledField(
      defaultBulkApplyEnabledFields,
      'isPromotion',
      true,
    );
    expect(sOn.isPromotion).toBe(true);
    expect(sOn.promotionPeriod).toBe(true);
    expect(sOn.manufacturerPromotionPeriod).toBe(false);
  });

  it('프로모션 해제 시 이미 켜 둔 기간 체크는 유지한다', () => {
    const primed = toggleBulkApplyEnabledField(
      defaultBulkApplyEnabledFields,
      'isPromotion',
      true,
    );
    const off = toggleBulkApplyEnabledField(primed, 'isPromotion', false);
    expect(off.isPromotion).toBe(false);
    expect(off.promotionPeriod).toBe(true);
  });
});

describe('상세 대상 → 일괄적용 행 복원', () => {
  it('전 대상 공통 가격만 템플릿에 켠다', () => {
    const derived = deriveBulkApplyRowFromDetailTargets([
      {
        fields: [
          { fieldKey: 'hq_price', fieldValue: '9999' },
          { fieldKey: 'ph_price', fieldValue: '100' },
        ],
      },
      {
        fields: [
          { fieldKey: 'hq_price', fieldValue: '9999' },
          { fieldKey: 'ph_price', fieldValue: '200' },
        ],
      },
    ]);

    expect(derived).not.toBeNull();
    expect(derived!.enabledFields.hq_price).toBe(true);
    expect(derived!.fieldForm.prices.hq_price.value).toBe('9999');
    expect(derived!.enabledFields.ph_price).toBe(false);
  });

  it('공통 필드가 없으면 null', () => {
    expect(
      deriveBulkApplyRowFromDetailTargets([
        { fields: [{ fieldKey: 'hq_price', fieldValue: '1' }] },
        { fields: [{ fieldKey: 'hq_price', fieldValue: '2' }] },
      ]),
    ).toBeNull();
  });
});
