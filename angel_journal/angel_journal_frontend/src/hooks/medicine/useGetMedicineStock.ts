import { useQuery } from '@tanstack/react-query';
import { getMedicineStockApi } from '../../api/medicine';
import { GetMedicineStockApiForm } from '../../interface/medicine';

export const useGetMedicineStock = (data: GetMedicineStockApiForm) => {
  return useQuery({
    queryKey: ['getMedicineStock', data],
    queryFn: () => getMedicineStockApi(data),
    enabled: !!data.schoolOid && !!data.type,
    select: (data) => data?.data?.result ?? [],
  });
};
