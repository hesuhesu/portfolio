import { useQuery } from '@tanstack/react-query';
import { getMaterialRequestDetailIdApi } from '../../api/material';

export const useGetMaterialRequestDetailId = (id: number | null) => {
  return useQuery({
    queryKey: ['getMaterialRequestDetailId', id],
    queryFn: () => getMaterialRequestDetailIdApi(id),
    enabled: !!id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
