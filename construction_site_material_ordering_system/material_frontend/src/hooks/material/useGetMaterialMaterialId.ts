import { useQuery } from '@tanstack/react-query';
import { getMaterialMaterialIdApi } from '../../api/material';
import { isValidApiId } from '../../common/utils/apiQueryGate';

export const useGetMaterialMaterialId = ({
  materialId,
  siteId,
}: {
  materialId: number | null;
  siteId: number | null;
}) => {
  return useQuery({
    queryKey: ['getMaterialMaterialId', materialId, siteId],
    queryFn: () =>
      getMaterialMaterialIdApi({ materialId: materialId, siteId: siteId }),
    enabled: isValidApiId(siteId) && isValidApiId(materialId),
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
