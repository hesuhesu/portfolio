import { useQuery } from '@tanstack/react-query';
import { getMedicineStockCorrectionListApi } from '../../api/medicine';
import { GetMedicineStockCorrenctionListApiForm } from '../../interface/medicine';

export const useGetMedicineStockCorrectionList = (
  data: GetMedicineStockCorrenctionListApiForm,
) => {
  return useQuery({
    queryKey: ['getMedicineStockCorrectionList', data],
    queryFn: () => getMedicineStockCorrectionListApi(data),
    enabled: !!data.schoolOid && !!data.type,
    select: (data) => data?.data?.result ?? [],
  });
};
