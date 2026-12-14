import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../../common/types/response';
import { getCustomerMiddleConsultationOwnedHearingAidApi } from '../../../../../api/customer/middleConsultation';
import { CustomerMiddleCardOwnedHearingAidInfoType } from '../interface';

export default function useGetCustomerMiddleConsultationOwnedHearingAid(
  customerId: string,
) {
  return useQuery<
    DefaultResType<CustomerMiddleCardOwnedHearingAidInfoType[]>,
    Error,
    CustomerMiddleCardOwnedHearingAidInfoType[]
  >({
    queryFn: () =>
      getCustomerMiddleConsultationOwnedHearingAidApi(Number(customerId)),
    queryKey: ['getCustomerMiddleConsultationOwnedHearingAid', customerId],
    select: (res) => res.data.result,
    enabled: !!customerId && customerId !== '0',
  });
}
