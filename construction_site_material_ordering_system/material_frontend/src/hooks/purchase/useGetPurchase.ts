import { useInfiniteQuery } from '@tanstack/react-query';
import { getPurchaseApi } from '../../api/purchase';
import { areValidSiteIds, isValidApiId } from '../../common/utils/apiQueryGate';

export const useGetPurchase = ({
  gubun,
  limit,
  siteIds,
}: {
  gubun: string;
  limit: number;
  siteIds: number[];
}) => {
  return useInfiniteQuery({
    queryKey: ['getPurchase', { gubun, limit, siteIds }],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getPurchaseApi({
        gubun: gubun,
        limit: limit,
        siteIds: siteIds,
        pageNo: pageParam,
      }),
    enabled: areValidSiteIds(siteIds) && isValidApiId(limit),

    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result?.res ?? [];

      // 🔥 핵심
      if (result.length < limit) return undefined;

      return allPages.length + 1;
    },
  });
};
