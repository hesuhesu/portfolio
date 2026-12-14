import { useQuery } from '@tanstack/react-query';
import { getStatCustomerTaskFranchiseChartApi } from '../../../../api/statistics';
import dayjs from 'dayjs';
import { GetStatCustomerTaskFranchiseChartApiForm } from '../../interface/customer';

export const useGetStatCustomerTaskFranchiseChart = (
  data: GetStatCustomerTaskFranchiseChartApiForm,
) => {
  return useQuery({
    queryKey: ['getStatCustomerTaskFranchiseChart', data],
    queryFn: () =>
      getStatCustomerTaskFranchiseChartApi({
        ...data,
      }),
    // enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
