import { useMutation } from '@tanstack/react-query';
import { authCodeVerifyApi } from '../../../../api/login/SignUp';

export const useAuthCodeVerify = () => {
  return useMutation({
    mutationFn: ({ authCode, email }: { authCode: string; email: string }) =>
      authCodeVerifyApi(email, authCode),
  });
};
