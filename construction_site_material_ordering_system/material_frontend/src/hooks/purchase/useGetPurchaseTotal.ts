import { useQuery } from '@tanstack/react-query';
import { getPurchaseTotalApi } from '../../api/purchase';
import { areValidSiteIds } from '../../common/utils/apiQueryGate';

export const useGetPurchaseTotal = (siteIds: number[]) => {
  return useQuery({
    queryKey: ['getPurchaseTotal'],
    queryFn: () => getPurchaseTotalApi(siteIds),
    enabled: areValidSiteIds(siteIds),
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
