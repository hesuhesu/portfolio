import { useQuery } from '@tanstack/react-query';
import { getOwnerMedicineRequestApi } from '../../api/owner-medicine';
import { GetOwnerMedicineRequestApiForm } from '../../interface/owner-medicine';

export const useGetOwnerMedicineRequest = (
  data: GetOwnerMedicineRequestApiForm,
) => {
  return useQuery({
    queryKey: ['getOwnerMedicineRequest', data],
    queryFn: () => getOwnerMedicineRequestApi(data),
    // enabled: !!data?.state,
    select: (data) => data?.data?.result ?? [],
  });
};
