import { useQuery } from '@tanstack/react-query';
import { GetOrdersFranchiseIdListApiForm } from '../../interface/management';
import { getOrdersFranchiseIdListApi } from '../../../../api/order/orderManagementController';

export const useGetOrdersFranchiseIdList = (
  data: GetOrdersFranchiseIdListApiForm,
) => {
  return useQuery({
    queryKey: ['getOrdersFranchiseIdList', data],
    queryFn: () =>
      getOrdersFranchiseIdListApi({
        ...data,
        fromDate: data?.fromDate,
        toDate: data?.toDate,
      }),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
