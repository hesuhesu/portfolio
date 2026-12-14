import { useQuery } from '@tanstack/react-query';
import { getAdmCompanyIdApi } from '../../api/adm';

export const useGetAdmCompanyId = (id: number) => {
  return useQuery({
    queryKey: ['getAdmCompanyId', id],
    queryFn: () => getAdmCompanyIdApi(id),
    enabled: !!id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
