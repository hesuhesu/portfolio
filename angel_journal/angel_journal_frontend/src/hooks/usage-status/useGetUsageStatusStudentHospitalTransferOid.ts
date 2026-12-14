import { useQuery } from '@tanstack/react-query';
import { getUsageStatusStudentHospitalTransferOidApi } from '../../api/usage-status';

export const useGetUsageStatusStudentHospitalTransferOid = (
  oid: number | null,
) => {
  return useQuery({
    queryKey: ['getUsageStatusStudentHospitalTransferOid', oid],
    queryFn: () => getUsageStatusStudentHospitalTransferOidApi(oid),
    enabled: !!oid,
    select: (data) => data?.data?.result ?? [],
  });
};
