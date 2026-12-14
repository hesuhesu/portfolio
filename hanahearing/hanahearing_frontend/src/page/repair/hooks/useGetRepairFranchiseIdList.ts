import { useQuery } from '@tanstack/react-query';
import { GetRepairFranchiseIdListApiForm } from '../interface/management';
import { getRepairFranchiseIdListApi } from '../../../api/repair/repairManagementController';
import { useEffectiveFranchiseId } from '../../../common/hooks/useEffectiveFranchiseId';

export const useGetRepairFranchiseIdList = (
  data: GetRepairFranchiseIdListApiForm,
) => {
  const effectiveFranchiseId = useEffectiveFranchiseId(data.franchiseId);

  const apiParam: GetRepairFranchiseIdListApiForm = {
    ...data,
    franchiseId: effectiveFranchiseId,
  };

  return useQuery({
    queryKey: ['getRepairFranchiseIdList', apiParam],
    queryFn: () =>
      getRepairFranchiseIdListApi({
        ...apiParam,
        startDate: apiParam.startDate,
        endDate: apiParam.endDate,
      }),
    enabled: effectiveFranchiseId != null,
    select: (res) => res?.data?.result ?? [],
  });
};
