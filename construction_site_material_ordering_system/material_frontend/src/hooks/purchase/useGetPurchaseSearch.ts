import { useInfiniteQuery } from '@tanstack/react-query';
import { getPurchaseSearchApi } from '../../api/purchase';
import { GetPurchaseSearchApiForm } from '../../interface/purchase';
import { areValidSiteIds } from '../../common/utils/apiQueryGate';

export const useGetPurchaseSearch = (data: GetPurchaseSearchApiForm) => {
  return useInfiniteQuery({
    queryKey: ['getPurchaseSearch', data],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getPurchaseSearchApi({
        ...data,
        pageNo: pageParam,
      }),
    enabled: areValidSiteIds(data.siteIds),

    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result?.res ?? [];

      // 🔥 핵심
      if (result.length < data.limit) return undefined;

      return allPages.length + 1;
    },
  });
};
