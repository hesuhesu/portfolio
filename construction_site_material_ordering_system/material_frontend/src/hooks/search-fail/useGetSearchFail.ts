import { useInfiniteQuery } from '@tanstack/react-query';
import { getSearchFailApi } from '../../api/search-fail';

export const useGetSearchFail = ({
  limit,
  pageNo,
}: {
  limit: number;
  pageNo: number;
}) => {
  return useInfiniteQuery({
    queryKey: ['getSearchFailSite', { limit, pageNo }],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getSearchFailApi({
        limit: limit,
        pageNo: pageParam,
      }),
    enabled: !!limit && !!pageNo,

    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result ?? [];

      // 🔥 핵심
      if (result.length < limit) return undefined;

      return allPages.length + 1;
    },
  });
};
