import { useQuery } from '@tanstack/react-query';
import { getPurchaseHistoryIdApi } from '../../api/purchase';

export const useGetPurchaseHistoryId = (id: number | null) => {
  return useQuery({
    queryKey: ['getPurchaseHistoryId', id],
    queryFn: () => getPurchaseHistoryIdApi(id),
    enabled: !!id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
