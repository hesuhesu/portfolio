import { getVendorBalanceApi } from '../../apis/거래잔액확인';
import { useVendorQueryEnabled } from '../../common/hooks/useVendorQueryEnabled';
import { GetVendorBalanceApiForm } from '../../interfaces/거래잔액확인';

import { useInfiniteQuery } from '@tanstack/react-query';

export const useGetVendorBalance = (data: GetVendorBalanceApiForm) => {
  const vendorQueryEnabled = useVendorQueryEnabled(data?.code);

  return useInfiniteQuery({
    queryKey: ['getVendorBalance', data],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getVendorBalanceApi({
        ...data,
        page: pageParam,
      }),

    enabled: vendorQueryEnabled && !!data?.size && !!data?.page,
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
