import { useQuery } from '@tanstack/react-query';
import { getSchoolSchoolOidStudentApi } from '../../api/kio-api';
import { GetSchoolSchoolOidStudentApiForm } from '../../interface/school';

export const useGetSchoolSchoolOidStudent = (
  data: GetSchoolSchoolOidStudentApiForm,
) => {
  return useQuery({
    queryKey: ['getSchoolSchoolOidStudent', data],
    queryFn: () => getSchoolSchoolOidStudentApi(data),
    enabled:
      !!data?.schoolOid &&
      !!data?.className &&
      !!data?.grade &&
      !!data?.schoolSub &&
      !!data?.schoolType,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
