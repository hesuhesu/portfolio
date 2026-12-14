import { format, isValid, parseISO } from 'date-fns';

/** 다음 점검일 API 시각 → yyyy.MM.dd HH:mm */
export function formatNextReserveAt(
  value: string | null | undefined,
): string | null {
  if (!value?.trim()) {
    return null;
  }

  const parsed = parseISO(value);
  if (!isValid(parsed)) {
    return null;
  }

  return format(parsed, 'yyyy.MM.dd HH:mm');
}
