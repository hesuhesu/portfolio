import {
  eachDayOfInterval,
  endOfWeek,
  format,
  parseISO,
  startOfWeek,
} from 'date-fns';
import { ko } from 'date-fns/locale';
import type { EmaCalendarDay } from '@/api/ema';

const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'] as const;
const TOTAL_DAILY_ROUNDS = 4;

export type PointWeekDayItem = {
  date: string;
  weekdayLabel: string;
  completedRounds: number;
  totalRounds: number;
};

/** 이번 주(일~토) 7일 캘린더 슬라이스 */
export function buildPointWeekDays(
  calendarDays: EmaCalendarDay[],
  referenceDate: Date = new Date(),
): PointWeekDayItem[] {
  const weekStart = startOfWeek(referenceDate, { weekStartsOn: 0 });
  const weekEnd = endOfWeek(referenceDate, { weekStartsOn: 0 });
  const dayMap = new Map(calendarDays.map((day) => [day.date, day]));

  return eachDayOfInterval({ start: weekStart, end: weekEnd }).map((date) => {
    const dateKey = format(date, 'yyyy-MM-dd');
    const calendarDay = dayMap.get(dateKey);
    const completedRounds = calendarDay?.completedRounds ?? inferCompletedRounds(calendarDay?.status);

    return {
      date: dateKey,
      weekdayLabel: WEEKDAY_LABELS[date.getDay()],
      completedRounds,
      totalRounds: TOTAL_DAILY_ROUNDS,
    };
  });
}

function inferCompletedRounds(
  status: EmaCalendarDay['status'] | undefined,
): number {
  if (status === 'C') return TOTAL_DAILY_ROUNDS;
  if (status === 'P') return 1;
  return 0;
}

export function formatCouponExpiry(value: string | null | undefined): string {
  if (!value) return '유효기간 없음';
  const parsed = parseISO(value);
  if (Number.isNaN(parsed.getTime())) return '유효기간 없음';
  return `${format(parsed, 'yyyy.MM.dd', { locale: ko })}까지`;
}
