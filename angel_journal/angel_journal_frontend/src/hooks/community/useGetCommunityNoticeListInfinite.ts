import { useInfiniteQuery } from '@tanstack/react-query';
import { getCommunityNoticeListApi } from '../../api/community';
import { GetCommunityNoticeListApiForm } from '../../interface/community';

export const useGetCommunityNoticeListInfinite = (
  params: Omit<GetCommunityNoticeListApiForm, 'pageNo'>,
) => {
  return useInfiniteQuery({
    queryKey: ['getCommunityNoticeList', params],

    initialPageParam: 1, // ✅ 이 한 줄이 핵심

    queryFn: ({ pageParam }) =>
      getCommunityNoticeListApi({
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
