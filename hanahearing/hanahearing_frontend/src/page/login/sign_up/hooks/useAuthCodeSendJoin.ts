import { useMutation } from '@tanstack/react-query';
import { authCodeSendJoinApi } from '../../../../api/login/SignUp';

export const useAuthCodeSendJoin = () => {
  return useMutation({
    mutationFn: (email: string) => authCodeSendJoinApi(email),
  });
};
