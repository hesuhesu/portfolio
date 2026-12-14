import dayjs from 'dayjs';

export function yearChanging(date: string): string {
  const d = dayjs(date);
  const year = d.year();
  const month = d.month() + 1; // 0부터 시작

  // 학년도 계산: 3월 1일부터 다음 해 2월 말까지가 한 학년도
  // 예: 2025-03-01 <= today < 2026-03-01 이면 year = 2025
  //     2026-03-01 <= today < 2027-03-01 이면 year = 2026
  return String(month >= 3 ? year : year - 1);
}
