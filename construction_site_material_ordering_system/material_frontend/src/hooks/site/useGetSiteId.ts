import { useQuery } from '@tanstack/react-query';
import { getSiteIdApi } from '../../api/site';

export const useGetSiteId = (id: number) => {
  return useQuery({
    queryKey: ['getSiteId', id],
    queryFn: () => getSiteIdApi(id),
    enabled: !!id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
