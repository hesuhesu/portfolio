import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getOwnerUserAggregateSearchApi } from '../../api/owner-user-aggregate';
import { GetOwnerUserAggregateSearchApiForm } from '../../interface/owner-user-aggregate';

export const useGetOwnerUserAggregateSearch = (
  data: GetOwnerUserAggregateSearchApiForm,
) => {
  return useQuery({
    queryKey: ['getOwnerUserAggregateSearch', data],
    queryFn: () =>
      getOwnerUserAggregateSearchApi({
        ...data,
        fromDate: data.fromDate ? dayjs(data.fromDate).format('YYYYMMDD') : '',
        toDate: data.toDate ? dayjs(data.toDate).format('YYYYMMDD') : '',
      }),
    enabled: !!data?.useGender && !!data?.term,
    select: (data) => data?.data?.result ?? [],
  });
};
