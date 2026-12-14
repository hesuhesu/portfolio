/** yyyy-MM → 2026년 6월 */
export function formatYearMonthLabel(yearMonth: string): string {
  const [year, month] = yearMonth.split('-');
  if (!year || !month) {
    return yearMonth;
  }
  return `${year}년 ${Number(month)}월`;
}

/** 월간 리포트 숫자·점수 표시 — 로딩 전 `-` */
export function formatMonthlyScore(
  value: number | null | undefined,
  ready: boolean,
): string {
  if (!ready || value == null) {
    return '-';
  }
  if (Math.abs(value - Math.round(value)) < 0.001) {
    return String(Math.round(value));
  }
  return value.toFixed(1);
}

export function formatMonthlyPercent(
  value: number | null | undefined,
  ready: boolean,
): string {
  if (!ready || value == null) {
    return '-';
  }
  return String(value);
}

export function formatMonthlyCount(
  value: number | null | undefined,
  ready: boolean,
): string {
  if (!ready || value == null) {
    return '-';
  }
  return String(value);
}

const BADGE_COLOR_BY_CODE: Record<string, string> = {
  STEADY_RECORD: 'red',
  WEARING_MASTER: 'green',
  SATISFACTION: 'orange',
  STREAK: 'purple',
};

/** 뱃지 카드 색상 클래스 */
export function resolveBadgeColorClass(code: string): string {
  return BADGE_COLOR_BY_CODE[code] ?? 'grey';
}

const CIRCLE_NUM_ICONS = [
  'circlenum-1.svg',
  'circlenum-2.svg',
  'circlenum-3.svg',
  'circlenum-4.svg',
] as const;

export function resolveCircleNumIcon(index: number): string {
  return CIRCLE_NUM_ICONS[index] ?? CIRCLE_NUM_ICONS[0];
}
