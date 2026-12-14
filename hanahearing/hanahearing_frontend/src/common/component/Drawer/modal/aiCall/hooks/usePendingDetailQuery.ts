import { useQuery } from '@tanstack/react-query';
import {
  getCustomerCallAiPendingDetailApi,
  type CallAiPendingDetail,
} from '../../../../../../api/customer/callAi';
import { getApiResult } from '../utils/apiResult';

/** requestId 기준 pending 상세(캐시 키: callAiPendingDetail, requestId). */
export const usePendingDetailQuery = (requestId: number | undefined) =>
  useQuery({
    queryKey: ['callAiPendingDetail', requestId],
    queryFn: async () => {
      const res = await getCustomerCallAiPendingDetailApi(Number(requestId));
      return getApiResult<CallAiPendingDetail>(res);
    },
    enabled: !!requestId,
  });
