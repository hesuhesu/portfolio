import { useQuery } from '@tanstack/react-query';
import { getDashboardBannerApi } from '../../apis/대시보드';
import { GetDashboardBannerApiForm } from '../../interfaces/대시보드';

export const useGetDashboardBanner = (data?: GetDashboardBannerApiForm) => {
  return useQuery({
    queryKey: ['getDashboardBanner', data],
    queryFn: () => getDashboardBannerApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
  });
};
