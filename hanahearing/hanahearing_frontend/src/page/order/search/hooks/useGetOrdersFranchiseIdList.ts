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
        franchiseId: data?.franchiseId,
        fromDate: data?.fromDate,
        toDate: data?.toDate,
        keyword: data?.keyword,
        orderCode: data?.orderCode,
        pageNo: data?.pageNo,
        limit: data?.limit,
        hearingAidInclude: data?.hearingAidInclude,
        hearingAidExclude: data?.hearingAidExclude,
      }),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
  });
};
