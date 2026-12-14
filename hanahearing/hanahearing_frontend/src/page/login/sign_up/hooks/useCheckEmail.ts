import { useMutation } from '@tanstack/react-query';
import { checkEmailApi } from '../../../../api/login/SignUp';

export const useCheckEmail = () => {
  return useMutation({
    mutationFn: (data: string) => checkEmailApi(data),
    mutationKey: ['checkEmail'],
  });
};
