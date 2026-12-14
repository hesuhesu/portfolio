/** 백엔드 NoticeTargetBrand enum 과 동일: HANA / CARE / ALL */
export const NOTICE_TARGET_BRAND_OPTIONS = [
  { value: 'HANA', label: '하나히어링' },
  { value: 'CARE', label: '케어히어링' },
  { value: 'ALL', label: '전체' },
] as const;

/** 목록 탭: 전체(필터 없음) / 하나 / 케어 — 등록의 ALL(전체 대상)과 별개 */
export const NOTICE_TARGET_BRAND_TAB_OPTIONS = [
  { value: '', label: '전체' },
  { value: 'HANA', label: '하나히어링' },
  { value: 'CARE', label: '케어히어링' },
] as const;

export type NoticeTargetBrandValue =
  (typeof NOTICE_TARGET_BRAND_OPTIONS)[number]['value'];

export type NoticeTargetBrandTabOption =
  (typeof NOTICE_TARGET_BRAND_TAB_OPTIONS)[number];

/**
 * 공지 목록 탭.
 * - 본부: 전체(ALL만) / 하나히어링 / 케어히어링
 * - 케어 가맹: 전체(ALL+케어) / 케어히어링
 * - 하나 가맹: 전체(ALL+하나) / 하나히어링
 */
export function getNoticeTargetBrandTabOptions(params: {
  isHq: boolean;
  franchiseBrand?: string | null;
}): NoticeTargetBrandTabOption[] {
  if (params.isHq) {
    return [...NOTICE_TARGET_BRAND_TAB_OPTIONS];
  }
  const brand = params.franchiseBrand === 'CARE' ? 'CARE' : 'HANA';
  return NOTICE_TARGET_BRAND_TAB_OPTIONS.filter(
    (o) => o.value === '' || o.value === brand,
  );
}

/** API의 targetBrand → 화면 라벨 */
export function labelForNoticeTargetBrand(
  targetBrand: string | null | undefined,
): string {
  const key = targetBrand?.trim();
  if (!key) return '전체';
  const found = NOTICE_TARGET_BRAND_OPTIONS.find((o) => o.value === key);
  return found?.label ?? key;
}

/** 가맹·직원 작성: 선택 가맹점 브랜드 → 기본 targetBrand (ALL 불가) */
export function resolveFranchiseNoticeTargetBrand(
  franchiseBrand?: string | null,
): 'HANA' | 'CARE' {
  return franchiseBrand === 'CARE' ? 'CARE' : 'HANA';
}

/** 직영(franchiseCode=H/HH) — 공지 작성 시 HANA/CARE 선택 가능 */
export function isDirectFranchiseCode(franchiseCode?: string | null): boolean {
  return franchiseCode === 'H' || franchiseCode === 'HH';
}

/** 직영 작성용 대상 가맹구분(하나/케어). ALL 제외 */
export const NOTICE_TARGET_BRAND_OPTIONS_DIRECT =
  NOTICE_TARGET_BRAND_OPTIONS.filter(
    (o) => o.value === 'HANA' || o.value === 'CARE',
  );
