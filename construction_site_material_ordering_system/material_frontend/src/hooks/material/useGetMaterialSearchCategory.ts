import { useQuery } from '@tanstack/react-query';
import { getMaterialSearchCategoryApi } from '../../api/material';
import { GetMaterialSearchCategoryApiForm } from '../../interface/material';

export const useGetMaterialSearchCategory = (
  data: GetMaterialSearchCategoryApiForm,
  directDepth?: 1 | 2 | 3 | null,
  mode?: 'item' | 'register',
) => {
  const isEnabled = (() => {
    if (!data?.siteId) return false;
    if (!data?.keyword && mode === 'register') return false;

    const idx = Number(data?.categoryIndex);

    if (idx >= 2 && data?.category1 === null) return false;
    if (idx >= 3 && data?.category2 === null) return false;

    if (directDepth && idx >= directDepth) return false;

    return true;
  })();

  return useQuery({
    queryKey: ['getMaterialSearchCategory', data],
    queryFn: () =>
      getMaterialSearchCategoryApi({
        ...data,
        category1: data.category1 !== null ? data.category1 : null,
        category2: data.category2 !== null ? data.category2 : null,
      }),
    enabled: isEnabled,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
