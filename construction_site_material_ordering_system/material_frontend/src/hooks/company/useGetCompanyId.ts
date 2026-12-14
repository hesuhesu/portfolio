import { useQuery } from '@tanstack/react-query';
import { getCompanyIdApi } from '../../api/company';

export const useGetCompanyId = (id: number) => {
  return useQuery({
    queryKey: ['getCompanyId', id],
    queryFn: () => getCompanyIdApi(id),
    enabled: !!id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
