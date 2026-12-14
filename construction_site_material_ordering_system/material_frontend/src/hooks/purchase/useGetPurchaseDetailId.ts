import { useQuery } from '@tanstack/react-query';
import { getPurchaseDetailIdApi } from '../../api/purchase';

export const useGetPurchaseDetailId = (id: number | null) => {
  return useQuery({
    queryKey: ['getPurchaseDetailId', id],
    queryFn: () => getPurchaseDetailIdApi(id),
    enabled: !!id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
