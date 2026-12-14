import type { QueryClient } from '@tanstack/react-query';

/** 포인트·기프트 관련 캐시 갱신 */
export function invalidatePointQueries(queryClient: QueryClient) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: ['myPoint'] }),
    queryClient.invalidateQueries({ queryKey: ['pointSummary'] }),
    queryClient.invalidateQueries({ queryKey: ['pointHistory'] }),
    queryClient.invalidateQueries({ queryKey: ['giftList'] }),
    queryClient.invalidateQueries({ queryKey: ['myGiftCoupons'] }),
  ]);
}
