/** 백엔드 NoticeCategory enum 과 동일한 값·표시 라벨 */
export const NOTICE_CATEGORY_OPTIONS = [
  { value: 'TREND', label: '최신동향' },
  { value: 'ANOS_SYSTEM', label: 'ANOS시스템' },
  { value: 'PRODUCT_EQUIPMENT', label: '제품/장비' },
  { value: 'MARKETING_BRANDING', label: '마케팅/브랜딩' },
  { value: 'CAPABILITY_ENHANCEMENT', label: '역량강화' },
  { value: 'HEAD_OFFICE_POLICY', label: '본사 운영정책' },
  { value: 'MANUFACTURER_POLICY', label: '제조사 정책' },
] as const;

export type NoticeCategoryValue =
  (typeof NOTICE_CATEGORY_OPTIONS)[number]['value'];

/** API의 category(enum 문자열) → 화면 라벨 */
export function labelForNoticeCategory(
  category: string | null | undefined,
): string {
  const key = category?.trim();
  if (!key) return '-';
  const found = NOTICE_CATEGORY_OPTIONS.find((o) => o.value === key);
  return found?.label ?? '-';
}
