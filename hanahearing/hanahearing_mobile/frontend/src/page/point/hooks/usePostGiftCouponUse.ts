import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { postGiftCouponUseApi } from '@/api/point';
import { invalidatePointQueries } from '../utils/invalidatePointQueries';

/** 쿠폰 사용 완료 — 성공 시 쿠폰함 캐시 갱신 */
export function usePostGiftCouponUse(onError?: (message: string) => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (giftCouponId: number) => postGiftCouponUseApi(giftCouponId),
    onSuccess: () => invalidatePointQueries(queryClient),
    onError: (error: unknown) => {
      let message = '쿠폰 처리에 실패했습니다.';
      if (axios.isAxiosError(error)) {
        const apiMessage = error.response?.data?.message;
        if (typeof apiMessage === 'string' && apiMessage.trim()) {
          message = apiMessage;
        }
      }
      onError?.(message);
    },
  });
}
