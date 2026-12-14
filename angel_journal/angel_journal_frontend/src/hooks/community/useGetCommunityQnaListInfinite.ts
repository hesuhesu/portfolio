import { useInfiniteQuery } from '@tanstack/react-query';
import { getCommunityQnaListApi } from '../../api/community';
import { GetCommunityQnaListApiForm } from '../../interface/community';

export const useGetCommunityQnaListInfinite = (
  params: Omit<GetCommunityQnaListApiForm, 'pageNo'>,
) => {
  return useInfiniteQuery({
    queryKey: ['getCommunityQnaList', params],
    initialPageParam: 1, // ✅ 이 한 줄이 핵심

    queryFn: ({ pageParam }) =>
      getCommunityQnaListApi({
        ...params,
        pageNo: Number(pageParam),
      }),

    getNextPageParam: (lastPage: any, allPages) => {
      const result = lastPage?.data?.result ?? [];
      const limit = Number(params.limit);

      if (result.length < limit) return undefined;
      return allPages.length + 1;
    },

    enabled: !!params.searchType,
  });
};
