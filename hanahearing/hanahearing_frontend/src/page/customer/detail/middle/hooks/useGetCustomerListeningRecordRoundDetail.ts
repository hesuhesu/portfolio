import { useQuery } from '@tanstack/react-query';
import { getCustomerCustomerIdListeningRecordsRoundEmaRoundIdApi } from '../../../../../api/customer/listeningRecord';
import { DefaultResType } from '../../../../../common/types/response';
import { useParams } from 'react-router-dom';
import { CustomerListeningRecordRoundDetailResponse } from '../interface/listeningRecord';

/** 고객 청취기록 회차 상세 조회 */
export default function useGetCustomerListeningRecordRoundDetail(
  emaRoundId?: number | null,
) {
  const { id: customerId } = useParams();

  return useQuery<
    DefaultResType<CustomerListeningRecordRoundDetailResponse>,
    Error,
    CustomerListeningRecordRoundDetailResponse
  >({
    queryKey: ['getCustomerListeningRecordRoundDetail', customerId, emaRoundId],
    queryFn: async () => {
      const res = await getCustomerCustomerIdListeningRecordsRoundEmaRoundIdApi(
        Number(customerId),
        Number(emaRoundId),
      );
      if (res?.data?.code !== '0000') {
        throw new Error(
          res?.data?.message || '청취기록 상세 조회에 실패했습니다.',
        );
      }
      return res;
    },
    select: (res) =>
      res.data.result as CustomerListeningRecordRoundDetailResponse,
    enabled: !!customerId && !!emaRoundId,
  });
}
