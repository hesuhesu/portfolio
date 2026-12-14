import { useMutation, useQuery } from '@tanstack/react-query';
import { checkIdApi } from '../../../../api/login/SignUp';

export const useCheckId = () => {
  return useMutation({
    mutationFn: (loginId: string) => checkIdApi(loginId),
    mutationKey: ['checkId'],
  });
};
