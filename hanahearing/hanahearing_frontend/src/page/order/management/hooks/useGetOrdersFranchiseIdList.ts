import { useQuery } from '@tanstack/react-query';
import { getOrdersFranchiseIdListApi } from '../../../../api/order/orderManagementController';
import { GetOrdersFranchiseIdListApiForm } from '../../interface/management';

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
    enabled: data?.franchiseId !== null,
    select: (data) => data?.data?.result ?? [],
  });
};
