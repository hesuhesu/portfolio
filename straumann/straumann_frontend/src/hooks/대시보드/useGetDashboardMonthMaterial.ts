import { useQuery } from '@tanstack/react-query';
import { getDashboardMonthMaterialApi } from '../../apis/대시보드';
import { GetDashboardMonthMaterialApiForm } from '../../interfaces/대시보드';

export const useGetDashboardMonthMaterial = ({
  data,
  enabled,
}: {
  data?: GetDashboardMonthMaterialApiForm;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: ['getDashboardMonthMaterial', data],
    queryFn: () => getDashboardMonthMaterialApi(data),
    enabled: enabled,
    select: (data) => data?.data?.result ?? [],
  });
};
