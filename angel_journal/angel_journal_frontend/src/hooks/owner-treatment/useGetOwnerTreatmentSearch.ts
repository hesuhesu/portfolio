import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getOwnerTreatmentSearchApi } from '../../api/owner-treatment';
import { GetOwnerTreatmentSearchApiForm } from '../../interface/owner-treatment';

export const useGetOwnerTreatmentSearch = (
  data: GetOwnerTreatmentSearchApiForm,
) => {
  return useQuery({
    queryKey: ['getOwnerTreatmentSearch', data],
    queryFn: () =>
      getOwnerTreatmentSearchApi({
        ...data,
        startDate: data.startDate
          ? dayjs(data.startDate).format('YYYYMMDD')
          : '',
        endDate: data.endDate ? dayjs(data.endDate).format('YYYYMMDD') : '',
      }),
    enabled: !!data.startDate && !!data.endDate,
    select: (data) => data?.data?.result ?? [],
  });
};
