import { useQuery } from '@tanstack/react-query';
import { getMedicineBangOidApi } from '../../api/medicine';

export const useGetMedicineBangOid = (oid: number | null) => {
  return useQuery({
    queryKey: ['getMedicineBangOid', oid],
    queryFn: () => getMedicineBangOidApi(oid),
    enabled: !!oid,
    select: (data) => data?.data?.result ?? [],
  });
};
