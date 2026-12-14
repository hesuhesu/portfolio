import { useQuery } from '@tanstack/react-query';
import { getStatMarginManufacturerApi } from '../../../../api/statistics';
import { GetStatMarginManufacturerApiForm } from '../../../statistics/interface/sales_revenue';

export const useGetStatMarginManufacturer = (
  data: GetStatMarginManufacturerApiForm,
) => {
  return useQuery({
    queryKey: ['getStatMarginManufacturer', data],
    queryFn: () => getStatMarginManufacturerApi(data),
    enabled: !!data?.manufacturerId,
    select: (data) => data?.data?.result ?? [],
  });
};
