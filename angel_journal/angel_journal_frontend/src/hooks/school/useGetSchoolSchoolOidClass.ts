import { useQuery } from '@tanstack/react-query';
import { getSchoooSchoolOidClassApi } from '../../api/school';
import { GetSchoolSchoolOidClassApiForm } from '../../interface/school';

export const useGetSchoolSchoolOidClass = (
  data: GetSchoolSchoolOidClassApiForm,
) => {
  return useQuery({
    queryKey: ['getSchoolSchoolOidClass', data],
    queryFn: () => getSchoooSchoolOidClassApi(data),
    enabled:
      !!data?.schoolOid &&
      !!data?.schoolSub &&
      // !!data?.schoolType &&
      !!data?.grade,
    select: (data) => data?.data?.result ?? [],
  });
};
