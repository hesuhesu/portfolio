import { useQuery } from '@tanstack/react-query';
import { getStatisticsCategorySearchApi } from '../../api/statistics';
import { GetStatisticsCategorySearchApiForm } from '../../interface/statistics';
import dayjs from 'dayjs';

export const useGetStatisticsCategorySearch = (
  data: GetStatisticsCategorySearchApiForm,
) => {
  // console.log(data);
  return useQuery({
    queryKey: ['getStatisticsCategorySearch', data],
    queryFn: () =>
      getStatisticsCategorySearchApi({
        ...data,
        startDate: data.startDate
          ? dayjs(data.startDate).format('YYYYMMDD')
          : '',
        endDate: data.endDate ? dayjs(data.endDate).format('YYYYMMDD') : '',
        selectedSymptoms: null,
        symptomCategoryCode:
          data.selectedSymptoms && data.selectedSymptoms.length > 0
            ? String(data.selectedSymptoms?.[0]?.symptomCategoryCode)
            : null,
        symptomList:
          data.selectedSymptoms && data.selectedSymptoms.length > 0
            ? data.selectedSymptoms?.map((e) => e.symptom).join(',')
            : null,
      }),
    enabled: !!data?.schoolOid && !!data?.schoolSub,
    select: (data) => data?.data?.result ?? [],
  });
};
