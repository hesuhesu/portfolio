import { useQuery } from '@tanstack/react-query';
import { getVendorIdApi } from '../../api/vendor';

export const useGetVendorId = (id: number) => {
  return useQuery({
    queryKey: ['getVendorId', id],
    queryFn: () => getVendorIdApi(id),
    enabled: !!id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
