import { getTaxApi } from '../../apis/세금계산서';
import { useVendorQueryEnabled } from '../../common/hooks/useVendorQueryEnabled';
import { GetTaxApiForm } from '../../interfaces/세금계산서';

import { useInfiniteQuery } from '@tanstack/react-query';

export const useGetTax = (data: GetTaxApiForm) => {
  const vendorQueryEnabled = useVendorQueryEnabled(data?.code);

  return useInfiniteQuery({
    queryKey: ['getTax', data],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getTaxApi({
        ...data,
        page: pageParam,
      }),

    enabled:
      vendorQueryEnabled && !!data?.limit && !!data?.page && !!data?.year,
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
