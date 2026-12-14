import { useQuery } from '@tanstack/react-query';
import { getMedicineOidHistoryApi } from '../../api/medicine';
import { GetMedicineOidHistoryApiForm } from '../../interface/medicine';

export const useGetMedicineOidHistory = (
  data: GetMedicineOidHistoryApiForm,
) => {
  return useQuery({
    queryKey: ['getMedicineOidHistory', data],
    queryFn: () => getMedicineOidHistoryApi(data),
    enabled: !!data.oid,
    select: (data) => data?.data?.result ?? [],
  });
};
