import { useQuery } from '@tanstack/react-query';
import { getOwnerMedicineSearchApi } from '../../api/owner-medicine';
import { GetOwnerMedicineSearchApiForm } from '../../interface/owner-medicine';
import dayjs from 'dayjs';

export const useGetOwnerMedicineSearch = (
  data: GetOwnerMedicineSearchApiForm,
) => {
  return useQuery({
    queryKey: ['getOwnerMedicineSearch', data],
    queryFn: () =>
      getOwnerMedicineSearchApi({
        ...data,
        medicineOid: data.medicineOid ?? null,
        region: data.region ?? null,
        regionKeyword: data.regionKeyword ?? null,
        startDate: data.startDate
          ? dayjs(data.startDate).format('YYYYMMDD')
          : '',
        endDate: data.endDate ? dayjs(data.endDate).format('YYYYMMDD') : '',
      }),
    enabled: !!data?.targets && !!data?.gender,
    select: (data) => data?.data?.result ?? [],
  });
};
