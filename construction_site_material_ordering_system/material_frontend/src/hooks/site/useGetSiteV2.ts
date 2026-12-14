import { useInfiniteQuery } from '@tanstack/react-query';
import { getSiteV2Api } from '../../api/site';
import { GetSiteV2ApiForm } from '../../interface/site';

export const useGetSiteV2 = (data: GetSiteV2ApiForm) => {
  return useInfiniteQuery({
    queryKey: ['getSiteV2', data],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getSiteV2Api({
        ...data,
        pageNo: pageParam,
      }),
    enabled: !!data.limit && !!data.pageNo,

    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result?.list ?? [];

      // 🔥 핵심
      if (result.length < data.limit) return undefined;

      return allPages.length + 1;
    },
  });
};
