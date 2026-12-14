// hooks/site/useGetSiteInfinite.ts
import { useQuery } from '@tanstack/react-query';
import { getSiteAllApi } from '../../api/site';
import { GetSiteAllApiForm } from '../../interface/site';

// role 1 일 땐 열람 가능, 2 일 땐 불가능
export const useGetSiteAll = (data: GetSiteAllApiForm, role: number = 2) => {
  return useQuery({
    queryKey: ['getSiteAll', data],
    queryFn: () => getSiteAllApi(data),
    enabled: role !== 2,
    select: (data) => data?.data?.result ?? [],
  });
};
