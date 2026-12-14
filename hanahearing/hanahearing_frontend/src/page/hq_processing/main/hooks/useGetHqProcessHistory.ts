import { useQuery } from '@tanstack/react-query';
import { GetHqProcessHistoryApiForm } from '../interface';
import { getHqProcessHistoryApi } from '../../../../api/hq_processing';

export const useGetHqProcessHistory = (data: GetHqProcessHistoryApiForm) => {
  return useQuery({
    queryKey: ['getHqProcessHistory', data],
    queryFn: () =>
      getHqProcessHistoryApi({
        ...data,
        chargeId: !!data.chargeId ? data.chargeId : null,
      }),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
