import { useQuery } from '@tanstack/react-query';
import { getMaterialLatestUpdateListApi } from '../../api/material';
import { isValidApiId } from '../../common/utils/apiQueryGate';

export const useGetMaterialLatestUpdateList = (siteId: number | null) => {
  return useQuery({
    queryKey: ['getMaterialLatestUpdateList', siteId],
    queryFn: () => getMaterialLatestUpdateListApi(siteId),
    enabled: isValidApiId(siteId),
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
