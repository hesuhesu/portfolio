import { useQuery } from '@tanstack/react-query';
import { getCustomerMiddleCardApi } from '../../../../../api/customer/middle';
import { DefaultResType } from '../../../../../common/types/response';
import { useParams } from 'react-router-dom';
import { CustomerDetailCommonDataType } from '../../interface';
import { CustomerMiddleCardSearchParamType } from '../interface';

export default function useGetCustomerMiddleCard(
  param: CustomerDetailCommonDataType,
) {
  const { id: customerId } = useParams();

  const p: CustomerMiddleCardSearchParamType = {
    customerId: customerId ?? '0',
    tab: param.tab,
    keyword: param.keyword,
  };

  return useQuery<DefaultResType<any[]>, Error, any[]>({
    queryFn: () => getCustomerMiddleCardApi(p),
    queryKey: ['getCustomerMiddleCard', p],
    select: (res) => res.data.result,
    enabled: p.customerId !== '0',
  });
}
