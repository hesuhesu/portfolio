import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getOwnerFrequencySearchApi } from '../../api/owner-frequency';
import { GetOwnerFrequencySearchApiForm } from '../../interface/owner-frequency';

export const useGetOwnerFrequencySearch = (
  data: GetOwnerFrequencySearchApiForm,
) => {
  return useQuery({
    queryKey: ['getOwnerFrequencySearch', data],
    queryFn: () =>
      getOwnerFrequencySearchApi({
        ...data,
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
