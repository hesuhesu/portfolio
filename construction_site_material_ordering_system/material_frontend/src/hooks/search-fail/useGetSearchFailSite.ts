import { useInfiniteQuery } from '@tanstack/react-query';
import { getSearchFailSiteApi } from '../../api/search-fail';
import {
  areValidSiteIds,
  isValidApiPagination,
} from '../../common/utils/apiQueryGate';

export const useGetSearchFailSite = ({
  limit,
  pageNo,
  siteIds,
}: {
  limit: number;
  pageNo: number;
  siteIds: number[];
}) => {
  return useInfiniteQuery({
    queryKey: ['getSearchFailSite', { limit, pageNo, siteIds }],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getSearchFailSiteApi({
        limit: limit,
        siteIds: siteIds,
        pageNo: pageParam,
      }),
    enabled: isValidApiPagination(limit, pageNo) && areValidSiteIds(siteIds),

    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result ?? [];

      // 🔥 핵심
      if (result.length < limit) return undefined;

      return allPages.length + 1;
    },
  });
};
