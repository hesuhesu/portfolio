import { useInfiniteQuery } from '@tanstack/react-query';
import { getMaterialRequestApi } from '../../api/material';
import { areValidSiteIds, isValidApiId } from '../../common/utils/apiQueryGate';

export const useGetMaterialRequest = ({
  gubun,
  limit,
  siteIds,
}: {
  gubun: string;
  limit: number;
  siteIds: number[];
}) => {
  return useInfiniteQuery({
    queryKey: ['getMaterialRequest', { gubun, limit, siteIds }],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getMaterialRequestApi({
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
