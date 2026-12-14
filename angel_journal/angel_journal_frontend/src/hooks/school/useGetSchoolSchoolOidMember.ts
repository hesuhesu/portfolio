import { useQuery } from '@tanstack/react-query';
import { getSchoolSchoolOidMemberApi } from '../../api/school';
import { GetSchoolSchoolOidMemberApiForm } from '../../interface/school';

export const useGetSchoolSchoolOidMember = (
  data: GetSchoolSchoolOidMemberApiForm,
  notNullable: boolean = false,
) => {
  const enabled =
    !!data?.schoolOid &&
    (!notNullable || (data.keyword !== undefined && data.keyword !== ''));
  return useQuery({
    queryKey: ['getSchoolSchoolOidMember', data],
    queryFn: () => getSchoolSchoolOidMemberApi(data),
    enabled: enabled,
    select: (data) => data?.data?.result ?? [],
    meta: {
      showSpinner: false,
    },
  });
};
