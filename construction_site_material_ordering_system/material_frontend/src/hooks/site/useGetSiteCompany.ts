// hooks/site/useGetSiteInfinite.ts
import { useQuery } from '@tanstack/react-query';
import { getSiteCompanyApi } from '../../api/site';
import { GetSiteCompanyApiForm } from '../../interface/site';

// role 1 일 땐 열람 가능, 2 일 땐 불가능
export const useGetSiteCompany = (
  data: GetSiteCompanyApiForm,
  role: number = 2,
) => {
  return useQuery({
    queryKey: ['getSiteCompany', data],
    queryFn: () => getSiteCompanyApi(data),
    enabled: role !== 2,
    select: (data) => data?.data?.result ?? [],
  });
};
