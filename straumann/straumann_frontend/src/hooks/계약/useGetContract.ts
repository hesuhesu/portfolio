import { getContractApi } from '../../apis/계약';
import { useVendorQueryEnabled } from '../../common/hooks/useVendorQueryEnabled';
import { GetContractApiForm } from '../../interfaces/계약';

import { useInfiniteQuery } from '@tanstack/react-query';

export const useGetContract = (data: GetContractApiForm) => {
  const vendorQueryEnabled = useVendorQueryEnabled(data?.code);

  return useInfiniteQuery({
    queryKey: ['getContract', data],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getContractApi({
        ...data,
        page: pageParam,
      }),

    enabled: vendorQueryEnabled && !!data?.limit && !!data?.page,
    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result ?? {};
      const totalCount = result?.totalCount ?? 0;

      const loadedCount = allPages.reduce(
        (acc, page) => acc + (page?.data?.result?.list?.length ?? 0),
        0,
      );

      if (loadedCount >= totalCount) return undefined;

      return allPages.length + 1;
    },
  });
};
