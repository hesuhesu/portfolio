import { useInfiniteQuery } from '@tanstack/react-query';
import { getInquiryListApi } from '../../api/inquiry';

export const useGetInquiryList = ({
  limit,
  pageNo,
  gubun,
}: {
  limit: number;
  pageNo: number;
  gubun: string;
}) => {
  return useInfiniteQuery({
    queryKey: ['getInquiryList', { limit, pageNo, gubun }],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getInquiryListApi({
        limit: limit,
        gubun: gubun,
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
