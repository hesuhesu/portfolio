import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getOwnerSymptomSearchApi } from '../../api/owner-symptom';
import { GetOwnerSymptomSearchApiForm } from '../../interface/owner-symptom';

export const useGetOwnerSymptomSearch = (
  data: GetOwnerSymptomSearchApiForm,
) => {
  return useQuery({
    queryKey: ['getOwnerSymptomSearch', data],
    queryFn: () =>
      getOwnerSymptomSearchApi({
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
