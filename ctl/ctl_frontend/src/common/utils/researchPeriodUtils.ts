import dayjs from 'dayjs';

/** 조사 연도 선택 가능 시작 연도 */
export const RESEARCH_START_YEAR = 2016;

export function getCurrentResearchYear(): number {
  return dayjs().year();
}

export function getCurrentResearchMonth(): number {
  return dayjs().month() + 1;
}

export function getDefaultResearchYearMonth(): { year: number; month: number } {
  return {
    year: getCurrentResearchYear(),
    month: getCurrentResearchMonth(),
  };
}

export function isSelectableResearchYear(year: number): boolean {
  return (
    Number.isInteger(year) &&
    year >= RESEARCH_START_YEAR &&
    year <= getCurrentResearchYear()
  );
}

/** 해당 연도에서 선택 가능한 최대 월 (올해=현재월, 과거=12, 미래=0) */
export function getMaxSelectableMonth(year: number): number {
  const currentYear = getCurrentResearchYear();
  if (year < currentYear) return 12;
  if (year > currentYear) return 0;
  return getCurrentResearchMonth();
}

export function isSelectableResearchMonth(
  year: number,
  month: number,
): boolean {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return false;
  }
  return month <= getMaxSelectableMonth(year);
}

export function getSelectableMonths(year: number): number[] {
  const maxMonth = getMaxSelectableMonth(year);
  return Array.from({ length: maxMonth }, (_, index) => index + 1);
}

export function sanitizeMonthsForYear(
  months: number[],
  year: number,
): number[] {
  const maxMonth = getMaxSelectableMonth(year);
  return [...new Set(months)]
    .filter((month) => month >= 1 && month <= maxMonth)
    .sort((a, b) => a - b);
}

export function clampResearchMonth(year: number, month: number): number {
  const maxMonth = getMaxSelectableMonth(year);
  if (maxMonth <= 0) return 1;
  return Math.min(Math.max(1, month), maxMonth);
}

/** URL·폼 연월을 선택 가능 범위로 맞춤 (해당 연도의 마지막 선택 가능 월) */
export function resolveResearchYearMonth(
  yearInput: string | null | undefined,
  monthInput: string | null | undefined,
): { year: number; month: number } {
  const fallback = getDefaultResearchYearMonth();
  const yearResult = parseResearchYearFromQuery(yearInput ?? null);

  if (!yearResult.valid) {
    return fallback;
  }

  const maxMonth = getMaxSelectableMonth(yearResult.year);
  if (maxMonth <= 0) {
    return fallback;
  }

  const parsedMonth = Number(String(monthInput ?? '').trim());
  if (
    Number.isInteger(parsedMonth) &&
    isSelectableResearchMonth(yearResult.year, parsedMonth)
  ) {
    return { year: yearResult.year, month: parsedMonth };
  }

  return { year: yearResult.year, month: maxMonth };
}

export function parseResearchYearFromQuery(year: string | null) {
  if (!year?.trim()) {
    return { valid: false as const, year: 0 };
  }

  const parsedYear = Number(year);
  if (!isSelectableResearchYear(parsedYear)) {
    return { valid: false as const, year: 0 };
  }

  return { valid: true as const, year: parsedYear };
}

export function parseResearchMonthsFromQuery(
  year: number,
  month: string | null,
): { valid: boolean; months: number[] } {
  if (!month?.trim()) {
    return { valid: false, months: [] };
  }

  const parsed = month
    .split(',')
    .map((value) => Number(value.trim()))
    .filter((value) => Number.isInteger(value));

  if (parsed.length === 0) {
    return { valid: false, months: [] };
  }

  const months = [...new Set(parsed)].sort((a, b) => a - b);

  if (months.some((value) => !isSelectableResearchMonth(year, value))) {
    return { valid: false, months: [] };
  }

  return { valid: true, months };
}

export function parseResearchYearMonthFromQuery(
  year: string | null,
  month: string | null,
) {
  const yearResult = parseResearchYearFromQuery(year);
  if (!yearResult.valid) {
    return { valid: false as const, year: 0, month: 0 };
  }

  const parsedMonth = Number(month?.trim());
  if (!isSelectableResearchMonth(yearResult.year, parsedMonth)) {
    return { valid: false as const, year: 0, month: 0 };
  }

  return {
    valid: true as const,
    year: yearResult.year,
    month: parsedMonth,
  };
}

export function formatMonthsForQuery(months: number[]): string {
  return [...months].sort((a, b) => a - b).join(',');
}

export function buildResearchYearMonthSearchParams(
  year: number,
  month: number,
): { year: string; month: string } {
  return {
    year: String(year),
    month: String(month),
  };
}
