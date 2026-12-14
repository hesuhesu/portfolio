import type { QueryClient } from '@tanstack/react-query';

/** 실전 제출 후 적립금·캘린더·포인트 허브 캐시 갱신 */
export function invalidateAfterSurveySubmit(queryClient: QueryClient) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: ['myPoint'] }),
    queryClient.invalidateQueries({ queryKey: ['pointSummary'] }),
    queryClient.invalidateQueries({ queryKey: ['pointHistory'] }),
    queryClient.invalidateQueries({ queryKey: ['emaCalendar'] }),
    queryClient.invalidateQueries({ queryKey: ['emaCalendarDaily'] }),
    // 월간 리포트·말소리 이해 — 제출 직후 내 청력 탭 갱신
    queryClient.invalidateQueries({ queryKey: ['monthlyReport'] }),
    queryClient.invalidateQueries({ queryKey: ['speechUnderstanding'] }),
  ]);
}
