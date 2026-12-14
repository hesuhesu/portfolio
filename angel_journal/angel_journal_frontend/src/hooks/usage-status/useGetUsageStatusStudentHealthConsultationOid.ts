import { useQuery } from '@tanstack/react-query';
import { getUsageStatusStudentHealthConsultationOidApi } from '../../api/usage-status';

export const useGetUsageStatusStudentHealthConsultationOid = (
  oid: number | null,
  modify: boolean | null,
) => {
  return useQuery({
    queryKey: ['getUsageStatusStudentHealthConsultationOid', oid],
    queryFn: () => getUsageStatusStudentHealthConsultationOidApi(oid, modify),
    enabled: !!oid,
    select: (data) => data?.data?.result ?? [],
  });
};
