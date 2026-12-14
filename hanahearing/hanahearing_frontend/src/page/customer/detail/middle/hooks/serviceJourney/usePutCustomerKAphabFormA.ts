import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import {
  putCustomerKAphabFormAApi,
  type CustomerKAphabFormAPayload,
} from '../../../../../../api/customer/kAphabFormA';

// Form A 저장 후 여정·Form A 쿼리 무효화 (백엔드에서 reconcile 수행)
export default function usePutCustomerKAphabFormA(customerIdOverride?: number) {
  const qc = useQueryClient();
  const { id: customerId } = useParams();
  const idFromParam = Number(customerId ?? 0);
  // 미리보기 훅 등 외부 호출에서는 override를 우선 사용한다.
  const idNumber =
    customerIdOverride && customerIdOverride > 0
      ? customerIdOverride
      : idFromParam;

  return useMutation({
    mutationFn: async (payload: CustomerKAphabFormAPayload) => {
      const res = await putCustomerKAphabFormAApi(idNumber, payload);
      const data = res?.data as { code?: string; message?: string } | undefined;
      if (!data || data.code !== '0000') {
        throw new Error(data?.message ?? 'K-APHAB 저장에 실패했습니다.');
      }
      return res;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['serviceJourney'] });
      qc.invalidateQueries({ queryKey: ['kaphabFormA', idNumber] });
    },
    onError: () => {
      qc.invalidateQueries({ queryKey: ['serviceJourney'] });
    },
  });
}
