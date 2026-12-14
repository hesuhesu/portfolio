import { useInfiniteQuery } from '@tanstack/react-query';
import { getMaterialRequestSearchApi } from '../../api/material';
import { GetMaterialRequestSearchApiForm } from '../../interface/material';
import { areValidSiteIds } from '../../common/utils/apiQueryGate';

export const useGetMaterialRequestSearch = (
  data: GetMaterialRequestSearchApiForm,
) => {
  return useInfiniteQuery({
    queryKey: ['getMaterialRequestSearch', data],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getMaterialRequestSearchApi({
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
