import { useQuery } from '@tanstack/react-query';
import { getCustomerCustomerIdListeningRecordsApi } from '../../../../../api/customer/listeningRecord';
import { DefaultResType } from '../../../../../common/types/response';
import { useParams } from 'react-router-dom';
import {
  CustomerListeningRecordFilter,
  CustomerListeningRecordListResponse,
} from '../interface/listeningRecord';

/** 고객 청취기록 목록 조회 */
export default function useGetCustomerListeningRecords(
  filter: CustomerListeningRecordFilter,
  enabled = true,
) {
  const { id: customerId } = useParams();

  return useQuery<
    DefaultResType<CustomerListeningRecordListResponse>,
    Error,
    CustomerListeningRecordListResponse
  >({
    queryKey: ['getCustomerListeningRecords', customerId, filter],
    queryFn: async () => {
      const res = await getCustomerCustomerIdListeningRecordsApi(
        Number(customerId),
        { filter },
      );
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message || '청취기록 조회에 실패했습니다.');
      }
      return res;
    },
    select: (res) => res.data.result as CustomerListeningRecordListResponse,
    enabled: enabled && !!customerId && customerId !== '0',
  });
}
