import { useQuery } from '@tanstack/react-query';
import {
  getCustomerCallAiPendingListApi,
  type CallAiPendingListItem,
} from '../../../../../../api/customer/callAi';
import { getApiResult } from '../utils/apiResult';

/** 사이드바·모달이 동일 간격으로 pending 목록을 갱신한다. */
export const AI_CALL_PENDING_POLL_MS = 5 * 1000;

type UsePendingListQueryOptions = {
  /** 헤더 franchiseIdAtom — 변경 시 queryKey로 재조회 */
  franchiseId?: number | null;
  enabled?: boolean;
};

/** AI 통화 pending 목록(캐시 키: callAiPendingList, franchiseId). */
export const usePendingListQuery = (options?: UsePendingListQueryOptions) => {
  const franchiseId = options?.franchiseId ?? null;

  return useQuery({
    queryKey: ['callAiPendingList', franchiseId],
    queryFn: async () => {
      const res = await getCustomerCallAiPendingListApi(franchiseId);
      return getApiResult<CallAiPendingListItem[]>(res);
    },
    enabled: (options?.enabled ?? true) && franchiseId != null,
    refetchInterval: AI_CALL_PENDING_POLL_MS,
    refetchOnWindowFocus: false,
  });
};
