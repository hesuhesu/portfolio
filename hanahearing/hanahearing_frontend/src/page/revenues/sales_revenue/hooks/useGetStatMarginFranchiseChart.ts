import { useQuery } from '@tanstack/react-query';
import { getStatMarginFranchiseChartApi } from '../../../../api/statistics';
import dayjs from 'dayjs';
import { GetStatMarginFranchiseChartApiForm } from '../../../statistics/interface/sales_revenue';

export const useGetStatMarginFranchiseChart = (
  data: GetStatMarginFranchiseChartApiForm,
) => {
  return useQuery({
    queryKey: ['getStatMarginFranchiseChart', data],
    queryFn: () =>
      getStatMarginFranchiseChartApi({
        ...data,
        startDate: dayjs(data?.startDate).format('YYYY-MM'),
        endDate: dayjs(data?.endDate).format('YYYY-MM'),
      }),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
