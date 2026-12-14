import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import {
  postPointCashExchangeApi,
  type CashExchangeRequest,
} from '@/api/point';
import { invalidatePointQueries } from '../utils/invalidatePointQueries';

/** 포인트 현금 환전 — 성공 시 포인트·이력 캐시 갱신 */
export function usePostPointCashExchange(onError?: (message: string) => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CashExchangeRequest) =>
      postPointCashExchangeApi(payload),
    onSuccess: () => invalidatePointQueries(queryClient),
    onError: (error: unknown) => {
      let message = '환전 신청에 실패했습니다.';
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
