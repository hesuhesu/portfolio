import { useQuery } from '@tanstack/react-query';
import { getStatCustomerRegisterChartApi } from '../../../../api/statistics';
import dayjs from 'dayjs';
import { GetStatCustomerRegisterChartApiForm } from '../../interface/customer';

export const useGetStatCustomerRegisterChart = (
  data: GetStatCustomerRegisterChartApiForm,
) => {
  return useQuery({
    queryKey: ['getStatCustomerRegisterChart', data],
    queryFn: () =>
      getStatCustomerRegisterChartApi({
        ...data,
      }),
    select: (data) => data?.data?.result ?? [],
  });
};
