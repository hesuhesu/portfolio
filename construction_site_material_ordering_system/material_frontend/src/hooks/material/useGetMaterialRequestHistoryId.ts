import { useQuery } from '@tanstack/react-query';
import { getMaterialRequestHistoryId } from '../../api/material';

export const useGetMaterialRequestHistoryId = (id: number | null) => {
  return useQuery({
    queryKey: ['getMaterialRequestHistoryId', id],
    queryFn: () => getMaterialRequestHistoryId(id),
    enabled: !!id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
