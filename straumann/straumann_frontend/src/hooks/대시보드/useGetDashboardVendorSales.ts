import { useQuery } from '@tanstack/react-query';
import { getDashboardVendorSalesApi } from '../../apis/대시보드';
import { GetDashboardVendorSalesApiForm } from '../../interfaces/대시보드';

export const useGetDashboardVendorSales = ({
  data,
  enabled,
}: {
  data?: GetDashboardVendorSalesApiForm;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: ['getDashboardVendorSales', data],
    queryFn: () => getDashboardVendorSalesApi(data),
    enabled: enabled,
    select: (data) => data?.data?.result ?? [],
  });
};
