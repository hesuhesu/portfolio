import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  patchCustomerServiceJourneyForceCompleteApi,
  type ServiceJourneyForceCompletePayload,
} from '../../../../../../api/customer/serviceJourney';
import type { ServiceJourneyGetRes } from './useGetServiceJourney';
import { setServiceJourneyQueryDataFromGetResult } from './serviceJourneyQueryCache';

// 현재 스텝 강제 완료 PATCH — 응답으로 캐시 갱신
export default function usePatchServiceJourneyForceComplete(
  customerId: number,
) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      stepNo,
      payload,
    }: {
      stepNo: number;
      payload: ServiceJourneyForceCompletePayload;
    }) => {
      const res = await patchCustomerServiceJourneyForceCompleteApi(
        customerId,
        stepNo,
        payload,
      );
      const data = res?.data as
        | { code?: string; message?: string; result?: ServiceJourneyGetRes }
        | undefined;
      if (!data || data.code !== '0000') {
        throw new Error(data?.message ?? '강제 완료 처리에 실패했습니다.');
      }
      return res;
    },
    onSuccess: (res) => {
      const result = res?.data?.result as ServiceJourneyGetRes | undefined;
      setServiceJourneyQueryDataFromGetResult(qc, customerId, result);
    },
  });
}
