import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import {
  putCustomerKIoiHaApi,
  type CustomerKIoiHaPayload,
} from '../../../../../../api/customer/kIoiHa';

// K-IOI-HA 저장 후 여정·K-IOI-HA 쿼리 무효화 (백엔드에서 reconcile 수행)
export default function usePutCustomerKIoiHa(customerIdOverride?: number) {
  const qc = useQueryClient();
  const { id: customerId } = useParams();
  const idFromParam = Number(customerId ?? 0);
  const idNumber =
    customerIdOverride && customerIdOverride > 0
      ? customerIdOverride
      : idFromParam;

  return useMutation({
    mutationFn: async (payload: CustomerKIoiHaPayload) => {
      const res = await putCustomerKIoiHaApi(idNumber, payload);
      const data = res?.data as { code?: string; message?: string } | undefined;
      if (!data || data.code !== '0000') {
        throw new Error(data?.message ?? 'K-IOI-HA 저장에 실패했습니다.');
      }
      return res;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['serviceJourney'] });
      qc.invalidateQueries({ queryKey: ['kioiHa', idNumber] });
    },
    onError: () => {
      qc.invalidateQueries({ queryKey: ['serviceJourney'] });
    },
  });
}
