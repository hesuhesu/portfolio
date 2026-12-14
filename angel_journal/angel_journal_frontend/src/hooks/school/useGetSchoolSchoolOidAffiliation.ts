import { useQuery } from '@tanstack/react-query';
import { getSchoooSchoolOidAffiliationApi } from '../../api/school';
import { GetSchoolSchoolOidAffiliationApiForm } from '../../interface/school';

export const useGetSchoolSchoolOidAffiliation = (
  data: GetSchoolSchoolOidAffiliationApiForm,
) => {
  return useQuery({
    queryKey: ['getSchoolSchoolOidAffiliation', data],
    queryFn: () => getSchoooSchoolOidAffiliationApi(data),
    enabled: !!data?.schoolOid && !!data?.schoolType && !!data?.schoolSub,
    select: (data) => data?.data?.result ?? [],
  });
};
