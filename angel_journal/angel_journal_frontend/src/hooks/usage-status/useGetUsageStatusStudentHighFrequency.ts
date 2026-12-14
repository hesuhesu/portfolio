import { useQuery } from '@tanstack/react-query';
import { getUsageStatusStudentHighFrequencyApi } from '../../api/usage-status';
import { GetUsageStatusStudentHighFrequencyApiForm } from '../../interface/usage-status';

export const useGetUsageStatusStudentHighFrequency = (
  data: GetUsageStatusStudentHighFrequencyApiForm,
) => {
  return useQuery({
    queryKey: ['getUsageStatusStudentHighFrequency', data],
    queryFn: () => getUsageStatusStudentHighFrequencyApi(data),
    enabled: !!data?.schoolOid,
    select: (data) => data?.data?.result ?? [],
  });
};
