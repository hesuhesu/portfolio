import { useQuery } from '@tanstack/react-query';
import { getStatMarginManufacturerChartApi } from '../../../../api/statistics';
import dayjs from 'dayjs';
import { GetStatMarginManufacturerChartApiForm } from '../../../statistics/interface/sales_revenue';

export const useGetStatMarginManufacturerChart = (
  data: GetStatMarginManufacturerChartApiForm,
) => {
  return useQuery({
    queryKey: ['getStatMarginManufacturerChart', data],
    queryFn: () =>
      getStatMarginManufacturerChartApi({
        ...data,
        startDate: dayjs(data?.startDate).format('YYYY-MM'),
        endDate: dayjs(data?.endDate).format('YYYY-MM'),
      }),
    enabled: !!data?.manufacturerId,
    select: (data) => data?.data?.result ?? [],
  });
};
