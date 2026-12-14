import { useQuery } from '@tanstack/react-query';
import { getAdminHealthMethodApi } from '../../api/admin-health-method';

export const useGetAdminHealthMethod = (schoolOid: number | null) => {
  return useQuery({
    queryKey: ['getAdminHealthMethod', schoolOid],
    queryFn: () => getAdminHealthMethodApi(schoolOid),
    enabled: !!schoolOid,
    select: (data) => data?.data?.result ?? [],
  });
};
