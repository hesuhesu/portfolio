import { useQuery } from '@tanstack/react-query';
import { getSchoooSchoolOidGradeApi } from '../../api/kio-api';
import { GetSchoolSchoolOidGradeApiForm } from '../../interface/school';

export const useGetSchoolSchoolOidGrade = (
  data: GetSchoolSchoolOidGradeApiForm,
) => {
  return useQuery({
    queryKey: ['getSchoolSchoolOidGrade', data],
    queryFn: () => getSchoooSchoolOidGradeApi(data),
    enabled: !!data?.schoolOid && !!data?.schoolSub && !!data?.schoolType,
    select: (data) => data?.data?.result ?? [],
  });
};
