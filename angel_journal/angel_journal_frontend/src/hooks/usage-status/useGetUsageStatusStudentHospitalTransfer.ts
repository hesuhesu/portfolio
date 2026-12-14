import { useQuery } from '@tanstack/react-query';
import { getUsageStatusStudentHospitalTransferApi } from '../../api/usage-status';
import { GetUsageStatusStudentHospitalTransferApiForm } from '../../interface/usage-status';

export const useGetUsageStatusStudentHospitalTransfer = (
  data: GetUsageStatusStudentHospitalTransferApiForm,
) => {
  return useQuery({
    queryKey: ['getUsageStatusStudentHospitalTransfer', data],
    queryFn: () => getUsageStatusStudentHospitalTransferApi(data),
    enabled: !!data?.schoolOid,
    select: (data) => data?.data?.result ?? [],
  });
};
