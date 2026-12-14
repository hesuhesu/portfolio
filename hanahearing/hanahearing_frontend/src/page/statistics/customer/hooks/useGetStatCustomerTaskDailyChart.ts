import { useQuery } from '@tanstack/react-query';
import {
  getStatCustomerTaskDailyChartApi,
  getStatCustomerTaskFranchiseChartApi,
} from '../../../../api/statistics';
import dayjs from 'dayjs';
import {
  GetStatCustomerTaskDailyChartApiForm,
  GetStatCustomerTaskFranchiseChartApiForm,
} from '../../interface/customer';

export const useGetStatCustomerTaskDailyChart = (
  data: GetStatCustomerTaskDailyChartApiForm,
) => {
  return useQuery({
    queryKey: ['getStatCustomerTaskDailyChart', data],
    queryFn: () =>
      getStatCustomerTaskDailyChartApi({
        ...data,
      }),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
