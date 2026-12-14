import { useQuery } from '@tanstack/react-query';
import { getMaterialSearchApi } from '../../api/material';
import { GetMaterialSearchApiForm } from '../../interface/material';

export const useGetMaterialSearch = (data: GetMaterialSearchApiForm) => {
  return useQuery({
    queryKey: ['getMaterialSearch', data],
    queryFn: () =>
      getMaterialSearchApi({
        ...data,
        category1: data.category1 ? data.category1 : null,
        category2: data.category2 ? data.category2 : null,
        category3: data.category3 ? data.category3 : null,
      }),
    enabled: !!data.siteId,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
