import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../../common/types/response';
import { CustomerMiddleReserveValidType } from '../interface';
import { getCustomerMiddleReserveValidAtApi } from '../../../../../api/customer/middleReserve';

export default function useGetCustomerMiddleReserveValidAt(
  param: CustomerMiddleReserveValidType,
) {
  return useQuery<DefaultResType<string>, Error, string>({
    queryFn: () => getCustomerMiddleReserveValidAtApi(param),
    queryKey: ['getCustomerMiddleReserveValidAt', param],
    select: (res) => res.data.result,
    retry: false,
    enabled:
      param.franchiseId !== 0 &&
      param.reserveAt !== '' &&
      param.reserveEndAt !== '',
  });
}
