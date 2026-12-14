/** 홈 D-day 표시 — 로딩·데이터 없음 `-` */
export function formatHomeDday(
  daysUntil: number | null | undefined,
  isLoading: boolean,
): string {
  if (isLoading || daysUntil == null) {
    return '-';
  }
  if (daysUntil === 0) {
    return 'D-day';
  }
  if (daysUntil > 0) {
    return `D-${daysUntil}`;
  }
  return '-';
}

/** 급여 재신청 가능일 — `2026년 2월 15일 가능` */
export function formatBenefitReapplyLabel(
  eligibleDate: string | null | undefined,
  daysUntil: number | null | undefined,
  isLoading: boolean,
): string {
  if (isLoading) {
    return '-';
  }
  if (daysUntil === 0) {
    return '지금 신청 가능';
  }
  if (!eligibleDate) {
    return '-';
  }
  const [year, month, day] = eligibleDate.split('-').map(Number);
  if (!year || !month || !day) {
    return '-';
  }
  return `${year}년 ${month}월 ${day}일 가능`;
}

/** 보증 만료 예정 부제 — `2028년 11월 20일 만료` */
export function formatWarrantyExpiringSubtitle(
  warrantyExpiringDate: string | null | undefined,
  isLoading: boolean,
): string {
  if (isLoading) {
    return '-';
  }
  if (!warrantyExpiringDate) {
    return '-';
  }
  const [year, month, day] = warrantyExpiringDate.split('-').map(Number);
  if (!year || !month || !day) {
    return '-';
  }
  return `${year}년 ${month}월 ${day}일 만료`;
}
