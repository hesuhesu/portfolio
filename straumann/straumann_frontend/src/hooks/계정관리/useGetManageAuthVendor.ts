import { useQuery } from '@tanstack/react-query';
import { getManageAuthVendorApi } from '../../apis/계정관리';
import { GetManageAuthVendorApiForm } from '../../interfaces/계정관리';

export const useGetManageAuthVendor = (data: GetManageAuthVendorApiForm) => {
  return useQuery({
    queryKey: ['GetManageAuthVendor', data],
    queryFn: () => getManageAuthVendorApi(data),
    enabled: !!data?.size && !!data?.page,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
