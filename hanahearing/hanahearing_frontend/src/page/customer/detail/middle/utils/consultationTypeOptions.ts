/** 상담 분류(type1/type2) 옵션 — DB에 한글 라벨 그대로 저장 */

export const CONSULTATION_TYPE1_OPTIONS = [
  { value: '방문상담', label: '방문상담' },
  { value: '전화상담', label: '전화상담' },
  { value: '병원/요양원 방문', label: '병원/요양원 방문' },
] as const;

const VISIT_TYPE2_OPTIONS = [
  { value: '일반', label: '일반' },
  { value: '착용', label: '착용' },
  { value: '피팅', label: '피팅' },
  { value: '병원', label: '병원' },
  { value: '정기관리', label: '정기관리' },
] as const;

const PHONE_TYPE2_OPTIONS = [
  { value: '일반상담', label: '일반상담' },
  { value: 'CS콜', label: 'CS콜' },
] as const;

/** type1에 2뎁스(type2)가 있는지 */
export function isConsultationType2Enabled(
  type1: string | undefined | null,
): boolean {
  return type1 === '방문상담' || type1 === '전화상담';
}

/** type1별 type2 옵션 (없으면 빈 배열) */
export function getConsultationType2Options(
  type1: string | undefined | null,
): ReadonlyArray<{ value: string; label: string }> {
  if (type1 === '방문상담') return VISIT_TYPE2_OPTIONS;
  if (type1 === '전화상담') return PHONE_TYPE2_OPTIONS;
  return [];
}

/** 현재 type2가 type1 옵션에 맞는지 (빈 값은 허용) */
export function isConsultationType2ValidForType1(
  type1: string | undefined | null,
  type2: string | undefined | null,
): boolean {
  const t2 = (type2 ?? '').trim();
  if (!t2) return true;
  return getConsultationType2Options(type1).some((o) => o.value === t2);
}
