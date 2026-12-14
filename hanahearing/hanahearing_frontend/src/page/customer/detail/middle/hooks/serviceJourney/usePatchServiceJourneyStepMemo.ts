import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import {
  patchCustomerServiceJourneyStepMemoApi,
  type ServiceJourneyStepMemoPayload,
} from '../../../../../../api/customer/serviceJourney';
import type { ServiceJourneyGetRes } from './useGetServiceJourney';
import { setServiceJourneyQueryDataFromGetResult } from './serviceJourneyQueryCache';

// 스텝 메모 PATCH — 응답으로 캐시 갱신(불필요한 reconcile refetch 방지)
export default function usePatchServiceJourneyStepMemo() {
  const qc = useQueryClient();
  const { id: customerId } = useParams();
  const idNumber = Number(customerId ?? 0);

  return useMutation({
    mutationFn: async ({
      stepNo,
      payload,
    }: {
      stepNo: number;
      payload: ServiceJourneyStepMemoPayload;
    }) => {
      const res = await patchCustomerServiceJourneyStepMemoApi(
        idNumber,
        stepNo,
        payload,
      );
      const data = res?.data as
        | { code?: string; message?: string; result?: ServiceJourneyGetRes }
        | undefined;
      if (!data || data.code !== '0000') {
        throw new Error(data?.message ?? '메모 저장에 실패했습니다.');
      }
      return res;
    },
    onSuccess: (res) => {
      const result = res?.data?.result as ServiceJourneyGetRes | undefined;
      setServiceJourneyQueryDataFromGetResult(qc, idNumber, result);
    },
  });
}
