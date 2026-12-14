import { useQuery } from '@tanstack/react-query';
import { getUserValidateUserInfoApi } from '../../../../api/login/FindPassword';
import { GetUserValidateUserInfoApiForm } from '../../interface/find_password';

export const useGetUserValidateUserInfo = (
  data: GetUserValidateUserInfoApiForm,
) => {
  return useQuery({
    queryKey: ['getUserValidateUserInfo', data],
    queryFn: () => getUserValidateUserInfoApi(data),
    enabled: !!data?.email && !!data?.loginId && !!data?.name,
    select: (data) => data?.data?.message ?? 'none',
  });
};
