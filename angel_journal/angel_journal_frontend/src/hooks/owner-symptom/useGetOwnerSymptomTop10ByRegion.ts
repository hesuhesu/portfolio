import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getOwnerSymptomTop10ByRegionApi } from '../../api/owner-symptom';
import { GetOwnerSymptomTop10ByRegionApiForm } from '../../interface/owner-symptom';

export const useGetOwnerSymptomTop10ByRegion = (
  data: GetOwnerSymptomTop10ByRegionApiForm,
) => {
  return useQuery({
    queryKey: ['getOwnerSymptomTop10ByRegion', data],
    queryFn: () =>
      getOwnerSymptomTop10ByRegionApi({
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
