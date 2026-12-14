import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getFittingOrderManagementCustomerIdApi } from '../../../api/bill/management';
import { DefaultResType } from '../../../common/types/response';

export interface CustomerProductItem {
  productId: number;
  productName: string;
  manufacturerId: number;
  amount: number;
  buyDt: string;
  saleId: number;
}

export default function useGetFittingOrderManagementCustomerId(
  customerId: number,
) {
  const queryResult = useQuery<
    DefaultResType<CustomerProductItem[]>,
    Error,
    CustomerProductItem[]
  >({
    queryFn: () => {
      return getFittingOrderManagementCustomerIdApi(customerId);
    },
    queryKey: ['getFittingOrderManagementSearch', customerId],
    select: (res) => res.data.result,
    retry: false,
    enabled: !!customerId,
  });
  return queryResult;
}
