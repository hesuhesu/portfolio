// hooks/site/useGetSiteInfinite.ts
import { useQuery } from '@tanstack/react-query';
import { getSiteApi } from '../../api/site';
import { GetSiteApiForm } from '../../interface/site';

// role 1 일 땐 열람 가능, 2 일 땐 불가능
export const useGetSite = (data: GetSiteApiForm, role: number = 2) => {
  return useQuery({
    queryKey: ['getSite', data],
    queryFn: () => getSiteApi(data),
    enabled: role !== 2,
    select: (data) => data?.data?.result ?? [],
  });
};
