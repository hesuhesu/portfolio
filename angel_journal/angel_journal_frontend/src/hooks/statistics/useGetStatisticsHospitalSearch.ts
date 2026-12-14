import { useQuery } from '@tanstack/react-query';
import { getStatisticsHospitalSearchApi } from '../../api/statistics';
import { GetStatisticsHospitalSearchApiForm } from '../../interface/statistics';
import dayjs from 'dayjs';

export const useGetStatisticsHospitalSearch = (
  data: GetStatisticsHospitalSearchApiForm,
) => {
  return useQuery({
    queryKey: ['getStatisticsHospitalSearch', data],
    queryFn: () =>
      getStatisticsHospitalSearchApi({
        ...data,
        startDate: data.startDate
          ? dayjs(data.startDate).format('YYYYMMDD')
          : '',
        endDate: data.endDate ? dayjs(data.endDate).format('YYYYMMDD') : '',
      }),
    enabled: !!data?.schoolOid && !!data?.schoolSub && !!data?.aggregationBasis,
    select: (data) => data?.data?.result ?? [],
  });
};
