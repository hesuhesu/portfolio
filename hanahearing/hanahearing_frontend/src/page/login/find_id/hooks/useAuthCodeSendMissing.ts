import { useMutation } from '@tanstack/react-query';
import { authCodeSendMissingApi } from '../../../../api/login/FindId';

export const useAuthCodeSendMissing = () => {
  return useMutation({
    mutationFn: (email: string) => authCodeSendMissingApi(email),
  });
};
