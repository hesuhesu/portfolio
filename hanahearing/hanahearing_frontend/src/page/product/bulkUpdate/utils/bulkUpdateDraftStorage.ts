import {
  BulkApplyEnabledFields,
  BulkApplyFieldKey,
  BulkApplyRowState,
  BULK_APPLY_FIELD_KEYS,
  createEmptyBulkApplyRowState,
  defaultBulkApplyEnabledFields,
} from '../interface/bulkApplyRow';
import {
  BoolFieldState,
  BulkUpdateFieldFormState,
  BulkUpdateTargetProductType,
  defaultBulkUpdateFieldFormState,
  PeriodFieldState,
  PriceFieldState,
  StringFieldState,
} from '../interface/create';
import { BulkUpdateScheduleFields } from '../interface/schedule';

/** 일괄적용 등록 임시저장 (주문 draft와 키 분리) */
const DRAFT_STORAGE_KEY = 'hanahearing_product_bulk_update_draft';

export interface ProductBulkUpdateDraftData {
  description: string;
  targets: BulkUpdateTargetProductType[];
  scheduleForm: BulkUpdateScheduleFields;
  savedAt: string;
  /** 없으면 구 draft — 일괄적용 행 없음 */
  bulkApplyRow?: BulkApplyRowState | null;
}

const PRICE_KEYS = Object.keys(defaultBulkUpdateFieldFormState.prices) as Array<
  keyof BulkUpdateFieldFormState['prices']
>;

/** JSON에서 문자열 필드 안전하게 복원 */
function parseStringField(raw: unknown): StringFieldState {
  if (raw && typeof raw === 'object' && 'value' in raw) {
    const value = (raw as StringFieldState).value;
    return { value: value == null ? '' : String(value) };
  }
  if (typeof raw === 'string' || typeof raw === 'number') {
    return { value: String(raw) };
  }
  return { value: '' };
}

/** JSON에서 가격 필드 안전하게 복원 */
function parsePriceField(raw: unknown): PriceFieldState {
  if (raw && typeof raw === 'object' && 'value' in raw) {
    const value = (raw as PriceFieldState).value;
    return { value: value == null ? '' : String(value) };
  }
  if (typeof raw === 'string' || typeof raw === 'number') {
    return { value: String(raw) };
  }
  return { value: '' };
}

/** JSON에서 boolean|null 필드 복원 */
function parseBoolField(raw: unknown): BoolFieldState {
  if (raw && typeof raw === 'object' && 'value' in raw) {
    const value = (raw as BoolFieldState).value;
    if (value === true || value === false) return { value };
    return { value: null };
  }
  if (raw === true || raw === false) return { value: raw };
  return { value: null };
}

/** JSON에서 기간 필드 복원 */
function parsePeriodField(raw: unknown): PeriodFieldState {
  if (!raw || typeof raw !== 'object') {
    return { startDate: '', endDate: '' };
  }
  const o = raw as PeriodFieldState;
  return {
    startDate: typeof o.startDate === 'string' ? o.startDate : '',
    endDate: typeof o.endDate === 'string' ? o.endDate : '',
  };
}

/** fieldForm 누락·부분 JSON도 default와 병합해 복원 */
export function parseBulkUpdateFieldForm(
  raw: unknown,
): BulkUpdateFieldFormState {
  const base: BulkUpdateFieldFormState = {
    productName: { ...defaultBulkUpdateFieldFormState.productName },
    prices: { ...defaultBulkUpdateFieldFormState.prices },
    isPromotion: { ...defaultBulkUpdateFieldFormState.isPromotion },
    promotionPeriod: { ...defaultBulkUpdateFieldFormState.promotionPeriod },
    isManufacturerPromotion: {
      ...defaultBulkUpdateFieldFormState.isManufacturerPromotion,
    },
    manufacturerPromotionPeriod: {
      ...defaultBulkUpdateFieldFormState.manufacturerPromotionPeriod,
    },
  };

  if (!raw || typeof raw !== 'object') return base;

  const f = raw as Partial<BulkUpdateFieldFormState>;
  const pricesRaw =
    f.prices && typeof f.prices === 'object'
      ? (f.prices as Record<string, unknown>)
      : {};

  base.productName = parseStringField(f.productName);

  PRICE_KEYS.forEach((key) => {
    base.prices[key] = parsePriceField(pricesRaw[key]);
  });

  base.isPromotion = parseBoolField(f.isPromotion);
  base.promotionPeriod = parsePeriodField(f.promotionPeriod);
  base.isManufacturerPromotion = parseBoolField(f.isManufacturerPromotion);
  base.manufacturerPromotionPeriod = parsePeriodField(
    f.manufacturerPromotionPeriod,
  );

  return base;
}

