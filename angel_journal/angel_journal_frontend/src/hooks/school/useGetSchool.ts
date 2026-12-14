import { useQuery } from '@tanstack/react-query';
import { getSchoolApi, getSchoooSchoolOidClassApi } from '../../api/school';
import { GetSchoolSchoolOidClassApiForm } from '../../interface/school';

const useGetSchool = (oid: number | null) => {
  return useQuery({
    queryKey: ['getSchool', oid],
    queryFn: () => getSchoolApi(oid),
    enabled: !!oid,
    select: (data) => data?.data?.result ?? [],
  });
};

export default useGetSchool;
