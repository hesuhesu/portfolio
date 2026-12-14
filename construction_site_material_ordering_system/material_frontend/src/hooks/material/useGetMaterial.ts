import { useInfiniteQuery } from '@tanstack/react-query';
import { getMaterialApi } from '../../api/material';
import { areValidSiteIds, isValidApiId } from '../../common/utils/apiQueryGate';

export const getMaterialQueryKey = ({
  siteIds,
  limit,
}: {
  siteIds: number[];
  limit: number;
}) => ['getMaterial', { limit, siteIds }] as const;

export const useGetMaterial = ({
  siteIds,
  limit,
}: {
  siteIds: number[];
  limit: number;
}) => {
  return useInfiniteQuery({
    queryKey: getMaterialQueryKey({ limit, siteIds }),
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getMaterialApi({
        siteIds: siteIds,
        limit: limit,
        pageNo: pageParam,
      }),

    enabled: areValidSiteIds(siteIds) && isValidApiId(limit),
    // invalidate·refetch 중에도 이전 페이지 데이터를 유지 (수정 후 빈 목록 깜빡임 방지)
    placeholderData: (previousData) => previousData,
    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result ?? [];
      if (result.length === 0) return undefined;

      const totalCount = result?.[0]?.totalCount ?? 0;

      const loadedCount = allPages.reduce(
        (acc, page) => acc + (page?.data?.result?.length ?? 0),
        0,
      );

      if (loadedCount >= totalCount) return undefined;

      return allPages.length + 1;
    },
  });
};
