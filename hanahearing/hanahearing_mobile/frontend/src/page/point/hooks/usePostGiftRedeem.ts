import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { postGiftRedeemApi } from '@/api/point';
import { invalidatePointQueries } from '../utils/invalidatePointQueries';

/** 기프트 교환 — 성공 시 포인트·쿠폰 캐시 갱신 */
export function usePostGiftRedeem(onError?: (message: string) => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (giftId: number) => postGiftRedeemApi(giftId),
    onSuccess: () => invalidatePointQueries(queryClient),
    onError: (error: unknown) => {
      let message = '교환에 실패했습니다.';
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
