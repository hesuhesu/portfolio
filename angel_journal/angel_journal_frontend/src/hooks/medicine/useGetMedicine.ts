import { useQuery } from '@tanstack/react-query';
import { getMedicineApi } from '../../api/medicine';

export const useGetMedicine = (schoolOid: number | null) => {
  return useQuery({
    queryKey: ['getMedicine', schoolOid],
    queryFn: () => getMedicineApi(schoolOid),
    enabled: !!schoolOid,
    select: (data) => data?.data?.result ?? [],
  });
};
