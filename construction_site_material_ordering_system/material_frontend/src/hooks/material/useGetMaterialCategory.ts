import { useQuery } from '@tanstack/react-query';
import { getMaterialCategoryApi } from '../../api/material';
import { GetMaterialCategoryApiForm } from '../../interface/material';

export const useGetMaterialCategory = (data: GetMaterialCategoryApiForm) => {
  return useQuery({
    queryKey: ['getMaterialCategory', data],
    queryFn: () => getMaterialCategoryApi(data),
    enabled: !!data.siteId,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
