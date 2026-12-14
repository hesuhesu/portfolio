import { getVendorTransactionApi } from '../../apis/거래관련';
import { useVendorQueryEnabled } from '../../common/hooks/useVendorQueryEnabled';
import { GetVendorTransactionApiForm } from '../../interfaces/거래관련';

import { useInfiniteQuery } from '@tanstack/react-query';

export const useGetVendorTransaction = (data: GetVendorTransactionApiForm) => {
  const vendorQueryEnabled = useVendorQueryEnabled(data?.code);

  return useInfiniteQuery({
    queryKey: ['getVendorTransaction', data],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getVendorTransactionApi({
        ...data,
        page: pageParam,
      }),

    enabled:
      vendorQueryEnabled &&
      !!data?.limit &&
      !!data?.page &&
      !!data?.startYear &&
      !!data?.startMonth &&
      !!data?.endYear &&
      !!data?.endMonth,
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
