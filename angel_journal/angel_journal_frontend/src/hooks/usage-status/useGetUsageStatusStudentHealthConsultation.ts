import { useQuery } from '@tanstack/react-query';
import { getUsageStatusStudentHealthConsultationApi } from '../../api/usage-status';
import { GetUsageStatusStudentHealthConsultationApiForm } from '../../interface/usage-status';

export const useGetUsageStatusStudentHealthConsultation = (
  data: GetUsageStatusStudentHealthConsultationApiForm,
) => {
  return useQuery({
    queryKey: ['getUsageStatusStudentHealthConsultation', data],
    queryFn: () => getUsageStatusStudentHealthConsultationApi(data),
    enabled: !!data?.schoolOid,
    select: (data) => data?.data?.result ?? [],
  });
};
