import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useModal } from '../../../../../../common/hooks/useModal';
import {
  patchCustomerServiceJourneyChecklistApi,
  type ServiceJourneyChecklistPatchPayload,
} from '../../../../../../api/customer/serviceJourney';
import type { ServiceJourneyGetRes } from './useGetServiceJourney';
import { setServiceJourneyQueryDataFromGetResult } from './serviceJourneyQueryCache';

// 현재 스텝 체크리스트 PATCH — 응답으로 캐시 갱신(reconcile 재실행으로 체크가 되돌아가는 것 방지)
export default function usePatchServiceJourneyChecklist() {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { id: customerId } = useParams();
  const idNumber = Number(customerId ?? 0);

  return useMutation({
    mutationFn: async ({
      stepNo,
      payload,
    }: {
      stepNo: number;
      payload: ServiceJourneyChecklistPatchPayload;
    }) => {
      const res = await patchCustomerServiceJourneyChecklistApi(
        idNumber,
        stepNo,
        payload,
      );
      const data = res?.data as
        | { code?: string; message?: string; result?: ServiceJourneyGetRes }
        | undefined;
      if (!data || data.code !== '0000') {
        throw new Error(data?.message ?? '체크리스트 반영에 실패했습니다.');
      }
      return res;
    },
    onSuccess: (res) => {
      const result = res?.data?.result as ServiceJourneyGetRes | undefined;
      setServiceJourneyQueryDataFromGetResult(qc, idNumber, result);
    },
    onError: (error) => {
      const errorMessage =
        error instanceof Error
          ? error.message
          : '체크리스트 반영에 실패했습니다.';
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: errorMessage,
      });
    },
  });
}
