import { useQuery } from '@tanstack/react-query';
import { getVendorApi } from '../../api/vendor';
import { GetVendorApiForm } from '../../interface/vendor';

export const useGetVendor = (data: GetVendorApiForm) => {
  return useQuery({
    queryKey: ['getVendor', data],
    queryFn: () => getVendorApi(data),
    enabled: !!data.siteId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
