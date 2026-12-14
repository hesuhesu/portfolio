import { useQuery } from '@tanstack/react-query';
import { getMaterialSearchMaterialApi } from '../../api/material';
import { GetMaterialSearchMaterialApiForm } from '../../interface/material';

export const useGetMaterialSearchMaterial = (
  data: GetMaterialSearchMaterialApiForm,
  boolean?: boolean,
) => {
  return useQuery({
    queryKey: ['getMaterialSearchMaterial', data],
    queryFn: () =>
      getMaterialSearchMaterialApi({
        ...data,
        category1: data.category1 ? data.category1 : null,
        category2: data.category2 ? data.category2 : null,
        category3: data.category3 ? data.category3 : null,
      }),
    enabled: !!data.siteId && (boolean ?? true),
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
