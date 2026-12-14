import { useQuery } from '@tanstack/react-query';
import { getMedicineRequestApi } from '../../api/medicine';
import { GetMedicineRequestApiForm } from '../../interface/medicine';

export const useGetMedicineRequest = (
  data: GetMedicineRequestApiForm,
  key: string,
) => {
  return useQuery({
    queryKey: ['getMedicineRequest', data],
    queryFn: () => getMedicineRequestApi(data),
    enabled: !!data?.schoolOid && key === '의약품 등록 요청',
    select: (data) => data?.data?.result ?? [],
  });
};
