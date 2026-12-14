import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getOwnerSymptomTop10ByTargetCategoryApi } from '../../api/owner-symptom';
import { GetOwnerSymptomTop10ByTargetCategoryApiForm } from '../../interface/owner-symptom';

export const useGetOwnerSymptomTop10ByTargetCategory = (
  data: GetOwnerSymptomTop10ByTargetCategoryApiForm,
) => {
  return useQuery({
    queryKey: ['getOwnerSymptomTop10ByTargetCategory', data],
    queryFn: () =>
      getOwnerSymptomTop10ByTargetCategoryApi({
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
