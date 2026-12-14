import { useQuery } from '@tanstack/react-query';
import { getBannerApi } from '../../apis/배너관리';
import { GetBannerApiForm } from '../../interfaces/배너관리';

export const useGetBanner = (data?: GetBannerApiForm) => {
  return useQuery({
    queryKey: ['getBanner', data],
    queryFn: () => getBannerApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
  });
};
