import { useQuery } from '@tanstack/react-query';
import { getAdminHealthMethodOidApi } from '../../api/admin-health-method';

export const useGetAdminHealthMethodOid = (oid: number | null) => {
  return useQuery({
    queryKey: ['getAdminHealthMethodOid', oid],
    queryFn: () => getAdminHealthMethodOidApi(oid),
    enabled: !!oid,
    select: (data) => data?.data?.result ?? [],
  });
};
