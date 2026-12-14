import { useQuery } from '@tanstack/react-query';
import { getStudentCountApi } from '../../api/student';
import { GetStudentCountApiForm } from '../../interface/student';

export const useGetStudentCount = (data: GetStudentCountApiForm) => {
  return useQuery({
    queryKey: ['getStudentCount', data],
    queryFn: () => getStudentCountApi(data),
    enabled: !!data.schoolOid && !!data.schoolSub,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
