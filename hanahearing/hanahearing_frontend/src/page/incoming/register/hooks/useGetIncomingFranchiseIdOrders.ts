import { useQuery } from '@tanstack/react-query';
import { getIncomingFranchiseIdOrdersApi } from '../../../../api/incoming/management';
import { GetIncomingFranchiseIdOrdersApiForm } from '../../interface/register';

export const useGetIncomingFranchiseIdOrders = (
  franchiseId: number,
  data: GetIncomingFranchiseIdOrdersApiForm,
) => {
  return useQuery({
    queryKey: [
      'getIncomingFranchiseIdOrders',
      franchiseId,
      data?.pageNo,
      data?.limit,
      data?.orderCode,
    ],
    queryFn: () => getIncomingFranchiseIdOrdersApi(franchiseId, data),
    select: (data) => data?.data?.result ?? [],
  });
};
