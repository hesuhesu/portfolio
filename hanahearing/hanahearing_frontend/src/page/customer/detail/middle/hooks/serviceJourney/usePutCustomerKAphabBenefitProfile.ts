import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import {
  benefitProfileQueryKey,
  putCustomerKAphabBenefitProfileApi,
  type CustomerKAphabBenefitProfilePayload,
} from '../../../../../../api/customer/kAphabBenefitProfile';

// K-APHAB 24문항 부록 저장 후 여정·부록 쿼리 무효화
export default function usePutCustomerKAphabBenefitProfile(
  customerIdOverride?: number,
) {
  const qc = useQueryClient();
  const { id: customerId } = useParams();
  const idFromParam = Number(customerId ?? 0);
  const idNumber =
    customerIdOverride && customerIdOverride > 0
      ? customerIdOverride
      : idFromParam;

  return useMutation({
    mutationFn: async (payload: CustomerKAphabBenefitProfilePayload) => {
      const res = await putCustomerKAphabBenefitProfileApi(idNumber, payload);
      const data = res?.data as { code?: string; message?: string } | undefined;
      if (!data || data.code !== '0000') {
        throw new Error(data?.message ?? 'K-APHAB 저장에 실패했습니다.');
      }
      return res;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['serviceJourney'] });
      qc.invalidateQueries({
        queryKey: benefitProfileQueryKey(idNumber),
      });
    },
    onError: () => {
      qc.invalidateQueries({ queryKey: ['serviceJourney'] });
    },
  });
}
