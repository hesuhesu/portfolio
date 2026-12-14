import { useQuery } from '@tanstack/react-query';
import { getMaterialRequestTotalApi } from '../../api/material';
import { areValidSiteIds } from '../../common/utils/apiQueryGate';

export const useGetMaterialRequestTotal = (siteIds: number[]) => {
  return useQuery({
    queryKey: ['getMaterialRequestTotal', siteIds],
    queryFn: () => getMaterialRequestTotalApi(siteIds),
    enabled: areValidSiteIds(siteIds),
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