function parseNullableNumber(raw: unknown): number | null {
  if (raw == null || raw === '') return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

function parseNullableBoolean(raw: unknown): boolean | null {
  if (raw === true || raw === false) return raw;
  return null;
}

/** 대상 상품 1건 파싱 — productId 없으면 제외 */
export function parseBulkUpdateTarget(
  raw: unknown,
): BulkUpdateTargetProductType | null {
  if (!raw || typeof raw !== 'object') return null;
  const t = raw as Record<string, unknown>;
  const productId = Number(t.productId);
  if (!Number.isFinite(productId) || productId <= 0) return null;

  const fieldForm = parseBulkUpdateFieldForm(t.fieldForm);
  const snapshotName = typeof t.productName === 'string' ? t.productName : '';
  // 구 draft에 productName 필드가 없으면 스냅샷으로 채움
  if (!fieldForm.productName.value && snapshotName) {
    fieldForm.productName = { value: snapshotName };
  }

  return {
    productId,
    productCode: typeof t.productCode === 'string' ? t.productCode : '',
    productName: snapshotName,
    categoryName:
      typeof t.categoryName === 'string' || t.categoryName === null
        ? (t.categoryName as string | null)
        : null,
    manufacturerName:
      typeof t.manufacturerName === 'string' || t.manufacturerName === null
        ? (t.manufacturerName as string | null)
        : null,
    canSubsidy: parseNullableBoolean(t.canSubsidy),
    hqPrice: parseNullableNumber(t.hqPrice),
    promotionPrice: parseNullableNumber(t.promotionPrice),
    promotion: parseNullableBoolean(t.promotion),
    available: parseNullableBoolean(t.available),
    fieldForm,
  };
}

/** 예약 폼 파싱 — 없거나 깨지면 기본값 */
export function parseScheduleForm(
  raw: unknown,
  fallback: BulkUpdateScheduleFields,
): BulkUpdateScheduleFields {
  if (!raw || typeof raw !== 'object') return { ...fallback };
  const s = raw as Partial<BulkUpdateScheduleFields>;
  return {
    scheduleDate:
      typeof s.scheduleDate === 'string' && s.scheduleDate
        ? s.scheduleDate
        : fallback.scheduleDate,
    scheduleHour:
      typeof s.scheduleHour === 'string' && s.scheduleHour
        ? s.scheduleHour
        : fallback.scheduleHour,
    scheduleMinute:
      typeof s.scheduleMinute === 'string' && s.scheduleMinute
        ? s.scheduleMinute
        : fallback.scheduleMinute,
  };
}

/** 스토리지 JSON → draft (깨진 항목은 스킵) */
export function parseProductBulkUpdateDraft(
  raw: unknown,
  scheduleFallback: BulkUpdateScheduleFields,
): ProductBulkUpdateDraftData | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;

  const targetsRaw = Array.isArray(o.targets) ? o.targets : [];
  const targets = targetsRaw
    .map(parseBulkUpdateTarget)
    .filter((t): t is BulkUpdateTargetProductType => t != null);

  const savedAt =
    typeof o.savedAt === 'string' && o.savedAt
      ? o.savedAt
      : new Date().toISOString();

  return {
    description: typeof o.description === 'string' ? o.description : '',
    targets,
    scheduleForm: parseScheduleForm(o.scheduleForm, scheduleFallback),
    savedAt,
    bulkApplyRow: parseBulkApplyRow(o.bulkApplyRow),
  };
}

/** 일괄적용 행 JSON 복원. 없거나 깨지면 null */
export function parseBulkApplyRow(raw: unknown): BulkApplyRowState | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  const empty = createEmptyBulkApplyRowState();
  const enabledRaw =
    o.enabledFields && typeof o.enabledFields === 'object'
      ? (o.enabledFields as Record<string, unknown>)
      : {};

  const enabledFields: BulkApplyEnabledFields = {
    ...defaultBulkApplyEnabledFields,
  };
  BULK_APPLY_FIELD_KEYS.forEach((key: BulkApplyFieldKey) => {
    enabledFields[key] = enabledRaw[key] === true;
  });

  return {
    fieldForm: parseBulkUpdateFieldForm(o.fieldForm ?? empty.fieldForm),
    enabledFields,
  };
}

export const hasProductBulkUpdateDraft = (): boolean => {
  try {
    return localStorage.getItem(DRAFT_STORAGE_KEY) != null;
  } catch {
    return false;
  }
};

export const getProductBulkUpdateDraft = (
  scheduleFallback: BulkUpdateScheduleFields,
): ProductBulkUpdateDraftData | null => {
  try {
    const json = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!json) return null;
    return parseProductBulkUpdateDraft(JSON.parse(json), scheduleFallback);
  } catch (error) {
    console.error('Failed to load product bulk update draft:', error);
    return null;
  }
};

export const saveProductBulkUpdateDraft = (
  description: string,
  targets: BulkUpdateTargetProductType[],
  scheduleForm: BulkUpdateScheduleFields,
  bulkApplyRow?: BulkApplyRowState | null,
): void => {
  const draftData: ProductBulkUpdateDraftData = {
    description,
    targets,
    scheduleForm,
    savedAt: new Date().toISOString(),
    bulkApplyRow: bulkApplyRow ?? null,
  };
  localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftData));
};

export const clearProductBulkUpdateDraft = (): void => {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear product bulk update draft:', error);
  }
};
