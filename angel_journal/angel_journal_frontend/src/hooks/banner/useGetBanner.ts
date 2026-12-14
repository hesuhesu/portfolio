import { useQuery } from '@tanstack/react-query';
import { getBannerApi } from '../../api/banner';

export const useGetBanner = () => {
  return useQuery({
    queryKey: ['getBanner'],
    queryFn: () => getBannerApi(),
    // enabled: !!,
    select: (data) => data?.data?.result ?? [],
  });
};
