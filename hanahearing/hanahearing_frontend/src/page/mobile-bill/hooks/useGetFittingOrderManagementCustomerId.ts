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
  return useQuery<
    DefaultResType<CustomerProductItem[]>,
    Error,
    CustomerProductItem[]
  >({
    queryFn: () => getFittingOrderManagementCustomerIdApi(customerId),
    queryKey: ['getFittingOrderManagementSearch', customerId],
    select: (res) => res.data.result,
    retry: false,
    enabled: !!customerId,
  });
}
