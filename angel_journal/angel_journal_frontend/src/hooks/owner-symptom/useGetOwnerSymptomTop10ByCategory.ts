import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getOwnerSymptomTop10ByCategoryApi } from '../../api/owner-symptom';
import { GetOwnerSymptomTop10ByCategoryApiForm } from '../../interface/owner-symptom';

export const useGetOwnerSymptomTop10ByCategory = (
  data: GetOwnerSymptomTop10ByCategoryApiForm,
) => {
  return useQuery({
    queryKey: ['getOwnerSymptomTop10ByCategory', data],
    queryFn: () =>
      getOwnerSymptomTop10ByCategoryApi({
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
