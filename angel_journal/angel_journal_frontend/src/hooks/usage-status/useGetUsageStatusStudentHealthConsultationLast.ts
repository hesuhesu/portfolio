import { useQuery } from '@tanstack/react-query';
import { getUsageStatusStudentHealthConsultationLastApi } from '../../api/usage-status';

export const useGetUsageStatusStudentHealthConsultationLast = (
  diaryLogOid: number | null,
) => {
  return useQuery({
    queryKey: ['getUsageStatusStudentHealthConsultationLast', diaryLogOid],
    queryFn: () => getUsageStatusStudentHealthConsultationLastApi(diaryLogOid),
    enabled: !!diaryLogOid,
    select: (data) => data?.data?.result ?? [],
  });
};
