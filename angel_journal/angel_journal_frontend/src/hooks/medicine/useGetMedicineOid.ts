import { useQuery } from '@tanstack/react-query';
import { getMedicineOidApi } from '../../api/medicine';

export const useGetMedicineOid = (oid: number | null) => {
  return useQuery({
    queryKey: ['getMedicineOid', oid],
    queryFn: () => getMedicineOidApi(oid),
    enabled: !!oid,
    select: (data) => data?.data?.result ?? [],
  });
};
