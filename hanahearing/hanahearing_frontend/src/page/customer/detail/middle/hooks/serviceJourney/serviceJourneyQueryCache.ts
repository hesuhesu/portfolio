import type { QueryClient } from '@tanstack/react-query';
import type { ServiceJourneyGetRes } from './useGetServiceJourney';

/**
 * PATCH 응답의 journey를 캐시에 직접 반영한다.
 * invalidate → reconcile → AUTO 재체크가 수동 해제를 되돌리는 것을 막기 위함.
 */
export function setServiceJourneyQueryDataFromGetResult(
  qc: QueryClient,
  customerId: number,
  result: ServiceJourneyGetRes | null | undefined,
): void {
  if (customerId <= 0 || result == null) {
    return;
  }
  qc.setQueryData(['serviceJourney', customerId], (old: unknown) => {
    const prev = old as
      | { data?: { code?: string; result?: unknown } }
      | undefined;
    if (prev?.data) {
      return {
        ...prev,
        data: {
          ...prev.data,
          code: prev.data.code ?? '0000',
          result,
        },
      };
    }
    return {
      data: {
        code: '0000',
        result,
      },
    };
  });
}
